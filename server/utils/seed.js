require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Activity = require('../models/Activity');
const slugify = require('./slug');

const seed = async () => {
  await connectDB();
  await Promise.all([User.deleteMany(), Category.deleteMany(), Product.deleteMany(), Cart.deleteMany(), Order.deleteMany(), Activity.deleteMany()]);

  const admin = await User.create({
    name: 'Store Administrator',
    email: 'admin@lumaura.com',
    password: 'Admin123!',
    role: 'admin'
  });

  const categories = await Category.insertMany([
    { name: 'Cleansers', slug: 'cleansers', description: 'Gentle daily cleansers for balanced skin.' },
    { name: 'Serums', slug: 'serums', description: 'Targeted formulas for radiant, healthy skin.' },
    { name: 'Moisturisers', slug: 'moisturisers', description: 'Comforting hydration for every skin type.' },
    { name: 'Sun Care', slug: 'sun-care', description: 'Daily protection for luminous skin.' }
  ]);

  const products = [
    ['Dew Cloud Cleanser', 'A cushiony amino-acid gel that melts away sunscreen, makeup, and daily buildup without disrupting the skin barrier. Oat extract and glycerin leave skin soft, clean, and comfortably balanced. Massage one pump onto damp skin, then rinse with lukewarm water. Suitable for all skin types, including sensitive skin.', 28, 'Cleansers', 'dew-cloud.svg', true, true],
    ['Botanical Glow Serum', 'A concentrated radiance serum pairing niacinamide with antioxidant-rich green tea and liquorice root. It helps soften the look of uneven tone and supports a smooth, fresh finish. Press two to three drops onto clean skin morning or evening, followed by moisturiser. Fragrance-free and suitable for daily use.', 46, 'Serums', 'botanical-glow.svg', true, true],
    ['Silk Barrier Cream', 'A silky ceramide moisturiser designed to replenish dry, stressed skin. Plant-derived squalane, panthenol, and oat lipids provide lasting comfort while helping to reduce visible dryness. Apply a small layer after serum, morning and evening. Its cushioned texture absorbs without a heavy finish.', 38, 'Moisturisers', 'silk-barrier.svg', true, false],
    ['Mineral Veil SPF 50', 'A sheer, lightweight mineral sunscreen with broad-spectrum zinc oxide protection. The non-greasy formula settles quickly and leaves a natural satin finish, making it comfortable beneath makeup. Apply generously as the final step of your morning routine and reapply every two hours outdoors.', 34, 'Sun Care', 'mineral-veil.svg', true, true],
    ['Rosewater Essence', 'A refreshing first-step essence infused with rose water, beta-glucan, and humectants. It delivers an immediate veil of hydration and prepares skin for serums or moisturiser. Sweep over clean skin with clean hands or a cotton pad, then continue with the rest of your ritual.', 32, 'Serums', 'rosewater-essence.svg', false, false],
    ['Calm Ritual Balm', 'A restorative overnight balm for skin that feels tight, dry, or visibly irritated. Colloidal oatmeal and ceramides comfort the barrier while jojoba oil seals in moisture. Warm a pea-sized amount between fingertips and press over face and neck as the final evening step.', 42, 'Moisturisers', 'calm-ritual.svg', false, true],
    ['Purifying Green Tea Toner', 'A clarifying daily toner that removes residual impurities while supporting a balanced complexion. Green tea, willow bark extract, and glycerin help refine the look of pores without leaving skin feeling stripped. Apply to a cotton pad or press gently into clean skin.', 26, 'Cleansers', 'green-tea-toner.svg', false, false],
    ['Cucumber Ice Gel', 'A cooling water-gel formula created to bring quick relief to overheated or dehydrated skin. Cucumber, aloe, and low-molecular-weight hyaluronic acid provide lightweight, layered hydration. Smooth over face and neck as a serum step or use as a moisture boost in warmer weather.', 36, 'Serums', 'cucumber-gel.svg', false, true],
    ['Daily Dew Lotion', 'A breathable everyday lotion that hydrates normal to combination skin. Lactobacillus ferment and plant squalane help maintain softness while the fluid texture absorbs quickly. Use after cleansing and serum, morning or evening, for lasting comfortable moisture.', 30, 'Moisturisers', 'daily-dew.svg', false, false],
    ['Soft Matte SPF 30', 'A lightweight, makeup-friendly mineral sunscreen for everyday protection. Vitamin E and marine algae help defend against environmental stress while a soft-matte finish keeps shine controlled. Apply generously 15 minutes before sun exposure and reapply during extended outdoor activity.', 29, 'Sun Care', 'soft-matte.svg', false, true],
    ['Exfoliating Lotus Polish', 'A gentle resurfacing polish combining finely milled lotus fibre with enzyme-rich papaya. It smooths without harsh scrubbing and helps reveal a fresher-looking surface. Massage onto damp skin once or twice weekly, avoid the eye area, and rinse thoroughly.', 35, 'Cleansers', 'lotus-polish.svg', false, false],
    ['Midnight Renewal Oil', 'A replenishing night oil with rosehip, bakuchiol, and evening primrose. The dry-touch blend supports elasticity and helps soften the appearance of fine lines while you sleep. Warm three drops between palms and press over moisturiser or use alone on bare skin.', 52, 'Serums', 'renewal-oil.svg', true, true]
  ];

  await Product.insertMany(products.map(([name, description, price, categoryName, image, featured, bestSeller], index) => ({
    name,
    slug: slugify(name),
    description,
    price,
    category: categories.find((category) => category.name === categoryName)._id,
    image: `/uploads/${image}`,
    stock: 20 - index,
    featured,
    bestSeller
  })));

  await Activity.create({
    type: 'SYSTEM_READY',
    message: 'The skincare store was initialized',
    actor: admin._id,
    metadata: { source: 'seed' }
  });

  console.log('Seed complete');
  console.log('Admin login: admin@lumaura.com / Admin123!');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

