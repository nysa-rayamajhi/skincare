import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div><Link className="brand brand-light" to="/">LUMAURA</Link><p>Thoughtful skincare for calm, luminous everyday rituals.</p></div>
        <div><h3>Explore</h3><Link to="/shop">Shop all</Link><Link to="/categories">Categories</Link><Link to="/about">Our story</Link></div>
        <div><h3>Visit</h3><p>hello@lumaura.com</p><p>+1 555 014 2400</p><p>Daily, 9am–6pm</p></div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Lumaura Skincare</div>
    </footer>
  );
}
