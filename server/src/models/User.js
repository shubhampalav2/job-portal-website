const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  experience: { type: String, default: '' },
  currentRole: { type: String, default: '' },
  expectedSalary: { type: String, default: '' },
  currentSalary: { type: String, default: '' },
  locations: [String],
  jobTypes: [String],
  skills: [String],
  linkedIn: { type: String, default: '' },
  github: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
