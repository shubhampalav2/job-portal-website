const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();
const users = new Map();

function tokenFor(user) {
  return jwt.sign({ id: user._id?.toString() || user.id, email: user.email }, process.env.JWT_SECRET || 'dev-only-secret', { expiresIn: '8h' });
}

router.post('/signup', async (req, res, next) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;
    if (!fullName || !email || !password) return res.status(400).json({ success: false, message: 'All required fields must be provided' });
    if (password !== confirmPassword) return res.status(400).json({ success: false, message: 'Passwords do not match' });
    if (password.length < 8) return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
    const hashed = await bcrypt.hash(password, 12);
    const user = { ...req.body, id: `demo-${Date.now()}`, _id: `demo-${Date.now()}`, fullName, email: email.toLowerCase(), password: hashed };
    users.set(user.email, user);
    if (process.env.MONGODB_URI) {
      try {
      await User.updateOne({ email: user.email }, { $set: { ...req.body, email: user.email, password: hashed } }, { upsert: true });
      } catch (error) {
        console.error('MongoDB user persistence failed', error);
      }
    }
    const token = tokenFor(user);
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', maxAge: 8 * 60 * 60 * 1000 });
    res.status(201).json({ success: true, data: { user: { id: user.id, fullName, email: user.email }, token } });
  } catch (error) { next(error); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required' });
    const user = users.get(email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const token = tokenFor(user);
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', maxAge: 8 * 60 * 60 * 1000 });
    res.json({ success: true, data: { user: { id: user.id, fullName: user.fullName, email: user.email }, token } });
  } catch (error) { next(error); }
});

router.post('/logout', (_req, res) => {
  res.clearCookie('token');
  res.json({ success: true, message: 'Logged out successfully' });
});

router.get('/me', auth, (req, res) => {
  const user = users.get(req.user.email);
  res.json({ success: true, data: user ? { id: user.id, fullName: user.fullName, email: user.email, currentRole: user.currentRole, skills: user.skills } : { id: req.user.id, email: req.user.email } });
});

router.post('/forgot-password', (req, res) => res.json({ success: true, message: 'If the account exists, password reset instructions have been sent.' }));

module.exports = router;
