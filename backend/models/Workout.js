// OWNER: Member 2
const mongoose = require('mongoose');

const setSchema = new mongoose.Schema({
  reps: { type: Number, min: 0 },
  weight: { type: Number, min: 0 },     // hamesha kg mein store karein, display par units convert karein
  durationSec: { type: Number, min: 0 },
}, { _id: false });

const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  type: { type: String, enum: ['strength', 'cardio', 'flexibility', 'other'], default: 'strength' },
  date: { type: Date, default: Date.now, index: true },
  durationMin: { type: Number, min: 0 },
  caloriesBurned: { type: Number, min: 0 },
  exercises: [{
    exerciseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exercise' },
    name: { type: String, trim: true },
    sets: [setSchema],
  }],
  notes: { type: String, maxlength: 1000 },
}, { timestamps: true });

module.exports = mongoose.model('Workout', workoutSchema);
