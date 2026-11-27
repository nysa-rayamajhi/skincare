import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    Promise.all([api('/api/products?featured=true'), api('/api/categories')])
      .then(([productData, categoryData]) => { setProducts(productData.products); setCategories(categoryData.categories); })
      .catch(() => {});
  }, []);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Daily ritual / 2026</p>
          <h1>Skin that feels like <em>itself.</em></h1>
          <p>High-performance botanicals and barrier-first formulas for your calmest, clearest complexion.</p>
          <Link className="button" to="/shop">Shop the collection</Link>
        </div>
        <div className="hero-art" aria-label="Botanical skincare ritual">
          <div className="bottle bottle-one"><span>LUMAURA</span></div>
          <div className="bottle bottle-two"><span>GLOW</span></div>
          <div className="leaf leaf-one"></div>
          <div className="leaf leaf-two"></div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">The essentials</p><h2>Featured formulas</h2></div><Link className="underlink" to="/shop">View all</Link></div>
        <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} />)}</div>
      </section>

      <section className="category-band">
        <div className="section-heading"><div><p className="eyebrow">Find your ritual</p><h2>Shop by concern</h2></div></div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link key={category._id} className={`category-card category-${index + 1}`} to={`/shop?category=${category._id}`}>
              <span>{category.name}</span><small>Explore collection →</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="brand-story">
        <div className="story-art"><div className="stone"></div><div className="cream-jar">LUMAURA</div></div>
        <div className="story-copy"><p className="eyebrow">Our philosophy</p><h2>Less, but better.</h2><p>We formulate uncomplicated daily care with purposeful ingredients, sensorial textures, and a respect for your skin barrier.</p><Link className="underlink" to="/about">Discover our story</Link></div>
      </section>

      <section className="promo"><p>Complimentary delivery on orders over $60</p><Link to="/shop">Begin your ritual →</Link></section>
    </>
  );
}
