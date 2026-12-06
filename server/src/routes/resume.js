const express = require('express');
const multer = require('multer');
const auth = require('../middleware/auth');
const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.mimetype)) {
      return callback(new Error('Only PDF and DOCX resumes are supported'));
    }
    callback(null, true);
  }
});

const resumes = [];

router.use(auth);
router.get('/', (_req, res) => res.json({ success: true, data: resumes }));

router.post('/upload', upload.single('resume'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'Resume file is required' });
  const resume = {
    id: `resume-${Date.now()}`,
    fileName: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size,
    uploadedAt: new Date().toISOString()
  };
  resumes.unshift(resume);
  res.status(201).json({ success: true, data: resume });
});

router.post('/analyze', (req, res) => {
  const targetRole = req.body.targetRole || 'Software Engineer';
  res.json({
    success: true,
    data: {
      atsScore: 78,
      strengths: ['Clear technical skills section', 'Readable professional structure'],
      weaknesses: ['Limited measurable impact', 'Keywords can be more role-specific'],
      missingKeywords: ['System design', 'CI/CD', 'Testing'],
      formattingIssues: [],
      targetRole,
      suggestions: ['Quantify achievements with supported metrics', `Tailor keywords to the ${targetRole} description`]
    }
  });
});

router.post('/optimize', (req, res) => {
  res.json({
    success: true,
    data: {
      targetRole: req.body.targetRole || 'Software Engineer',
      summary: 'Software engineer focused on building scalable, accessible applications.',
      note: 'Review and edit this draft. Only add achievements supported by your actual experience.'
    }
  });
});

router.get('/:id', (req, res) => {
  const resume = resumes.find(item => item.id === req.params.id);
  if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
  res.json({ success: true, data: resume });
});

module.exports = router;
