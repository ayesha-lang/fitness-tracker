// Member 3: nutrition logs, daily totals, food catalogue
const mongoose = require('mongoose');
const NutritionLog = require('../models/NutritionLog');
const Food = require('../models/Food');
const FitnessGoal = require('../models/FitnessGoal');
const { sumTotals } = require('../services/nutritionService');
const { pick, parseDate, dayRange, todayStr, num, round, escapeRegex, DATE_RE } = require('../utils/helpers');

// Ek din ke logs + totals + calorie target
exports.day = async (req, res) => {
  const date = DATE_RE.test(String(req.query.date || '')) ? req.query.date : todayStr();
  const [start, end] = dayRange(date);
  const logs = await NutritionLog.find({ userId: req.userId, date: { $gte: start, $lt: end } }).sort({ createdAt: 1 });
  const goal = await FitnessGoal.findOne({ userId: req.userId, type: 'calories', status: 'active' }).sort({ createdAt: -1 });
  res.json({
    success: true,
    data: { date, logs, totals: sumTotals(logs), calorieTarget: goal ? goal.targetValue : 2000 },
  });
};

// Pichle N dinon ka din-ba-din total (sirf un dinon ka jin mein kuch log hua)
exports.history = async (req, res) => {
  const days = Math.min(Math.max(Number(req.query.days) || 7, 1), 90);
  const since = new Date(Date.now() - (days - 1) * 86400000);
  since.setUTCHours(0, 0, 0, 0);
  const rows = await NutritionLog.aggregate([
    { $match: { userId: req.userId, date: { $gte: since } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        calories: { $sum: '$calories' }, protein: { $sum: '$protein' },
        carbs: { $sum: '$carbs' }, fat: { $sum: '$fat' }, entries: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);
  res.json({
    success: true,
    data: rows.map((r) => ({
      date: r._id, entries: r.entries,
      calories: round(r.calories, 0), protein: round(r.protein), carbs: round(r.carbs), fat: round(r.fat),
    })),
  });
};

exports.foods = async (req, res) => {
  const q = {};
  const search = String(req.query.q || '').trim();
  if (search) q.name = new RegExp(escapeRegex(search), 'i');
  const items = await Food.find(q).sort({ name: 1 }).limit(30);
  res.json({ success: true, data: items });
};

exports.create = async (req, res) => {
  const b = req.body;
  const data = { userId: req.userId, meal: b.meal, date: parseDate(b.date) || new Date() };

  if (b.foodId) {
    // Catalogue se: nutrients quantity se multiply hote hain
    const f = await Food.findById(b.foodId);
    if (!f) return res.status(404).json({ success: false, message: 'Food not found' });
    const qty = num(b.quantity) || 1;
    Object.assign(data, {
      foodId: f._id, name: f.name, quantity: qty,
      calories: round(f.calories * qty, 0), protein: round(f.protein * qty),
      carbs: round(f.carbs * qty), fat: round(f.fat * qty),
    });
  } else {
    // Manual entry
    const name = String(b.name || '').trim();
    if (!name) return res.status(400).json({ success: false, message: 'Validation failed', errors: [{ field: 'name', message: 'Food name is required' }] });
    const calories = num(b.calories);
    if (calories === undefined) return res.status(400).json({ success: false, message: 'Validation failed', errors: [{ field: 'calories', message: 'Calories are required' }] });
    Object.assign(data, {
      name, quantity: 1, calories,
      protein: num(b.protein) || 0, carbs: num(b.carbs) || 0, fat: num(b.fat) || 0,
    });
  }
  const log = await NutritionLog.create(data);
  res.status(201).json({ success: true, message: 'Food added', data: log });
};

exports.update = async (req, res) => {
  const update = pick(req.body, ['meal', 'name']);
  const d = parseDate(req.body.date);
  if (d) update.date = d;
  ['quantity', 'calories', 'protein', 'carbs', 'fat'].forEach((k) => {
    const n = num(req.body[k]);
    if (n !== undefined) update[k] = n;
  });
  const log = await NutritionLog.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId }, { $set: update }, { new: true, runValidators: true }
  );
  if (!log) return res.status(404).json({ success: false, message: 'Entry not found' });
  res.json({ success: true, message: 'Entry updated', data: log });
};

exports.remove = async (req, res) => {
  const log = await NutritionLog.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!log) return res.status(404).json({ success: false, message: 'Entry not found' });
  res.json({ success: true, message: 'Entry deleted' });
};

exports.isValidId = (id) => mongoose.isValidObjectId(id);
