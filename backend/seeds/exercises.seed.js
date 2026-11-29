// Exercise library bharne ke liye: node seeds/exercises.seed.js  (npm run seed sab kuch bharta hai)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Exercise = require('../models/Exercise');

const data = [
  { name: 'Push-up', muscleGroup: 'chest', category: 'strength', equipment: 'none', instructions: 'Hands shoulder-width, body straight, lower chest to the floor and press up.' },
  { name: 'Bench Press', muscleGroup: 'chest', category: 'strength', equipment: 'barbell', instructions: 'Lie on a bench, lower the bar to mid-chest, press up.' },
  { name: 'Dumbbell Fly', muscleGroup: 'chest', category: 'strength', equipment: 'dumbbells', instructions: 'Arms slightly bent, open wide, squeeze back together.' },
  { name: 'Pull-up', muscleGroup: 'back', category: 'strength', equipment: 'bar', instructions: 'Hang from a bar and pull your chin above it.' },
  { name: 'Bent-over Row', muscleGroup: 'back', category: 'strength', equipment: 'barbell', instructions: 'Hinge at hips, pull the bar to your lower ribs.' },
  { name: 'Deadlift', muscleGroup: 'back', category: 'strength', equipment: 'barbell', instructions: 'Keep your back flat, drive through the heels and stand tall.' },
  { name: 'Squat', muscleGroup: 'legs', category: 'strength', equipment: 'none', instructions: 'Feet shoulder-width, sit back and down, then stand up.' },
  { name: 'Lunge', muscleGroup: 'legs', category: 'strength', equipment: 'none', instructions: 'Step forward, lower the back knee, push back to start.' },
  { name: 'Leg Press', muscleGroup: 'legs', category: 'strength', equipment: 'machine', instructions: 'Push the platform away with your feet, control the return.' },
  { name: 'Calf Raise', muscleGroup: 'legs', category: 'strength', equipment: 'none', instructions: 'Rise onto your toes, pause, lower slowly.' },
  { name: 'Shoulder Press', muscleGroup: 'shoulders', category: 'strength', equipment: 'dumbbells', instructions: 'Press the weights overhead until arms are straight.' },
  { name: 'Lateral Raise', muscleGroup: 'shoulders', category: 'strength', equipment: 'dumbbells', instructions: 'Lift arms out to the side to shoulder height.' },
  { name: 'Bicep Curl', muscleGroup: 'arms', category: 'strength', equipment: 'dumbbells', instructions: 'Curl the weights up keeping elbows still.' },
  { name: 'Tricep Dip', muscleGroup: 'arms', category: 'strength', equipment: 'bench', instructions: 'Lower your body by bending the elbows, press back up.' },
  { name: 'Plank', muscleGroup: 'core', category: 'strength', equipment: 'none', instructions: 'Hold a straight line from head to heels on forearms.' },
  { name: 'Crunch', muscleGroup: 'core', category: 'strength', equipment: 'none', instructions: 'Curl your shoulders towards your hips, lower slowly.' },
  { name: 'Russian Twist', muscleGroup: 'core', category: 'strength', equipment: 'none', instructions: 'Lean back slightly and rotate side to side.' },
  { name: 'Running', muscleGroup: 'full body', category: 'cardio', equipment: 'none', instructions: 'Steady pace, relaxed shoulders, land softly.' },
  { name: 'Cycling', muscleGroup: 'legs', category: 'cardio', equipment: 'bike', instructions: 'Keep a steady cadence, adjust resistance as needed.' },
  { name: 'Jump Rope', muscleGroup: 'full body', category: 'cardio', equipment: 'rope', instructions: 'Small jumps on the balls of your feet.' },
  { name: 'Burpee', muscleGroup: 'full body', category: 'cardio', equipment: 'none', instructions: 'Squat, kick back to plank, push-up, jump up.' },
  { name: 'Swimming', muscleGroup: 'full body', category: 'cardio', equipment: 'pool', instructions: 'Smooth strokes with steady breathing.' },
  { name: 'Yoga Flow', muscleGroup: 'full body', category: 'flexibility', equipment: 'mat', instructions: 'Move through poses with slow, even breaths.' },
  { name: 'Hamstring Stretch', muscleGroup: 'legs', category: 'flexibility', equipment: 'none', instructions: 'Reach towards your toes with a straight back, hold 30 seconds.' },
];

const run = async () => {
  for (const e of data) await Exercise.updateOne({ name: e.name }, { $set: e }, { upsert: true });
  console.log('Exercises seeded:', data.length);
};

module.exports = run;
if (require.main === module) {
  mongoose.connect(process.env.MONGO_URI).then(run).then(() => mongoose.disconnect());
}
