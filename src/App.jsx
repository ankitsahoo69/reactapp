import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

const Layout = ({ children }) => (
  <div className="page-wrapper">
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">VANTAGE</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
        </div>
      </div>
    </nav>
    <main>{children}</main>
    <footer className="footer">
      <p>&copy; 2026 Vantage Digital Solutions. All rights reserved.</p>
    </footer>
  </div>
);

const Home = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="hero">
      <h1 className="hero-title">Elevate Your <span style={{color: 'var(--brand)'}}>Digital Presence</span></h1>
      <p style={{color: 'var(--text-light)', fontSize: '1.2rem'}}>Professional solutions built with precision and care.</p>
      
      <div className="form-container">
        {sent ? (
          <div style={{textAlign: 'center', padding: '20px'}}>
            <h3 style={{color: 'green'}}>Message Received!</h3>
            <p>We will contact you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input type="text" placeholder="Name" required />
            </div>
            <div className="input-group">
              <input type="email" placeholder="Email" required />
            </div>
            <div className="input-group">
              <textarea placeholder="Message" rows="3"></textarea>
            </div>
            <button className="btn-submit">Get Started</button>
          </form>
        )}
      </div>
    </section>
  );
};

const Services = () => {
  const list = [
    { title: "Development", desc: "High-quality React applications." },
    { title: "Design", desc: "Modern and intuitive user interfaces." },
    { title: "SEO", desc: "Search engine optimization for growth." }
  ];

  return (
    <div className="services-container">
      <h2 style={{textAlign: 'center', marginBottom: '3rem'}}>Our Services</h2>
      <div className="grid">
        {list.map((item, i) => (
          <div key={i} className="card">
            <h3>{item.title}</h3>
            <p style={{color: 'var(--text-light)'}}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}