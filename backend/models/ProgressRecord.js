// OWNER: Member 4
const mongoose = require('mongoose');

module.exports = mongoose.model('ProgressRecord', new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, default: Date.now, index: true },
  weightKg: { type: Number, min: 0 },
  heightCm: { type: Number, min: 0 },
  bodyFatPct: { type: Number, min: 0, max: 100 },
  chestCm: { type: Number, min: 0 },
  waistCm: { type: Number, min: 0 },
  hipsCm: { type: Number, min: 0 },
  notes: { type: String, maxlength: 500 },
}, { timestamps: true }));
