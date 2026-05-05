import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, Globe, Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="logo mb-4">
              <span className="logo-text">TANU</span>
              <span className="logo-subtext">RETURN GIFTS</span>
            </Link>
            <p className="text-gray mb-6">
              Chennai's premier destination for premium return gifts. Making your special occasions memorable with unique and elegant gifting options.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon"><Camera size={20} /></a>
              <a href="#" className="social-icon"><Globe size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop All</Link></li>
              <li><Link to="/bulk-orders">Bulk Orders</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <ul>
              <li className="flex gap-2">
                <MapPin size={18} className="text-primary" />
                <span>Chennai, Tamil Nadu, India</span>
              </li>
              <li className="flex gap-2">
                <Phone size={18} className="text-primary" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-2">
                <Mail size={18} className="text-primary" />
                <span>info@tanureturngifts.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h3>Stay Updated</h3>
            <p className="text-gray mb-4 text-sm">Subscribe to get notified about new arrivals and festive offers.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Your Email Address" required />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} TANU RETURN GIFTS. All rights reserved. | Shipping across India</p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
