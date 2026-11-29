// Member 4: goals. Progress services/goalService.js se nikalta hai.
const FitnessGoal = require('../models/FitnessGoal');
const { parseDate, num } = require('../utils/helpers');
const { decorateGoals, latestWeight } = require('../services/goalService');
const { notify } = require('../services/notificationService');

const clean = (b) => {
  const data = {};
  ['type', 'title', 'unit', 'status'].forEach((k) => { if (typeof b[k] === 'string') data[k] = b[k].trim(); });
  ['targetValue', 'startValue', 'currentValue'].forEach((k) => {
    const n = num(b[k]);
    if (n !== undefined) data[k] = n;
  });
  const d = parseDate(b.deadline);
  if (d) data.deadline = d;
  return data;
};

exports.list = async (req, res) => {
  const goals = await FitnessGoal.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json({ success: true, data: await decorateGoals(req.userId, goals) });
};

exports.create = async (req, res) => {
  const data = clean(req.body);
  if (data.type === 'weight') {
    data.unit = 'kg';
    if (data.startValue === undefined) {
      const w = await latestWeight(req.userId);
      if (w !== null) data.startValue = w;
    }
    if (data.currentValue === undefined && data.startValue !== undefined) data.currentValue = data.startValue;
  }
  if (data.type === 'workouts' && !data.unit) data.unit = 'workouts/week';
  if (data.type === 'calories' && !data.unit) data.unit = 'kcal';
  const goal = await FitnessGoal.create({ ...data, userId: req.userId });
  const [out] = await decorateGoals(req.userId, [goal]);
  res.status(201).json({ success: true, message: 'Goal created', data: out });
};

exports.update = async (req, res) => {
  const data = clean(req.body);
  delete data.type; // goal ki type baad mein nahi badalti
  const goal = await FitnessGoal.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId }, { $set: data }, { new: true, runValidators: true }
  );
  if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' });
  if (data.status === 'completed') await notify(req.userId, 'Goal completed', `You completed: ${goal.title}`);
  const [out] = await decorateGoals(req.userId, [goal]);
  res.json({ success: true, message: 'Goal updated', data: out });
};

exports.remove = async (req, res) => {
  const goal = await FitnessGoal.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' });
  res.json({ success: true, message: 'Goal deleted' });
};
