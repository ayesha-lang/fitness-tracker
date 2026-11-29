// OWNER: Member 4 (optional)
const mongoose = require('mongoose');

module.exports = mongoose.model('Notification', new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, maxlength: 100 },
  body: { type: String, maxlength: 300 },
  read: { type: Boolean, default: false },
}, { timestamps: true }));
