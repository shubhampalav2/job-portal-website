const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth);

router.get('/profile', (req, res) => {
  res.json({ success: true, data: { id: req.user.id, email: req.user.email } });
});

router.put('/profile', async (req, res) => {
  const allowed = ['fullName', 'experience', 'currentRole', 'expectedSalary', 'currentSalary', 'locations', 'jobTypes', 'skills', 'linkedIn', 'github'];
  const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const user = await User.findOneAndUpdate({ email: req.user.email }, update, { new: true, runValidators: true });
  res.json({ success: true, data: user || update });
});

router.put('/change-password', async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!newPassword || newPassword.length < 8) {
    return res.status(400).json({ success: false, message: 'New password must be at least 8 characters' });
  }
  if (!currentPassword) return res.status(400).json({ success: false, message: 'Current password is required' });
  const user = await User.findOne({ email: req.user.email }).select('+password');
  if (user) {
    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();
  }
  res.json({ success: true, message: 'Password changed successfully' });
});

module.exports = router;
