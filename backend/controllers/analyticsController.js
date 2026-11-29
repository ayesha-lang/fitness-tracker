// Member 4: charts ke liye data (din-ba-din, missing din 0 se bhare hue)
const Workout = require('../models/Workout');
const NutritionLog = require('../models/NutritionLog');
const ProgressRecord = require('../models/ProgressRecord');
const { dayList, isoDay, round } = require('../utils/helpers');

exports.overview = async (req, res) => {
  const userId = req.userId;
  const days = Math.min(Math.max(Number(req.query.days) || 30, 2), 365);
  const list = dayList(days);
  const since = new Date(list[0] + 'T00:00:00Z');

  const [weights, workoutRows, calorieRows, byType] = await Promise.all([
    ProgressRecord.find({ userId, date: { $gte: since }, weightKg: { $exists: true, $ne: null } }).sort({ date: 1 }),
    Workout.aggregate([
      { $match: { userId, date: { $gte: since } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } }, count: { $sum: 1 }, minutes: { $sum: '$durationMin' }, calories: { $sum: '$caloriesBurned' } } },
    ]),
    NutritionLog.aggregate([
      { $match: { userId, date: { $gte: since } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } }, calories: { $sum: '$calories' } } },
    ]),
    Workout.aggregate([
      { $match: { userId, date: { $gte: since } } },
      { $group: { _id: '$type', count: { $sum: 1 } } },
    ]),
  ]);

  const wMap = Object.fromEntries(workoutRows.map((r) => [r._id, r]));
  const cMap = Object.fromEntries(calorieRows.map((r) => [r._id, r]));

  res.json({
    success: true,
    data: {
      days,
      weight: weights.map((w) => ({ date: isoDay(w.date), weightKg: w.weightKg })),
      workoutsPerDay: list.map((d) => ({
        date: d, count: wMap[d] ? wMap[d].count : 0, minutes: wMap[d] ? wMap[d].minutes : 0, calories: wMap[d] ? wMap[d].calories : 0,
      })),
      caloriesPerDay: list.map((d) => ({ date: d, calories: cMap[d] ? round(cMap[d].calories, 0) : 0 })),
      workoutsByType: byType.map((t) => ({ type: t._id, count: t.count })),
    },
  });
};
