const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

const demoJobs = [
  { id: '1', title: 'Senior Frontend Engineer', company: 'Google', location: 'Bangalore / Remote', workMode: 'Hybrid', jobType: 'Full-time', experience: '3-5 years', salary: '30-45 LPA', skills: ['React', 'TypeScript', 'JavaScript', 'CSS'], description: 'Build accessible, scalable web experiences for millions of users.', productBased: true, match: 92, posted: '2 hours ago' },
  { id: '2', title: 'Backend Developer', company: 'Razorpay', location: 'Bangalore', workMode: 'On-site', jobType: 'Full-time', experience: '2-4 years', salary: '18-28 LPA', skills: ['Node.js', 'MongoDB', 'Express', 'Redis'], description: 'Develop reliable payment APIs and distributed services.', productBased: true, match: 86, posted: '5 hours ago' },
  { id: '3', title: 'Full Stack Engineer', company: 'Atlassian', location: 'Remote', workMode: 'Remote', jobType: 'Full-time', experience: '3-5 years', salary: '28-40 LPA', skills: ['React', 'Node.js', 'AWS', 'PostgreSQL'], description: 'Own features across a collaborative SaaS platform.', productBased: true, match: 78, posted: '1 day ago' },
  { id: '4', title: 'Software Development Engineer', company: 'Amazon', location: 'Hyderabad', workMode: 'Hybrid', jobType: 'Full-time', experience: '1-3 years', salary: '20-32 LPA', skills: ['Java', 'DSA', 'AWS', 'System Design'], description: 'Design high-scale services and solve complex engineering problems.', productBased: true, match: 74, posted: '2 days ago' }
];

router.get('/', auth, (req, res) => {
  const { search = '', location = '', workMode = '', type = '' } = req.query;
  const filtered = demoJobs.filter(job =>
    (!search || `${job.title} ${job.company} ${job.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase())) &&
    (!location || job.location.toLowerCase().includes(location.toLowerCase())) &&
    (!workMode || job.workMode === workMode) &&
    (!type || job.jobType === type)
  );
  res.json({ success: true, data: filtered, pagination: { page: 1, total: filtered.length } });
});

router.get('/recommended', auth, (_req, res) => res.json({ success: true, data: demoJobs.slice(0, 3) }));
router.get('/saved', auth, (_req, res) => res.json({ success: true, data: [] }));
router.post('/save', auth, (req, res) => res.status(201).json({ success: true, data: req.body }));
router.post('/sync', auth, (_req, res) => res.json({ success: true, message: 'No live provider configured. Demo jobs remain available.' }));
router.get('/:id', auth, (req, res) => {
  const job = demoJobs.find(item => item.id === req.params.id);
  if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
  res.json({ success: true, data: job });
});

module.exports = router;
