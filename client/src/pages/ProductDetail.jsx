import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, imageUrl } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  useEffect(() => {
    api(`/api/products/${id}`).then(({ product }) => setProduct(product)).catch((err) => setError(err.message));
  }, [id]);

  const addToCart = async () => {
    if (!user) return navigate('/login');
    try {
      await api('/api/cart/items', { method: 'POST', body: JSON.stringify({ productId: id, quantity }) });
      navigate('/cart');
    } catch (err) { setError(err.message); }
  };
  if (!product) return <div className="loading">{error || 'Loading…'}</div>;
  return (
    <main className="detail-page">
      <div className="detail-image"><img src={imageUrl(product.image)} alt={product.name} /></div>
      <div className="detail-copy">
        <p className="eyebrow">{product.category?.name}</p>
        <h1>{product.name}</h1>
        <strong className="detail-price">${Number(product.price).toFixed(2)}</strong>
        <p>{product.description}</p>
        <p className="stock">{product.stock > 0 ? `${product.stock} available` : 'Currently sold out'}</p>
        {error && <div className="error">{error}</div>}
        <div className="detail-actions">
          <input className="quantity-input" type="number" min="1" max={product.stock} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} />
          <button className="button" onClick={addToCart} disabled={product.stock < 1}>Add to cart</button>
        </div>
      </div>
    </main>
  );
}
