// Member 4: reports (summary JSON + CSV download)
const Workout = require('../models/Workout');
const NutritionLog = require('../models/NutritionLog');
const ProgressRecord = require('../models/ProgressRecord');
const FitnessGoal = require('../models/FitnessGoal');
const { toCsv } = require('../services/reportService');
const { rangeFilter, isoDay, round, DATE_RE } = require('../utils/helpers');

// from/to na ho to pichle 30 din
const range = (req) => {
  const to = DATE_RE.test(String(req.query.to || '')) ? req.query.to : new Date().toISOString().slice(0, 10);
  const from = DATE_RE.test(String(req.query.from || ''))
    ? req.query.from
    : new Date(new Date(to + 'T00:00:00Z').getTime() - 29 * 86400000).toISOString().slice(0, 10);
  return { from, to, filter: rangeFilter(from, to) };
};

exports.summary = async (req, res) => {
  const userId = req.userId;
  const { from, to, filter } = range(req);
  const [workouts, logs, weights, goalsDone] = await Promise.all([
    Workout.find({ userId, date: filter }),
    NutritionLog.find({ userId, date: filter }),
    ProgressRecord.find({ userId, date: filter, weightKg: { $exists: true, $ne: null } }).sort({ date: 1 }),
    FitnessGoal.countDocuments({ userId, status: 'completed', updatedAt: filter }),
  ]);
  const loggedDays = new Set(logs.map((l) => isoDay(l.date))).size;
  const totalCal = logs.reduce((a, l) => a + (l.calories || 0), 0);
  const first = weights[0];
  const last = weights[weights.length - 1];

  res.json({
    success: true,
    data: {
      from, to,
      workouts: {
        count: workouts.length,
        minutes: workouts.reduce((a, w) => a + (w.durationMin || 0), 0),
        caloriesBurned: workouts.reduce((a, w) => a + (w.caloriesBurned || 0), 0),
      },
      nutrition: { loggedDays, avgDailyCalories: loggedDays ? round(totalCal / loggedDays, 0) : 0, totalCalories: round(totalCal, 0) },
      weight: first ? { startKg: first.weightKg, endKg: last.weightKg, changeKg: round(last.weightKg - first.weightKg, 1) } : null,
      goalsCompleted: goalsDone,
    },
  });
};

exports.exportCsv = async (req, res) => {
  const userId = req.userId;
  const { from, to, filter } = range(req);
  const type = req.query.type;
  let rows, columns;

  if (type === 'workouts') {
    const items = await Workout.find({ userId, date: filter }).sort({ date: 1 });
    columns = ['date', 'title', 'type', 'durationMin', 'caloriesBurned', 'exercises', 'notes'];
    rows = items.map((w) => ({
      date: isoDay(w.date), title: w.title, type: w.type, durationMin: w.durationMin, caloriesBurned: w.caloriesBurned,
      exercises: (w.exercises || []).map((e) => e.name).join('; '), notes: w.notes,
    }));
  } else if (type === 'nutrition') {
    const items = await NutritionLog.find({ userId, date: filter }).sort({ date: 1 });
    columns = ['date', 'meal', 'name', 'quantity', 'calories', 'protein', 'carbs', 'fat'];
    rows = items.map((l) => ({ date: isoDay(l.date), meal: l.meal, name: l.name, quantity: l.quantity, calories: l.calories, protein: l.protein, carbs: l.carbs, fat: l.fat }));
  } else if (type === 'progress') {
    const items = await ProgressRecord.find({ userId, date: filter }).sort({ date: 1 });
    columns = ['date', 'weightKg', 'heightCm', 'bodyFatPct', 'chestCm', 'waistCm', 'hipsCm', 'notes'];
    rows = items.map((p) => ({ date: isoDay(p.date), weightKg: p.weightKg, heightCm: p.heightCm, bodyFatPct: p.bodyFatPct, chestCm: p.chestCm, waistCm: p.waistCm, hipsCm: p.hipsCm, notes: p.notes }));
  } else {
    return res.status(400).json({ success: false, message: 'type must be workouts, nutrition or progress' });
  }

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename=${type}-${from}-to-${to}.csv`);
  res.send(toCsv(rows, columns));
};
