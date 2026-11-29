// Member 4: body measurements / progress records (hamesha kg aur cm mein save)
const ProgressRecord = require('../models/ProgressRecord');
const { parseDate, rangeFilter, num } = require('../utils/helpers');

const FIELDS = ['weightKg', 'heightCm', 'bodyFatPct', 'chestCm', 'waistCm', 'hipsCm'];

const clean = (b) => {
  const data = {};
  FIELDS.forEach((k) => {
    const n = num(b[k]);
    if (n !== undefined) data[k] = n;
  });
  const d = parseDate(b.date);
  if (d) data.date = d;
  if (typeof b.notes === 'string') data.notes = b.notes.slice(0, 500);
  return data;
};

const needOne = (data) => FIELDS.some((k) => data[k] !== undefined);
const noData = (res) =>
  res.status(400).json({ success: false, message: 'Validation failed', errors: [{ field: 'weightKg', message: 'Enter at least one measurement' }] });

exports.list = async (req, res) => {
  const q = { userId: req.userId };
  const r = rangeFilter(req.query.from, req.query.to);
  if (r) q.date = r;
  const limit = Math.min(Number(req.query.limit) || 100, 500);
  const items = await ProgressRecord.find(q).sort({ date: -1, createdAt: -1 }).limit(limit);
  res.json({ success: true, data: items });
};

exports.create = async (req, res) => {
  const data = clean(req.body);
  if (!needOne(data)) return noData(res);
  const rec = await ProgressRecord.create({ ...data, userId: req.userId });
  res.status(201).json({ success: true, message: 'Measurement saved', data: rec });
};

exports.get = async (req, res) => {
  const rec = await ProgressRecord.findOne({ _id: req.params.id, userId: req.userId });
  if (!rec) return res.status(404).json({ success: false, message: 'Record not found' });
  res.json({ success: true, data: rec });
};

exports.update = async (req, res) => {
  const data = clean(req.body);
  if (!needOne(data)) return noData(res);
  const rec = await ProgressRecord.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId }, { $set: data }, { new: true, runValidators: true }
  );
  if (!rec) return res.status(404).json({ success: false, message: 'Record not found' });
  res.json({ success: true, message: 'Measurement updated', data: rec });
};

exports.remove = async (req, res) => {
  const rec = await ProgressRecord.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!rec) return res.status(404).json({ success: false, message: 'Record not found' });
  res.json({ success: true, message: 'Measurement deleted' });
};
