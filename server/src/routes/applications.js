const express = require('express');
const Application = require('../models/Application');
const auth = require('../middleware/auth');
const router = express.Router();
const demoApplications = [];

router.use(auth);
router.get('/', async (req, res) => {
  res.json({ success: true, data: demoApplications, pagination: { page: 1, total: demoApplications.length } });
});
router.post('/', async (req, res) => {
  const application = { id: `app-${Date.now()}`, ...req.body, applicationDate: req.body.applicationDate || new Date().toISOString(), status: req.body.status || 'Interested' };
  demoApplications.unshift(application);
  res.status(201).json({ success: true, data: application });
});
router.put('/:id', async (req, res) => {
  const index = demoApplications.findIndex(item => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Application not found' });
  demoApplications[index] = { ...demoApplications[index], ...req.body };
  res.json({ success: true, data: demoApplications[index] });
});
router.delete('/:id', async (req, res) => {
  const index = demoApplications.findIndex(item => item.id === req.params.id);
  if (index !== -1) demoApplications.splice(index, 1);
  res.json({ success: true, message: 'Application deleted' });
});

module.exports = router;
