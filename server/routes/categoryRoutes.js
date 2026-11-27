const router = require('express').Router();
const Category = require('../models/Category');
const Product = require('../models/Product');
const slugify = require('../utils/slug');
const { protect, authorize } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try { res.json({ categories: await Category.find().sort({ name: 1 }) }); }
  catch (error) { next(error); }
});

router.post('/', protect, authorize('admin'), async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: 'Category name is required' });
    const category = await Category.create({ name: name.trim(), slug: slugify(name), description });
    res.status(201).json({ category });
  } catch (error) { next(error); }
});

router.put('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (update.name) update.slug = slugify(update.name);
    const category = await Category.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json({ category });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    if (await Product.exists({ category: req.params.id })) {
      return res.status(409).json({ message: 'Move or delete products in this category first' });
    }
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json({ message: 'Category deleted' });
  } catch (error) { next(error); }
});

module.exports = router;

