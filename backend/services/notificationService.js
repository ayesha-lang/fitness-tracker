// Notification banana. User ne settings mein notifications band ki hon to kuch nahi banta.
const Notification = require('../models/Notification');
const User = require('../models/User');

exports.notify = async (userId, title, body = '') => {
  try {
    const u = await User.findById(userId).select('preferences');
    if (u && u.preferences && u.preferences.notificationsEnabled === false) return;
    await Notification.create({ userId, title, body });
  } catch (e) {
    // notification fail hone se asli kaam nahi rukna chahiye
  }
};
