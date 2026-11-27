const router = require('express').Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Order = require('../models/Order');
const recordActivity = require('../utils/activity');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.post('/', async (req, res, next) => {
  try {
    const { fullName, phone, address } = req.body;
    if (!fullName || !phone || !address) return res.status(400).json({ message: 'Complete delivery information is required' });
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });

    const items = [];
    let subtotal = 0;
    for (const entry of cart.items) {
      const product = await Product.findById(entry.product._id);
      if (!product) return res.status(409).json({ message: 'A cart product is no longer available' });
      if (entry.quantity > product.stock) {
        return res.status(409).json({ message: `${product.name} has only ${product.stock} in stock` });
      }
      const lineTotal = product.price * entry.quantity;
      subtotal += lineTotal;
      items.push({
        product: product._id,
        nameSnapshot: product.name,
        priceSnapshot: product.price,
        quantity: entry.quantity,
        lineTotal
      });
    }

    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }
    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress: { fullName: fullName.trim(), phone: phone.trim(), address: address.trim() },
      paymentMethod: 'COD',
      subtotal
    });
    await Cart.findOneAndUpdate({ user: req.user._id }, { $set: { items: [] } });
    await recordActivity('ORDER_CREATED', `New order placed by ${req.user.name}`, req.user._id, { orderId: order._id, subtotal });
    res.status(201).json({ order });
  } catch (error) { next(error); }
});

router.get('/mine', async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name image').sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) { next(error); }
});

router.get('/', authorize('admin'), async (req, res, next) => {
  try {
    const orders = await Order.find().populate('user', 'name email').populate('items.product', 'name image').sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email').populate('items.product', 'name image');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (req.user.role !== 'admin' && order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json({ order });
  } catch (error) { next(error); }
});

router.put('/:id/status', authorize('admin'), async (req, res, next) => {
  try {
    const allowed = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status' });
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    await recordActivity('ORDER_STATUS_CHANGED', `Order status changed to ${order.status}`, req.user._id, { orderId: order._id, status: order.status });
    res.json({ order });
  } catch (error) { next(error); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted' });
  } catch (error) { next(error); }
});

module.exports = router;

