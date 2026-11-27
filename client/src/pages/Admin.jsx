import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { api } from '../services/api';

function AdminLayout({ children }) {
  return <main className="admin-layout"><aside className="admin-sidebar"><Link className="brand brand-light" to="/admin">LUMAURA</Link><nav><NavLink to="/admin" end>Overview</NavLink><NavLink to="/admin/products">Products</NavLink><NavLink to="/admin/categories">Categories</NavLink><NavLink to="/admin/users">Users</NavLink><NavLink to="/admin/orders">Orders</NavLink><NavLink to="/admin/activities">Activity</NavLink></nav></aside><section className="admin-content">{children}</section></main>;
}

export function AdminDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { api('/api/admin/dashboard').then(setData).catch(() => {}); }, []);
  if (!data) return <AdminLayout><div className="loading">Loading…</div></AdminLayout>;
  return <AdminLayout><div className="admin-heading"><p className="eyebrow">Store overview</p><h1>Dashboard</h1></div><div className="stat-grid"><div><span>Users</span><strong>{data.stats.users}</strong></div><div><span>Products</span><strong>{data.stats.products}</strong></div><div><span>Orders</span><strong>{data.stats.orders}</strong></div><div><span>Sales</span><strong>${data.stats.sales.toFixed(2)}</strong></div></div><div className="admin-panels"><section><h2>Recent orders</h2>{data.recentOrders.map((order) => <div className="admin-row" key={order._id}><span>{order.user?.name || 'Customer'}</span><strong>${order.subtotal.toFixed(2)}</strong><em>{order.status}</em></div>)}</section><section><h2>Recent users</h2>{data.recentUsers.map((user) => <div className="admin-row" key={user._id}><span>{user.name}</span><em>{user.role}</em></div>)}</section></div></AdminLayout>;
}

export function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: '', stock: '', featured: false, bestSeller: false });
  const [image, setImage] = useState(null);
  const [editing, setEditing] = useState(null);
  const load = () => Promise.all([api('/api/products'), api('/api/categories')]).then(([p, c]) => { setProducts(p.products); setCategories(c.categories); }).catch(() => {});
  useEffect(load, []);
  const submit = async (event) => {
    event.preventDefault();
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (image) body.append('image', image);
    try {
      await api(editing ? `/api/products/${editing}` : '/api/products', { method: editing ? 'PUT' : 'POST', body });
      setEditing(null); setForm({ name: '', description: '', price: '', category: '', stock: '', featured: false, bestSeller: false }); setImage(null); load();
    } catch (error) { alert(error.message); }
  };
  const edit = (product) => { setEditing(product._id); setForm({ name: product.name, description: product.description, price: product.price, category: product.category?._id || '', stock: product.stock, featured: product.featured, bestSeller: product.bestSeller }); };
  const remove = async (id) => { if (confirm('Delete this product?')) { await api(`/api/products/${id}`, { method: 'DELETE' }); load(); } };
  return <AdminLayout><div className="admin-heading"><p className="eyebrow">Catalog</p><h1>Products</h1></div><div className="admin-form-layout"><form className="admin-form" onSubmit={submit}><h2>{editing ? 'Edit product' : 'Create product'}</h2><label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Description<textarea required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><div className="form-row"><label>Price<input type="number" min="0" step="0.01" required value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label><label>Stock<input type="number" min="0" required value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} /></label></div><label>Category<select required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option value="">Select category</option>{categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}</select></label><label>Image<input type="file" accept="image/*" onChange={(event) => setImage(event.target.files[0])} /></label><label className="check-label"><input type="checkbox" checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} /> Featured</label><label className="check-label"><input type="checkbox" checked={form.bestSeller} onChange={(event) => setForm({ ...form, bestSeller: event.target.checked })} /> Best seller</label><button className="button">{editing ? 'Update product' : 'Create product'}</button></form><div className="admin-table"><table><thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>{products.map((product) => <tr key={product._id}><td>{product.name}</td><td>${product.price.toFixed(2)}</td><td>{product.stock}</td><td><button className="table-action" onClick={() => edit(product)}>Edit</button><button className="table-action danger" onClick={() => remove(product._id)}>Delete</button></td></tr>)}</tbody></table></div></div></AdminLayout>;
}

export function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [editing, setEditing] = useState(null);
  const load = () => api('/api/categories').then(({ categories }) => setCategories(categories)).catch(() => {});
  useEffect(load, []);
  const submit = async (event) => { event.preventDefault(); try { await api(editing ? `/api/categories/${editing}` : '/api/categories', { method: editing ? 'PUT' : 'POST', body: JSON.stringify(form) }); setEditing(null); setForm({ name: '', description: '' }); load(); } catch (error) { alert(error.message); } };
  const remove = async (id) => { if (confirm('Delete this category?')) { try { await api(`/api/categories/${id}`, { method: 'DELETE' }); load(); } catch (error) { alert(error.message); } } };
  return <AdminLayout><div className="admin-heading"><p className="eyebrow">Catalog</p><h1>Categories</h1></div><div className="admin-form-layout"><form className="admin-form" onSubmit={submit}><h2>{editing ? 'Edit category' : 'Create category'}</h2><label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><button className="button">{editing ? 'Update category' : 'Create category'}</button></form><div className="admin-table"><table><thead><tr><th>Name</th><th>Description</th><th>Actions</th></tr></thead><tbody>{categories.map((category) => <tr key={category._id}><td>{category.name}</td><td>{category.description}</td><td><button className="table-action" onClick={() => { setEditing(category._id); setForm({ name: category.name, description: category.description }); }}>Edit</button><button className="table-action danger" onClick={() => remove(category._id)}>Delete</button></td></tr>)}</tbody></table></div></div></AdminLayout>;
}

export function AdminUsers() {
  const [users, setUsers] = useState([]);
  const load = () => api('/api/users').then(({ users }) => setUsers(users)).catch(() => {});
  useEffect(load, []);
  const updateRole = async (id, role) => { await api(`/api/users/${id}`, { method: 'PUT', body: JSON.stringify({ role }) }); load(); };
  const remove = async (id) => { if (confirm('Delete this user and their orders?')) { await api(`/api/users/${id}`, { method: 'DELETE' }); load(); } };
  return <AdminLayout><div className="admin-heading"><p className="eyebrow">Accounts</p><h1>Users</h1></div><div className="admin-table"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead><tbody>{users.map((user) => <tr key={user._id}><td>{user.name}</td><td>{user.email}</td><td><select value={user.role} onChange={(event) => updateRole(user._id, event.target.value)}><option value="user">user</option><option value="admin">admin</option></select></td><td><button className="table-action danger" onClick={() => remove(user._id)}>Delete</button></td></tr>)}</tbody></table></div></AdminLayout>;
}

export function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const load = () => api('/api/orders').then(({ orders }) => setOrders(orders)).catch(() => {});
  useEffect(load, []);
  const updateStatus = async (id, status) => { await api(`/api/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }); load(); };
  const remove = async (id) => { if (confirm('Delete this order?')) { await api(`/api/orders/${id}`, { method: 'DELETE' }); load(); } };
  const statuses = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  return <AdminLayout><div className="admin-heading"><p className="eyebrow">Fulfilment</p><h1>Orders</h1></div><div className="admin-table"><table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>{orders.map((order) => <tr key={order._id}><td>#{order._id.slice(-8)}</td><td>{order.user?.name || 'Deleted user'}</td><td>${order.subtotal.toFixed(2)}</td><td><select value={order.status} onChange={(event) => updateStatus(order._id, event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></td><td><button className="table-action danger" onClick={() => remove(order._id)}>Delete</button></td></tr>)}</tbody></table></div></AdminLayout>;
}

export function AdminActivities() {
  const [activities, setActivities] = useState([]);
  useEffect(() => { api('/api/activities').then(({ activities }) => setActivities(activities)).catch(() => {}); }, []);
  return <AdminLayout><div className="admin-heading"><p className="eyebrow">Audit log</p><h1>Activity</h1></div><div className="activity-list">{activities.map((activity) => <article key={activity._id}><span>{activity.type}</span><p>{activity.message}</p><time>{new Date(activity.createdAt).toLocaleString()}</time></article>)}</div></AdminLayout>;
}
