// OWNER: Member 2 (exercise catalogue, seeds/exercises.seed.js se bharta hai)
const mongoose = require('mongoose');

module.exports = mongoose.model('Exercise', new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  muscleGroup: { type: String, required: true, index: true },
  category: { type: String, enum: ['strength', 'cardio', 'flexibility'], default: 'strength' },
  equipment: { type: String, default: 'none' },
  instructions: { type: String, default: '' },
}, { timestamps: true }));
