const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { sendToken, clearToken } = require('../utils/token');

exports.register = async (req, res) => {
  const { name, username, email, password } = req.body;
  const exists = await User.findOne({ $or: [{ email }, { username: username.toLowerCase() }] });
  if (exists) return res.status(400).json({ success: false, message: 'Email or username already in use' });

  const user = await User.create({
    name, username, email,
    passwordHash: await bcrypt.hash(password, 12),
    consentAccepted: true,
    profileImage: req.file ? `/uploads/${req.file.filename}` : '',
  });
  sendToken(res, user._id);
  res.status(201).json({ success: true, message: 'Registered successfully', data: user });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) return res.status(401).json({ success: false, message: 'Invalid email or password' });
  sendToken(res, user._id);
  res.json({ success: true, message: 'Logged in', data: user });
};

exports.logout = (req, res) => {
  clearToken(res);
  res.json({ success: true, message: 'Logged out' });
};
