// Member 4: dashboard summary (workouts + nutrition + progress + goals ek jagah)
const Workout = require('../models/Workout');
const NutritionLog = require('../models/NutritionLog');
const FitnessGoal = require('../models/FitnessGoal');
const Notification = require('../models/Notification');
const { sumTotals } = require('../services/nutritionService');
const { decorateGoals, latestWeight } = require('../services/goalService');
const { dayRange, todayStr, DATE_RE } = require('../utils/helpers');

exports.summary = async (req, res) => {
  const userId = req.userId;
  const date = DATE_RE.test(String(req.query.date || '')) ? req.query.date : todayStr();
  const [start, end] = dayRange(date);
  const weekStart = new Date(start.getTime() - 6 * 86400000);

  const [todayWorkouts, weekCount, logs, weight, activeGoals, unread, recent, calGoal] = await Promise.all([
    Workout.find({ userId, date: { $gte: start, $lt: end } }),
    Workout.countDocuments({ userId, date: { $gte: weekStart, $lt: end } }),
    NutritionLog.find({ userId, date: { $gte: start, $lt: end } }),
    latestWeight(userId),
    FitnessGoal.find({ userId, status: 'active' }).sort({ createdAt: -1 }).limit(3),
    Notification.countDocuments({ userId, read: false }),
    Workout.find({ userId }).sort({ date: -1, createdAt: -1 }).limit(3),
    FitnessGoal.findOne({ userId, type: 'calories', status: 'active' }).sort({ createdAt: -1 }),
  ]);

  res.json({
    success: true,
    data: {
      date,
      today: {
        workouts: {
          count: todayWorkouts.length,
          minutes: todayWorkouts.reduce((a, w) => a + (w.durationMin || 0), 0),
          calories: todayWorkouts.reduce((a, w) => a + (w.caloriesBurned || 0), 0),
        },
        nutrition: { totals: sumTotals(logs), target: calGoal ? calGoal.targetValue : 2000 },
      },
      weekWorkouts: weekCount,
      latestWeightKg: weight,
      goals: await decorateGoals(userId, activeGoals),
      unreadNotifications: unread,
      recentWorkouts: recent,
    },
  });
};
