const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true },
  jobTitle: { type: String, required: true },
  jobDescription: { type: String, default: '' },
  jobUrl: { type: String, default: '' },
  applicationDate: { type: Date, default: Date.now },
  resumeVersion: { type: String, default: '' },
  status: { type: String, default: 'Interested' },
  interviewDate: Date,
  recruiter: { name: String, email: String },
  notes: { type: String, default: '' },
  nextFollowUpDate: Date
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
