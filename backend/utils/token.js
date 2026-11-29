const jwt = require('jsonwebtoken');

const sameSite = process.env.COOKIE_SAMESITE || 'lax';

const cookieOptions = () => ({
  httpOnly: true,
  sameSite,
  secure: process.env.NODE_ENV === 'production' || sameSite === 'none',
});

exports.sendToken = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  res.cookie('token', token, { ...cookieOptions(), maxAge: 7 * 24 * 60 * 60 * 1000 });
};

exports.clearToken = (res) => res.clearCookie('token', cookieOptions());
