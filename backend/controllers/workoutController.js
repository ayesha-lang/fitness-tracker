// Member 2: workouts. Har query mein userId: req.userId.
const mongoose = require('mongoose');
const Workout = require('../models/Workout');
const { pick, parseDate, rangeFilter, num } = require('../utils/helpers');
const { notify } = require('../services/notificationService');

const TYPES = ['strength', 'cardio', 'flexibility', 'other'];

// Client se aane wale data ko saaf karna (sirf allowed fields)
const clean = (b) => {
  const data = pick(b, ['title', 'type', 'notes']);
  const d = parseDate(b.date);
  if (d) data.date = d;
  const dur = num(b.durationMin);
  const cal = num(b.caloriesBurned);
  if (dur !== undefined) data.durationMin = dur;
  if (cal !== undefined) data.caloriesBurned = cal;
  if (Array.isArray(b.exercises)) {
    data.exercises = b.exercises
      .slice(0, 30)
      .map((e) => ({
        exerciseId: mongoose.isValidObjectId(e && e.exerciseId) ? e.exerciseId : undefined,
        name: String((e && e.name) || '').trim().slice(0, 100),
        sets: Array.isArray(e && e.sets)
          ? e.sets.slice(0, 50).map((s) => ({ reps: num(s.reps), weight: num(s.weight), durationSec: num(s.durationSec) }))
          : [],
      }))
      .filter((e) => e.name);
  }
  return data;
};

exports.list = async (req, res) => {
  const q = { userId: req.userId };
  if (TYPES.includes(req.query.type)) q.type = req.query.type;
  const r = rangeFilter(req.query.from, req.query.to);
  if (r) q.date = r;
  const limit = Math.min(Number(req.query.limit) || 50, 200);
  const items = await Workout.find(q).sort({ date: -1, createdAt: -1 }).limit(limit);
  res.json({ success: true, data: items });
};

exports.create = async (req, res) => {
  const w = await Workout.create({ ...clean(req.body), userId: req.userId });
  await notify(req.userId, 'Workout saved', `${w.title} was added to your log.`);
  res.status(201).json({ success: true, message: 'Workout saved', data: w });
};

exports.get = async (req, res) => {
  const w = await Workout.findOne({ _id: req.params.id, userId: req.userId });
  if (!w) return res.status(404).json({ success: false, message: 'Workout not found' });
  res.json({ success: true, data: w });
};

exports.update = async (req, res) => {
  const w = await Workout.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { $set: clean(req.body) },
    { new: true, runValidators: true }
  );
  if (!w) return res.status(404).json({ success: false, message: 'Workout not found' });
  res.json({ success: true, message: 'Workout updated', data: w });
};

exports.remove = async (req, res) => {
  const w = await Workout.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!w) return res.status(404).json({ success: false, message: 'Workout not found' });
  res.json({ success: true, message: 'Workout deleted' });
};
