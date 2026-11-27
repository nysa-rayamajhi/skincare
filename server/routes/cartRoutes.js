const router = require('express').Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    res.json({ cart: cart || { items: [] } });
  } catch (error) { next(error); }
});

router.post('/items', async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.stock < 1) return res.status(409).json({ message: 'Product is out of stock' });
    const cart = await Cart.findOneAndUpdate(
      { user: req.user._id, 'items.product': productId },
      { $inc: { 'items.$.quantity': Number(quantity) } },
      { new: true }
    );
    if (cart) {
      const item = cart.items.find((entry) => entry.product.toString() === productId);
      if (item.quantity > product.stock) {
        item.quantity = product.stock;
        await cart.save();
      }
      await cart.populate('items.product');
      return res.status(200).json({ cart });
    }
    const created = await Cart.findOneAndUpdate(
      { user: req.user._id },
      { $push: { items: { product: productId, quantity: Math.min(Number(quantity), product.stock) } } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).populate('items.product');
    res.status(200).json({ cart: created });
  } catch (error) { next(error); }
});

router.put('/items/:productId', async (req, res, next) => {
  try {
    const quantity = Number(req.body.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ message: 'Quantity must be at least 1' });
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (quantity > product.stock) return res.status(409).json({ message: `Only ${product.stock} items are available` });
    const cart = await Cart.findOneAndUpdate(
      { user: req.user._id, 'items.product': req.params.productId },
      { $set: { 'items.$.quantity': quantity } },
      { new: true }
    ).populate('items.product');
    if (!cart) return res.status(404).json({ message: 'Cart item not found' });
    res.json({ cart });
  } catch (error) { next(error); }
});

router.delete('/items/:productId', async (req, res, next) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { user: req.user._id },
      { $pull: { items: { product: req.params.productId } } },
      { new: true }
    ).populate('items.product');
    res.json({ cart: cart || { items: [] } });
  } catch (error) { next(error); }
});

module.exports = router;

