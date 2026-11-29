const router = require('express').Router();
const auth = require('../middleware/auth');
const Feedback = require('../models/Feedback');
const { feedbackRules, handle } = require('../middleware/validate');

router.post('/', auth, feedbackRules, handle, async (req, res) => {
  const { type, subject, message } = req.body;
  const f = await Feedback.create({ userId: req.userId, type, subject, message });
  res.status(201).json({ success: true, message: 'Thank you for your feedback', data: f });
});

router.get('/', auth, async (req, res) => {
  const items = await Feedback.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(20);
  res.json({ success: true, data: items });
});

module.exports = router;
