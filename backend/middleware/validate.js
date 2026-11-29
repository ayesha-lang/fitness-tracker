const { body, validationResult } = require('express-validator');
const { parseDate } = require('../utils/helpers');

const passwordRule = (field) => body(field).isString().isLength({ min: 8 }).matches(/[A-Za-z]/).matches(/\d/)
  .withMessage('Min 8 characters with a letter and a number');

const optNum = (field, min, max, label) =>
  body(field).optional({ values: 'falsy' }).isFloat({ min, max }).withMessage(`${label || field} must be between ${min} and ${max}`);

const dateRule = (field = 'date') =>
  body(field).optional({ values: 'falsy' }).custom((v) => !!parseDate(v)).withMessage('Invalid date');

// ---------------- Member 1 ----------------
exports.registerRules = [
  body('name').isString().trim().notEmpty().withMessage('Name is required').isLength({ max: 60 }),
  body('username').isString().trim().matches(/^[a-zA-Z0-9_]{3,30}$/).withMessage('3-30 characters: letters, numbers, underscore'),
  body('email').isEmail().withMessage('Invalid email').normalizeEmail(),
  passwordRule('password'),
  body('consentAccepted').equals('true').withMessage('You must accept the privacy notice'),
];

exports.loginRules = [
  body('email').isEmail().withMessage('Invalid email').normalizeEmail(),
  body('password').isString().notEmpty().withMessage('Password is required'),
];

exports.profileRules = [
  body('name').optional().isString().trim().notEmpty().isLength({ max: 60 }),
  body('username').optional().isString().trim().matches(/^[a-zA-Z0-9_]{3,30}$/).withMessage('3-30 characters: letters, numbers, underscore'),
  body('units').optional().isIn(['metric', 'imperial']),
  body('theme').optional().isIn(['dark', 'light']),
  body('notificationsEnabled').optional().isIn(['true', 'false', true, false]),
];

exports.passwordRules = [
  body('currentPassword').isString().notEmpty().withMessage('Current password is required'),
  passwordRule('newPassword'),
];

exports.feedbackRules = [
  body('type').optional().isIn(['feedback', 'issue', 'support']),
  body('subject').isString().trim().notEmpty().isLength({ max: 120 }).withMessage('Subject is required (max 120)'),
  body('message').isString().trim().notEmpty().isLength({ max: 2000 }).withMessage('Message is required (max 2000)'),
];

// ---------------- Member 2: workouts ----------------
exports.workoutRules = [
  body('title').isString().trim().notEmpty().isLength({ max: 100 }).withMessage('Title is required (max 100 characters)'),
  body('type').optional().isIn(['strength', 'cardio', 'flexibility', 'other']),
  dateRule(),
  optNum('durationMin', 0, 1440, 'Duration'),
  optNum('caloriesBurned', 0, 20000, 'Calories burned'),
  body('notes').optional().isString().isLength({ max: 1000 }).withMessage('Notes are too long (max 1000)'),
  body('exercises').optional().isArray({ max: 30 }).withMessage('Too many exercises (max 30)'),
];

// ---------------- Member 3: nutrition ----------------
exports.nutritionRules = [
  body('meal').isIn(['breakfast', 'lunch', 'dinner', 'snack']).withMessage('Choose a meal'),
  body('foodId').optional({ values: 'falsy' }).isMongoId().withMessage('Invalid food'),
  body('name').optional().isString().trim().isLength({ max: 100 }).withMessage('Name too long (max 100)'),
  optNum('quantity', 0.01, 100, 'Quantity'),
  optNum('calories', 0, 10000, 'Calories'),
  optNum('protein', 0, 2000, 'Protein'),
  optNum('carbs', 0, 2000, 'Carbs'),
  optNum('fat', 0, 2000, 'Fat'),
  dateRule(),
];

// ---------------- Member 4: progress, goals ----------------
exports.progressRules = [
  dateRule(),
  optNum('weightKg', 20, 500, 'Weight'),
  optNum('heightCm', 50, 260, 'Height'),
  optNum('bodyFatPct', 2, 70, 'Body fat'),
  optNum('chestCm', 20, 300, 'Chest'),
  optNum('waistCm', 20, 300, 'Waist'),
  optNum('hipsCm', 20, 300, 'Hips'),
  body('notes').optional().isString().isLength({ max: 500 }).withMessage('Notes are too long (max 500)'),
];

exports.goalRules = [
  body('type').isIn(['weight', 'workouts', 'calories', 'custom']).withMessage('Choose a goal type'),
  body('title').isString().trim().notEmpty().isLength({ max: 100 }).withMessage('Title is required (max 100 characters)'),
  body('targetValue').isFloat({ min: 0.01, max: 1000000 }).withMessage('Enter a target value'),
  body('startValue').optional({ values: 'falsy' }).isFloat({ min: 0, max: 1000000 }).withMessage('Invalid starting value'),
  body('currentValue').optional({ values: 'falsy' }).isFloat({ min: 0, max: 1000000 }).withMessage('Invalid current value'),
  body('unit').optional().isString().isLength({ max: 20 }),
  dateRule('deadline'),
  body('status').optional().isIn(['active', 'completed', 'abandoned']),
];

exports.handle = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors: result.array().map((e) => ({ field: e.path, message: e.msg })),
  });
};
