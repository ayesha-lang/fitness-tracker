const router = require('express').Router();
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const User = require('../models/User');
const Feedback = require('../models/Feedback');
const Workout = require('../models/Workout');
const NutritionLog = require('../models/NutritionLog');
const ProgressRecord = require('../models/ProgressRecord');
const FitnessGoal = require('../models/FitnessGoal');
const Notification = require('../models/Notification');
const userData = [Feedback, Workout, NutritionLog, ProgressRecord, FitnessGoal, Notification];
const { clearToken } = require('../utils/token');
const { profileRules, passwordRules, handle } = require('../middleware/validate');

router.use(auth);

router.get('/profile', async (req, res) => {
  const user = await User.findById(req.userId);
  res.json({ success: true, data: user });
});

router.put('/profile', upload.single('profileImage'), profileRules, handle, async (req, res) => {
  const update = {};
  if (req.body.name) update.name = req.body.name;
  if (req.body.username) {
    const taken = await User.findOne({ username: req.body.username.toLowerCase(), _id: { $ne: req.userId } });
    if (taken) return res.status(400).json({ success: false, message: 'Username already in use' });
    update.username = req.body.username.toLowerCase();
  }
  if (req.body.units) update['preferences.units'] = req.body.units;
  if (req.body.theme) update['preferences.theme'] = req.body.theme;
  if (req.body.notificationsEnabled !== undefined) update['preferences.notificationsEnabled'] = String(req.body.notificationsEnabled) === 'true';
  if (req.file) update.profileImage = `/uploads/${req.file.filename}`;

  const user = await User.findByIdAndUpdate(req.userId, { $set: update }, { new: true, runValidators: true });
  res.json({ success: true, message: 'Profile updated', data: user });
});

router.put('/password', passwordRules, handle, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!(await bcrypt.compare(req.body.currentPassword, user.passwordHash)))
    return res.status(401).json({ success: false, message: 'Current password is incorrect' });
  user.passwordHash = await bcrypt.hash(req.body.newPassword, 12);
  await user.save();
  res.json({ success: true, message: 'Password updated' });
});

// Doosre users ko search (sirf public info, email nahi)
router.get('/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (q.length < 2) return res.json({ success: true, data: [] });
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const users = await User.find({ $or: [{ username: new RegExp('^' + safe, 'i') }, { name: new RegExp('^' + safe, 'i') }] })
    .select('name username profileImage').limit(10);
  res.json({ success: true, data: users });
});

// GDPR: apna data export
router.get('/export', async (req, res) => {
  const user = await User.findById(req.userId);
  const [feedback, workouts, nutrition, progress, goals, notifications] = await Promise.all(
    userData.map((M) => M.find({ userId: req.userId }))
  );
  res.setHeader('Content-Disposition', 'attachment; filename=my-data.json');
  res.json({ exportedAt: new Date(), profile: user, feedback, workouts, nutrition, progress, goals, notifications });
});

// GDPR: account delete (password confirm)
router.delete('/account', async (req, res) => {
  const user = await User.findById(req.userId);
  if (!(await bcrypt.compare(String(req.body.password || ''), user.passwordHash)))
    return res.status(401).json({ success: false, message: 'Password is incorrect' });
  await Promise.all(userData.map((M) => M.deleteMany({ userId: req.userId })));
  await User.deleteOne({ _id: req.userId });
  clearToken(res);
  res.json({ success: true, message: 'Account deleted' });
});

module.exports = router;
