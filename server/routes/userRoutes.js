const router = require('express').Router();
const User = require('../models/User');
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/profile', (req, res) => res.json({ user: req.user }));

router.put('/profile', async (req, res, next) => {
  try {
    const { name, phone, address } = req.body;
    if (name && name.trim().length < 2) return res.status(400).json({ message: 'Name is too short' });
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { ...(name && { name: name.trim() }), ...(phone !== undefined && { phone: phone.trim() }), ...(address !== undefined && { address: address.trim() }) },
      { new: true, runValidators: true }
    );
    res.json({ user });
  } catch (error) { next(error); }
});

router.get('/', authorize('admin'), async (req, res, next) => {
  try { res.json({ users: await User.find().select('-password').sort({ createdAt: -1 }) }); }
  catch (error) { next(error); }
});

router.get('/:id', authorize('admin'), async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 });
    res.json({ user, orders });
  } catch (error) { next(error); }
});

router.put('/:id', authorize('admin'), async (req, res, next) => {
  try {
    const { name, email, role, phone, address } = req.body;
    if (role && !['user', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { ...(name && { name }), ...(email && { email: email.toLowerCase().trim() }), ...(role && { role }), ...(phone !== undefined && { phone }), ...(address !== undefined && { address }) },
      { new: true, runValidators: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (error) { next(error); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await Order.deleteMany({ user: user._id });
    res.json({ message: 'User deleted' });
  } catch (error) { next(error); }
});

module.exports = router;

