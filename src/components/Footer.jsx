import React from 'react';

const Footer = () => (
  <footer>
    <div className="footer-grid">
      <div>
        <div className="footer-logo">🥐 Sweet<span>Crumbs</span></div>
        <p>
          Handcrafted bakery items baked fresh every morning.
          Order via WhatsApp for same-day delivery.
        </p>
      </div>
      <div>
        <div className="footer-title">Menu</div>
        <ul className="footer-links">
          <li><a href="#products">Breads</a></li>
          <li><a href="#products">Pastries</a></li>
          <li><a href="#products">Cakes</a></li>
          <li><a href="#products">Cookies</a></li>
        </ul>
      </div>
      <div>
        <div className="footer-title">Info</div>
        <ul className="footer-links">
          <li><a href="#about">About Us</a></li>
          <li><a href="#products">Custom Orders</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="https://wa.me/919943269660" target="_blank" rel="noreferrer">Contact</a></li>
        </ul>
      </div>
      <div>
        <div className="footer-title">Hours</div>
        <ul className="footer-links">
          <li><a href="#">Mon – Sat: 7am – 8pm</a></li>
          <li><a href="#">Sunday: 8am – 6pm</a></li>
          <li><a href="tel:+919943269660">+91 99432 69660</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      <span className="footer-copy">
        © {new Date().getFullYear()} Sweet Crumbs Bakery. All rights reserved.
      </span>
      <span className="footer-credit">
        Designed &amp; Developed by{' '}
        <a
          href="https://naveen-portfolio-opal.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="footer-credit"
          style={{ textDecoration: 'none' }}
        >
          Naveen Sam Raj
        </a>
      </span>
    </div>
  </footer>
);

export default Footer;
