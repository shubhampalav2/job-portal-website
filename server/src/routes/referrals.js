const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();
const referrals = [];

router.use(auth);

router.post('/generate-message', (req, res) => {
  const { name = '[Name]', company = '[Company]', jobRole = '[Job Role]', skills = [], experience = '' } = req.body;
  const skillText = skills.length ? skills.join(', ') : 'software engineering';
  const message = `Hi ${name},\n\nI came across the ${jobRole} opportunity at ${company} and found it aligned with my experience${experience ? ` of ${experience}` : ''} in ${skillText}. I would appreciate it if you could share any guidance or refer me for this role. I would be happy to share my resume.\n\nThanks for your time!`;
  res.json({ success: true, data: { message } });
});

router.get('/', (_req, res) => res.json({ success: true, data: referrals }));
router.post('/', (req, res) => {
  const referral = { id: `ref-${Date.now()}`, ...req.body, createdAt: new Date().toISOString() };
  referrals.unshift(referral);
  res.status(201).json({ success: true, data: referral });
});

module.exports = router;
