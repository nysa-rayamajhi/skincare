const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const Product = require('../models/Product');
const slugify = require('../utils/slug');
const recordActivity = require('../utils/activity');
const { protect, authorize } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'uploads'),
  filename: (req, file, callback) => {
    const safe = `${Date.now()}-${file.originalname.replace(/[^a-z0-9.-]/gi, '-')}`;
    callback(null, safe);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => callback(null, /^image\/(jpeg|png|webp|gif|svg\+xml)$/.test(file.mimetype))
});

router.get('/', async (req, res, next) => {
  try {
    const { search, category, featured, bestSeller } = req.query;
    const query = {};
    if (search) query.name = { $regex: search, $options: 'i' };
    if (category) query.category = category;
    if (featured === 'true') query.featured = true;
    if (bestSeller === 'true') query.bestSeller = true;
    const products = await Product.find(query).populate('category', 'name slug').sort({ createdAt: -1 });
    res.json({ products });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (error) { next(error); }
});

router.post('/', protect, authorize('admin'), upload.single('image'), async (req, res, next) => {
  try {
    const { name, description, price, category, stock, featured, bestSeller } = req.body;
    if (!name || !description || price === undefined || !category) {
      return res.status(400).json({ message: 'Name, description, price, and category are required' });
    }
    const product = await Product.create({
      name: name.trim(), slug: slugify(name), description: description.trim(),
      price: Number(price), category, stock: Number(stock || 0),
      featured: featured === 'true', bestSeller: bestSeller === 'true',
      image: req.file ? `/uploads/${req.file.filename}` : '/uploads/placeholder.svg'
    });
    await recordActivity('PRODUCT_CREATED', `Product created: ${product.name}`, req.user._id, { productId: product._id });
    res.status(201).json({ product });
  } catch (error) { next(error); }
});

router.put('/:id', protect, authorize('admin'), upload.single('image'), async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (update.name) update.slug = slugify(update.name);
    if (update.price !== undefined) update.price = Number(update.price);
    if (update.stock !== undefined) update.stock = Number(update.stock);
    if (update.featured !== undefined) update.featured = update.featured === 'true';
    if (update.bestSeller !== undefined) update.bestSeller = update.bestSeller === 'true';
    if (req.file) update.image = `/uploads/${req.file.filename}`;
    const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }).populate('category');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await recordActivity('PRODUCT_UPDATED', `Product updated: ${product.name}`, req.user._id, { productId: product._id });
    res.json({ product });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await recordActivity('PRODUCT_DELETED', `Product deleted: ${product.name}`, req.user._id, { productId: product._id });
    res.json({ message: 'Product deleted' });
  } catch (error) { next(error); }
});

module.exports = router;

