// OWNER: Member 4
const mongoose = require('mongoose');

module.exports = mongoose.model('FitnessGoal', new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['weight', 'workouts', 'calories', 'custom'], required: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  targetValue: { type: Number, required: true },
  startValue: { type: Number },                 // weight goal ke liye shuruat ka weight (kg)
  currentValue: { type: Number, default: 0 },
  unit: { type: String, default: '' },
  deadline: { type: Date },
  status: { type: String, enum: ['active', 'completed', 'abandoned'], default: 'active' },
}, { timestamps: true }));
