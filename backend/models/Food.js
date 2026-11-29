// OWNER: Member 3 (food catalogue, seeds/foods.seed.js se bharta hai)
const mongoose = require('mongoose');

module.exports = mongoose.model('Food', new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  servingSize: { type: String, default: '100 g' },
  calories: { type: Number, required: true, min: 0 },
  protein: { type: Number, default: 0, min: 0 },
  carbs: { type: Number, default: 0, min: 0 },
  fat: { type: Number, default: 0, min: 0 },
}, { timestamps: true }));
