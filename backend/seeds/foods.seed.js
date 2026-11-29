// Food catalogue bharne ke liye: node seeds/foods.seed.js  (npm run seed sab kuch bharta hai)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Food = require('../models/Food');

const data = [
  { name: 'Boiled Egg', servingSize: '1 large', calories: 78, protein: 6, carbs: 0.6, fat: 5 },
  { name: 'Omelette', servingSize: '2 eggs', calories: 190, protein: 13, carbs: 1, fat: 14 },
  { name: 'Chicken Breast', servingSize: '100 g', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: 'Chicken Karahi', servingSize: '1 cup', calories: 280, protein: 24, carbs: 8, fat: 17 },
  { name: 'Beef Curry', servingSize: '1 cup', calories: 310, protein: 26, carbs: 7, fat: 20 },
  { name: 'Fish (grilled)', servingSize: '100 g', calories: 140, protein: 24, carbs: 0, fat: 4 },
  { name: 'Rice (cooked)', servingSize: '1 cup', calories: 205, protein: 4.3, carbs: 45, fat: 0.4 },
  { name: 'Biryani', servingSize: '1 plate', calories: 450, protein: 20, carbs: 60, fat: 14 },
  { name: 'Roti', servingSize: '1 piece', calories: 120, protein: 3.5, carbs: 20, fat: 3 },
  { name: 'Paratha', servingSize: '1 piece', calories: 260, protein: 5, carbs: 32, fat: 12 },
  { name: 'Daal', servingSize: '1 cup', calories: 230, protein: 15, carbs: 40, fat: 1 },
  { name: 'Chana (boiled)', servingSize: '1 cup', calories: 270, protein: 15, carbs: 45, fat: 4 },
  { name: 'Mixed Vegetables', servingSize: '1 cup', calories: 90, protein: 3, carbs: 15, fat: 2 },
  { name: 'Salad', servingSize: '1 bowl', calories: 60, protein: 2, carbs: 10, fat: 1 },
  { name: 'Banana', servingSize: '1 medium', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { name: 'Apple', servingSize: '1 medium', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { name: 'Mango', servingSize: '1 cup', calories: 100, protein: 1.4, carbs: 25, fat: 0.6 },
  { name: 'Milk', servingSize: '1 glass', calories: 150, protein: 8, carbs: 12, fat: 8 },
  { name: 'Yogurt', servingSize: '1 cup', calories: 150, protein: 8, carbs: 11, fat: 8 },
  { name: 'Oats', servingSize: '1 cup cooked', calories: 160, protein: 6, carbs: 27, fat: 3 },
  { name: 'Bread Slice', servingSize: '1 slice', calories: 80, protein: 3, carbs: 15, fat: 1 },
  { name: 'Almonds', servingSize: '10 pieces', calories: 70, protein: 2.5, carbs: 2.5, fat: 6 },
  { name: 'Peanut Butter', servingSize: '1 tbsp', calories: 95, protein: 4, carbs: 3, fat: 8 },
  { name: 'Protein Shake', servingSize: '1 scoop', calories: 120, protein: 24, carbs: 3, fat: 1.5 },
  { name: 'Tea with Milk', servingSize: '1 cup', calories: 50, protein: 2, carbs: 6, fat: 2 },
];

const run = async () => {
  for (const f of data) await Food.updateOne({ name: f.name }, { $set: f }, { upsert: true });
  console.log('Foods seeded:', data.length);
};

module.exports = run;
if (require.main === module) {
  mongoose.connect(process.env.MONGO_URI).then(run).then(() => mongoose.disconnect());
}
