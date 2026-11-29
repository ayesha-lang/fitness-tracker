// Member 4: notifications
const Notification = require('../models/Notification');

exports.list = async (req, res) => {
  const [items, unread] = await Promise.all([
    Notification.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(50),
    Notification.countDocuments({ userId: req.userId, read: false }),
  ]);
  res.json({ success: true, data: { items, unread } });
};

exports.markRead = async (req, res) => {
  const n = await Notification.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, { $set: { read: true } }, { new: true });
  if (!n) return res.status(404).json({ success: false, message: 'Notification not found' });
  res.json({ success: true, data: n });
};

exports.markAllRead = async (req, res) => {
  await Notification.updateMany({ userId: req.userId, read: false }, { $set: { read: true } });
  res.json({ success: true, message: 'All marked as read' });
};

exports.remove = async (req, res) => {
  const n = await Notification.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!n) return res.status(404).json({ success: false, message: 'Notification not found' });
  res.json({ success: true, message: 'Deleted' });
};
