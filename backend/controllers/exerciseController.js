// Member 2: exercise library (sab users ke liye same list, sirf padhne ke liye)
const Exercise = require('../models/Exercise');
const { escapeRegex } = require('../utils/helpers');

exports.list = async (req, res) => {
  const q = {};
  const search = String(req.query.q || '').trim();
  if (search) q.name = new RegExp(escapeRegex(search), 'i');
  if (req.query.muscleGroup) q.muscleGroup = String(req.query.muscleGroup);
  if (['strength', 'cardio', 'flexibility'].includes(req.query.category)) q.category = req.query.category;
  const limit = Math.min(Number(req.query.limit) || 100, 300);
  const items = await Exercise.find(q).sort({ name: 1 }).limit(limit);
  res.json({ success: true, data: items });
};

exports.get = async (req, res) => {
  const e = await Exercise.findById(req.params.id);
  if (!e) return res.status(404).json({ success: false, message: 'Exercise not found' });
  res.json({ success: true, data: e });
};
