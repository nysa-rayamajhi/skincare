const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const recordActivity = require('../utils/activity');
const { protect } = require('../middleware/auth');

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    if (!name || !email || !password || password !== confirmPassword) {
      return res.status(400).json({ message: 'Name, email, and matching passwords are required' });
    }
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) return res.status(409).json({ message: 'Email is already registered' });
    const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password });
    await recordActivity('USER_REGISTERED', `New user registered: ${user.name}`, user._id, { email: user.email });
    res.status(201).json({
      token: signToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) { next(error); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({
      token: signToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, address: user.address }
    });
  } catch (error) { next(error); }
});

router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

router.post('/logout', (req, res) => res.json({ message: 'Logged out' }));

module.exports = router;

