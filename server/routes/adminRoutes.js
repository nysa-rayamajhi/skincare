const router = require('express').Router();
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/dashboard', async (req, res, next) => {
  try {
    const [userCount, productCount, orderCount, recentOrders, recentUsers, deliveredOrders] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(5),
      User.find().select('name email role createdAt').sort({ createdAt: -1 }).limit(5),
      Order.find({ status: 'Delivered' }).select('subtotal')
    ]);
    const totalSales = deliveredOrders.reduce((sum, order) => sum + order.subtotal, 0);
    res.json({
      stats: { users: userCount, products: productCount, orders: orderCount, sales: totalSales },
      recentOrders,
      recentUsers
    });
  } catch (error) { next(error); }
});

module.exports = router;

