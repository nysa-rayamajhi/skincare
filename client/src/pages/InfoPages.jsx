import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function Categories() {
  const [categories, setCategories] = useState([]);
  useEffect(() => { api('/api/categories').then(({ categories }) => setCategories(categories)).catch(() => {}); }, []);
  return <main className="page"><div className="page-heading"><p className="eyebrow">Browse</p><h1>Skincare categories</h1></div><div className="category-grid">{categories.map((category, index) => <Link key={category._id} className={`category-card category-${(index % 4) + 1}`} to={`/shop?category=${category._id}`}><span>{category.name}</span><small>{category.description || 'Explore collection'} →</small></Link>)}</div></main>;
}

export function About() {
  return <main className="page prose-page"><p className="eyebrow">Our story</p><h1>Careful formulas. Clear intentions.</h1><p>Lumaura creates considered skincare for modern routines. We prioritize barrier-supporting ingredients, comfortable textures, and formulas that feel as good as they perform.</p><div className="values-grid"><div><h3>Purposeful</h3><p>Every formula begins with a clear role in a daily ritual.</p></div><div><h3>Gentle</h3><p>Comfort and consistency guide every texture and ingredient choice.</p></div><div><h3>Essential</h3><p>We make only what we believe belongs in a thoughtful routine.</p></div></div></main>;
}

export function Contact() {
  return <main className="page prose-page"><p className="eyebrow">We are here</p><h1>Contact Lumaura</h1><div className="contact-grid"><div><h3>Email</h3><p>hello@lumaura.com</p></div><div><h3>Phone</h3><p>+1 555 014 2400</p></div><div><h3>Hours</h3><p>Monday–Saturday, 9am–6pm</p></div></div></main>;
}
