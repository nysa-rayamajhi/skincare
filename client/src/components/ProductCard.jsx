import { Link, useNavigate } from 'react-router-dom';
import { api, imageUrl } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const addToCart = async () => {
    if (!user) return navigate('/login');
    await api('/api/cart/items', { method: 'POST', body: JSON.stringify({ productId: product._id, quantity: 1 }) });
    navigate('/cart');
  };
  return (
    <article className="product-card">
      <Link className="product-image" to={`/products/${product._id}`}>
        <img src={imageUrl(product.image)} alt={product.name} />
        {product.bestSeller && <span className="badge">Bestseller</span>}
      </Link>
      <div className="product-info">
        <p className="product-category">{product.category?.name || 'Skincare'}</p>
        <h3><Link to={`/products/${product._id}`}>{product.name}</Link></h3>
        <div className="product-row"><strong>${Number(product.price).toFixed(2)}</strong><button className="quick-add" onClick={addToCart} disabled={product.stock < 1}>{product.stock > 0 ? 'Add' : 'Sold out'}</button></div>
      </div>
    </article>
  );
}
