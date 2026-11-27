import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');

  useEffect(() => {
    api('/api/categories').then(({ categories }) => setCategories(categories)).catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    api(`/api/products${params.size ? `?${params}` : ''}`)
      .then(({ products }) => setProducts(products))
      .catch(() => setProducts([]));
  }, [search, category]);

  const updateCategory = (value) => {
    setCategory(value);
    setSearchParams(value ? { category: value } : {});
  };

  return (
    <main className="page">
      <div className="page-heading"><p className="eyebrow">The collection</p><h1>Skincare essentials</h1></div>
      <div className="shop-toolbar">
        <input aria-label="Search products" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search formulas…" />
        <select aria-label="Filter by category" value={category} onChange={(event) => updateCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
        </select>
      </div>
      {products.length ? <div className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div> : <div className="empty-state">No products match your filters.</div>}
    </main>
  );
}
