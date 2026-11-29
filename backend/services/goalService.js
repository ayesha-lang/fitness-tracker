// Goals ka progress hisaab: weight goal = latest weight, workouts goal = pichle 7 din ke workouts
const Workout = require('../models/Workout');
const ProgressRecord = require('../models/ProgressRecord');
const { notify } = require('./notificationService');

exports.latestWeight = async (userId) => {
  const r = await ProgressRecord.findOne({ userId, weightKg: { $exists: true, $ne: null } }).sort({ date: -1 });
  return r ? r.weightKg : null;
};

const percent = (g) => {
  const t = g.targetValue;
  const c = g.currentValue || 0;
  const s = g.startValue;
  let p;
  if (s !== undefined && s !== null && s !== t) p = (c - s) / (t - s);
  else p = t ? c / t : 0;
  return Math.max(0, Math.min(100, Math.round(p * 100)));
};
exports.percent = percent;

// goals (mongoose docs) ko progress ke saath plain objects mein badalta hai
exports.decorateGoals = async (userId, goals) => {
  const needWeight = goals.some((g) => g.status === 'active' && g.type === 'weight');
  const needWorkouts = goals.some((g) => g.status === 'active' && g.type === 'workouts');
  const weight = needWeight ? await exports.latestWeight(userId) : null;
  const weekCount = needWorkouts
    ? await Workout.countDocuments({ userId, date: { $gte: new Date(Date.now() - 7 * 86400000) } })
    : 0;

  const out = [];
  for (const g of goals) {
    if (g.status === 'active') {
      if (g.type === 'weight' && weight !== null) g.currentValue = weight;
      if (g.type === 'workouts') g.currentValue = weekCount;
    }
    let pct = g.status === 'completed' ? 100 : percent(g);
    if (g.status === 'active' && pct >= 100) {
      g.status = 'completed';
      await g.save();
      await notify(userId, 'Goal completed', `You reached your goal: ${g.title}`);
      pct = 100;
    }
    out.push({ ...g.toObject(), progressPct: pct });
  }
  return out;
};
