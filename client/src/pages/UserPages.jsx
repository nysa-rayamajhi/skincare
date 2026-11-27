import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export function Dashboard() {
  const { user, setUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' });
  const [message, setMessage] = useState('');
  useEffect(() => { api('/api/orders/mine').then(({ orders }) => setOrders(orders)).catch(() => {}); }, []);
  const saveProfile = async (event) => {
    event.preventDefault();
    try { const data = await api('/api/users/profile', { method: 'PUT', body: JSON.stringify(profile) }); setUser(data.user); setMessage('Profile updated'); }
    catch (err) { setMessage(err.message); }
  };
  return <main className="page dashboard-page"><div className="page-heading"><p className="eyebrow">My account</p><h1>Welcome, {user?.name}</h1></div><div className="account-grid"><section className="account-card"><h2>Account details</h2><form onSubmit={saveProfile}>{message && <p>{message}</p>}<label>Name<input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></label><label>Phone<input value={profile.phone} onChange={(event) => setProfile({ ...profile, phone: event.target.value })} /></label><label>Address<textarea value={profile.address} onChange={(event) => setProfile({ ...profile, address: event.target.value })} /></label><button className="button">Save profile</button></form></section><section className="account-card"><h2>Recent orders</h2>{orders.length ? orders.slice(0, 4).map((order) => <Link className="order-row" key={order._id} to={`/orders/${order._id}`}><span>#{order._id.slice(-6)}</span><strong>${order.subtotal.toFixed(2)}</strong><em>{order.status}</em></Link>) : <p className="muted">No orders yet.</p>}</section></div></main>;
}

export function Orders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api('/api/orders/mine').then(({ orders }) => setOrders(orders)).catch(() => {}); }, []);
  return <main className="page"><div className="page-heading"><p className="eyebrow">Purchase history</p><h1>My orders</h1></div>{orders.length ? <div className="order-list">{orders.map((order) => <Link className="order-card" key={order._id} to={`/orders/${order._id}`}><div><p>Order #{order._id.slice(-8).toUpperCase()}</p><strong>${order.subtotal.toFixed(2)}</strong></div><span className={`status status-${order.status.toLowerCase()}`}>{order.status}</span></Link>)}</div> : <div className="empty-state">No orders yet.</div>}</main>;
}

export function OrderDetail() {
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const id = window.location.pathname.split('/').pop();
    api(`/api/orders/${id}`).then(({ order }) => setOrder(order)).catch((err) => setError(err.message));
  }, []);
  if (error) return <div className="loading">{error}</div>;
  if (!order) return <div className="loading">Loading…</div>;
  return <main className="page"><div className="page-heading"><p className="eyebrow">Order details</p><h1>#{order._id.slice(-8).toUpperCase()}</h1></div><div className="order-detail"><div>{order.items.map((item) => <div className="order-item" key={item.product}><div><h3>{item.nameSnapshot}</h3><p>Quantity: {item.quantity}</p></div><strong>${item.lineTotal.toFixed(2)}</strong></div>)}</div><aside className="checkout-card"><p className="eyebrow">Status</p><h2>{order.status}</h2><p>Payment: Cash on Delivery</p><p>{order.shippingAddress.fullName}<br />{order.shippingAddress.address}<br />{order.shippingAddress.phone}</p><div className="summary-row"><span>Total</span><strong>${order.subtotal.toFixed(2)}</strong></div></aside></div></main>;
}
