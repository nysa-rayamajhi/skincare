import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, imageUrl } from '../services/api';

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [address, setAddress] = useState({ fullName: '', phone: '', address: '' });
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();
  const load = () => api('/api/cart').then(({ cart }) => setCart(cart)).catch((err) => setError(err.message));
  useEffect(load, []);
  const update = async (productId, quantity) => {
    try { await api(`/api/cart/items/${productId}`, { method: 'PUT', body: JSON.stringify({ quantity }) }); load(); }
    catch (err) { setError(err.message); }
  };
  const remove = async (productId) => {
    try { await api(`/api/cart/items/${productId}`, { method: 'DELETE' }); load(); }
    catch (err) { setError(err.message); }
  };
  const checkout = async (event) => {
    event.preventDefault(); setPending(true); setError('');
    try { await api('/api/orders', { method: 'POST', body: JSON.stringify(address) }); navigate('/orders'); }
    catch (err) { setError(err.message); }
    finally { setPending(false); }
  };
  const subtotal = (cart.items || []).reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  return <main className="page"><div className="page-heading"><p className="eyebrow">Your selection</p><h1>Shopping bag</h1></div>{error && <div className="error">{error}</div>}<div className="cart-layout">{cart.items?.length ? <div className="cart-items">{cart.items.map((item) => <article className="cart-item" key={item.product._id}><img src={imageUrl(item.product.image)} alt={item.product.name} /><div><p className="product-category">{item.product.category?.name || 'Skincare'}</p><h3>{item.product.name}</h3><strong>${item.product.price.toFixed(2)}</strong></div><input type="number" min="1" value={item.quantity} onChange={(event) => update(item.product._id, Number(event.target.value))} /><button className="text-button" onClick={() => remove(item.product._id)}>Remove</button></article>)}</div> : <div className="empty-state"><p>Your bag is empty.</p><Link className="underlink" to="/shop">Explore the collection</Link></div>}<aside className="checkout-card"><h2>Delivery</h2><form onSubmit={checkout}><label>Full name<input required value={address.fullName} onChange={(event) => setAddress({ ...address, fullName: event.target.value })} /></label><label>Phone<input required value={address.phone} onChange={(event) => setAddress({ ...address, phone: event.target.value })} /></label><label>Address<textarea required value={address.address} onChange={(event) => setAddress({ ...address, address: event.target.value })} /></label><div className="summary-row"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div><p className="cod-label">Payment: Cash on Delivery</p><button className="button" disabled={!cart.items?.length || pending}>{pending ? 'Placing order…' : 'Place order'}</button></form></aside></div></main>;
}
