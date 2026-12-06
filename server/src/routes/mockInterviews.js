const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();
const interviews = [];

router.use(auth);

router.post('/start', (req, res) => {
  const interview = {
    id: `interview-${Date.now()}`,
    configuration: req.body,
    answers: [],
    status: 'in-progress',
    startedAt: new Date().toISOString()
  };
  interviews.unshift(interview);
  res.status(201).json({ success: true, data: { ...interview, question: 'How would you optimize a React application with a large, frequently updated list?' } });
});

router.post('/:id/answer', (req, res) => {
  const interview = interviews.find(item => item.id === req.params.id);
  if (!interview) return res.status(404).json({ success: false, message: 'Interview not found' });
  interview.answers.push({ answer: req.body.answer, answeredAt: new Date().toISOString() });
  res.json({ success: true, data: { received: true, followUp: 'Please explain how you would measure whether the optimization improves performance.' } });
});

router.post('/:id/complete', (req, res) => {
  const interview = interviews.find(item => item.id === req.params.id);
  if (!interview) return res.status(404).json({ success: false, message: 'Interview not found' });
  interview.status = 'completed';
  interview.completedAt = new Date().toISOString();
  interview.report = {
    overallScore: 82,
    technicalScore: 84,
    problemSolvingScore: 80,
    communicationScore: 83,
    strengths: ['Clear explanation', 'Considers performance tradeoffs'],
    weaknesses: ['Add explicit profiling evidence'],
    nextSteps: ['Practice system design follow-ups', 'Review React reconciliation']
  };
  res.json({ success: true, data: interview.report });
});

router.get('/history', (_req, res) => res.json({ success: true, data: interviews }));

module.exports = router;
