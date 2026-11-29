// OWNER: Member 3. Daily totals ka logic.
const { round } = require('../utils/helpers');

exports.sumTotals = (logs) => {
  const t = logs.reduce(
    (a, l) => ({
      calories: a.calories + (l.calories || 0),
      protein: a.protein + (l.protein || 0),
      carbs: a.carbs + (l.carbs || 0),
      fat: a.fat + (l.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
  return { calories: round(t.calories, 0), protein: round(t.protein), carbs: round(t.carbs), fat: round(t.fat) };
};
