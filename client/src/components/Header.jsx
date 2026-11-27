import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <Link className="brand" to="/">LUMAURA</Link>
      <nav className="nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-actions">
        {user ? (
          <>
            <Link className="text-link" to={user.role === 'admin' ? '/admin' : '/dashboard'}>{user.role === 'admin' ? 'Admin' : 'Account'}</Link>
            <Link className="icon-link" to="/cart">Cart</Link>
            <button className="text-button" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="text-link" to="/login">Login</Link>
            <Link className="button button-small" to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}
