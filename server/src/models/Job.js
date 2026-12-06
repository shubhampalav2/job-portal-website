const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: 'Remote' },
  workMode: { type: String, enum: ['Remote', 'Hybrid', 'On-site'], default: 'Remote' },
  jobType: { type: String, enum: ['Full-time', 'Contract'], default: 'Full-time' },
  experience: { type: String, default: '1-3 years' },
  salary: { type: String, default: '' },
  skills: [String],
  description: { type: String, default: '' },
  source: { type: String, default: 'Demo' },
  sourceUrl: { type: String, default: '' },
  productBased: { type: Boolean, default: true },
  isDemo: { type: Boolean, default: true }
}, { timestamps: true });

jobSchema.index({ title: 'text', company: 'text', description: 'text' });
module.exports = mongoose.model('Job', jobSchema);
