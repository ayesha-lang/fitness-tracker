const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true, minlength: 3, maxlength: 30 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  profileImage: { type: String, default: '' },
  consentAccepted: { type: Boolean, required: true },
  preferences: {
    units: { type: String, enum: ['metric', 'imperial'], default: 'metric' },
    theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
    notificationsEnabled: { type: Boolean, default: true },
  },
}, { timestamps: true });

// passwordHash kabhi API response mein nahi jayega
userSchema.set('toJSON', {
  transform: (_, ret) => { delete ret.passwordHash; delete ret.__v; return ret; },
});

module.exports = mongoose.model('User', userSchema);
