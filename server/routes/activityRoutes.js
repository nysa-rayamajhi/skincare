const router = require('express').Router();
const Activity = require('../models/Activity');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('admin'), async (req, res, next) => {
  try {
    const activities = await Activity.find().populate('actor', 'name email').sort({ createdAt: -1 }).limit(100);
    res.json({ activities });
  } catch (error) { next(error); }
});

module.exports = router;

