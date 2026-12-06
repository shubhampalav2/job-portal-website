const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

const experiences = [
  {
    id: 'exp-1',
    company: 'Amazon',
    role: 'SDE 1',
    experienceLevel: '0-2 years',
    difficulty: 'Medium',
    rounds: 4,
    result: 'Selected',
    isDemo: true,
    sourceAttribution: 'Demo entry for product development',
    roundDetails: [
      { name: 'Online assessment', topics: ['DSA', 'Arrays', 'Strings'] },
      { name: 'Coding round', topics: ['Trees', 'Graphs'] },
      { name: 'Bar Raiser', topics: ['Leadership principles', 'Project discussion'] }
    ]
  }
];

router.get('/', auth, (req, res) => {
  const { company, role } = req.query;
  const filtered = experiences.filter(item =>
    (!company || item.company.toLowerCase().includes(company.toLowerCase())) &&
    (!role || item.role.toLowerCase().includes(role.toLowerCase()))
  );
  res.json({ success: true, data: filtered, pagination: { page: 1, total: filtered.length } });
});

router.get('/:id', auth, (req, res) => {
  const experience = experiences.find(item => item.id === req.params.id);
  if (!experience) return res.status(404).json({ success: false, message: 'Interview experience not found' });
  res.json({ success: true, data: experience });
});

router.post('/', auth, (req, res) => {
  const experience = { id: `exp-${Date.now()}`, isDemo: false, ...req.body };
  experiences.unshift(experience);
  res.status(201).json({ success: true, data: experience });
});

module.exports = router;
