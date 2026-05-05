import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Menu, X, Search } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-wrapper">
          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-btn md-hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="logo">
            <span className="logo-text">TANU</span>
            <span className="logo-subtext">RETURN GIFTS</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link></li>
            <li><Link to="/bulk-orders" onClick={() => setIsOpen(false)}>Bulk Orders</Link></li>
            <li><Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link></li>
            <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
          </ul>

          {/* Icons */}
          <div className="nav-icons">
            <button className="icon-btn" title="Search" onClick={() => setSearchOpen(!searchOpen)}>
              <Search size={20} />
            </button>
            <Link to="/cart" className="icon-btn" title="Wishlist">
              <Heart size={20} />
            </Link>
            <Link to="/cart" className="icon-btn cart-btn" title="Cart">
              <ShoppingCart size={20} />
              <span className="cart-count">0</span>
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="navbar-search">
            <input
              type="text"
              placeholder="Search for return gifts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="submit" className="search-submit-btn"><Search size={18} /></button>
            <button type="button" className="search-close-btn" onClick={() => setSearchOpen(false)}><X size={18} /></button>
          </form>
        )}
      </div>

    </nav>
  );
};

export default Navbar;
