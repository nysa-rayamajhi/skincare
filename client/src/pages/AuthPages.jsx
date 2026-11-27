import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError(''); setPending(true);
    try {
      const user = await login(form);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) { setError(err.message); }
    finally { setPending(false); }
  };
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">Welcome back</p><h1>Log in</h1>{error && <div className="error">{error}</div>}<label>Email<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>Password<input type="password" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label><button className="button" disabled={pending}>{pending ? 'Logging in…' : 'Log in'}</button><p>New to Lumaura? <Link to="/register">Create an account</Link></p></form></main>;
}

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError('');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    setPending(true);
    try { await register(form); navigate('/dashboard'); }
    catch (err) { setError(err.message); }
    finally { setPending(false); }
  };
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">Join Lumaura</p><h1>Create account</h1>{error && <div className="error">{error}</div>}<label>Full name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Email<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>Password<input type="password" minLength="6" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label><label>Confirm password<input type="password" required value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} /></label><button className="button" disabled={pending}>{pending ? 'Creating…' : 'Create account'}</button><p>Already registered? <Link to="/login">Log in</Link></p></form></main>;
}
