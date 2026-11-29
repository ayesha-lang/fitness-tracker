// OWNER: Member 3
const mongoose = require('mongoose');

module.exports = mongoose.model('NutritionLog', new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, default: Date.now, index: true },
  meal: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food' },
  name: { type: String, required: true, trim: true },
  quantity: { type: Number, default: 1, min: 0 },
  calories: { type: Number, required: true, min: 0 },
  protein: { type: Number, default: 0, min: 0 },
  carbs: { type: Number, default: 0, min: 0 },
  fat: { type: Number, default: 0, min: 0 },
}, { timestamps: true }));
