import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, ShieldCheck, Award, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const categories = [
    { name: 'Wedding', image: '/images/wedding.png', count: '120+ Items' },
    { name: 'Birthday', image: '/images/kids.png', count: '80+ Items' },
    { name: 'Baby Shower', image: '/images/wedding.png', count: '50+ Items' },
    { name: 'Corporate', image: '/images/hero.png', count: '40+ Items' },
    { name: 'Festivals', image: '/images/kids.png', count: '90+ Items' },
  ];

  const bestSellers = [
    { id: 1, name: 'Traditional Brass Kumkum Box', category: 'Wedding', price: 150, oldPrice: 200, rating: 4.8, image: '/images/wedding.png', discount: 25 },
    { id: 2, name: 'Eco-friendly Jute Handbag', category: 'General', price: 85, rating: 4.5, image: '/images/hero.png' },
    { id: 3, name: 'Kids Birthday Stationery Set', category: 'Kids', price: 45, oldPrice: 60, rating: 4.9, image: '/images/kids.png', discount: 25 },
    { id: 4, name: 'Handcrafted Ceramic Diya Set', category: 'Festivals', price: 120, rating: 4.7, image: '/images/wedding.png' },
  ];

  const budgetOptions = [
    { label: 'Under ₹100', color: 'var(--primary-light)' },
    { label: 'Under ₹200', color: 'var(--secondary-light)' },
    { label: 'Under ₹300', color: 'var(--accent-light)' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-slide-up">
            <span className="hero-subtitle">Premium Gifting Experience</span>
            <h1 className="hero-title">Your One-Stop Destination for <span className="highlight">Memorable Return Gifts</span></h1>
            <p className="hero-description">Chennai's most loved return gift shop. We offer a wide variety of elegant and affordable gifts for every occasion.</p>
            <div className="hero-btns flex gap-4">
              <Link to="/shop" className="btn btn-primary">Shop Now</Link>
              <Link to="/bulk-orders" className="btn btn-secondary">Bulk Orders</Link>
            </div>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="section-header flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl">Shop by Category</h2>
              <p className="text-gray">Curated gifts for every special occasion</p>
            </div>
            <Link to="/shop" className="text-primary font-semibold flex items-center gap-1">
              View All <ChevronRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((cat, idx) => (
              <Link key={idx} to="/shop" className="category-card card text-center">
                <div className="cat-img-wrapper">
                  <img src={cat.image} alt={cat.name} />
                </div>
                <div className="cat-info py-4">
                  <h3 className="text-lg mb-0">{cat.name}</h3>
                  <span className="text-xs text-gray">{cat.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Budget */}
      <section className="py-12 bg-main">
        <div className="container">
          <h2 className="text-2xl text-center mb-8">Shop by Budget</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {budgetOptions.map((opt, idx) => (
              <div key={idx} className="budget-card card flex flex-col items-center justify-center gap-4 p-6" style={{ backgroundColor: opt.color, minHeight: '140px' }}>
                <h3 className="mb-0 text-center">{opt.label}</h3>
                <Link to="/shop" className="btn btn-primary py-2 px-6">Explore</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="section-header text-center mb-12">
            <h2 className="text-3xl">Best Selling Products</h2>
            <p className="text-gray">Our most loved and requested return gifts</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-main">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="feature-item text-center">
              <div className="feature-icon mb-4"><Award size={40} className="text-primary mx-auto" /></div>
              <h3 className="text-lg">Premium Quality</h3>
              <p className="text-sm text-gray">Handpicked items that reflect quality and elegance.</p>
            </div>
            <div className="feature-item text-center">
              <div className="feature-icon mb-4"><ShoppingBag size={40} className="text-primary mx-auto" /></div>
              <h3 className="text-lg">Bulk Pricing</h3>
              <p className="text-sm text-gray">Best wholesale rates for your large celebrations.</p>
            </div>
            <div className="feature-item text-center">
              <div className="feature-icon mb-4"><Truck size={40} className="text-primary mx-auto" /></div>
              <h3 className="text-lg">Fast Shipping</h3>
              <p className="text-sm text-gray">Reliable delivery across India for all orders.</p>
            </div>
            <div className="feature-item text-center">
              <div className="feature-icon mb-4"><ShieldCheck size={40} className="text-primary mx-auto" /></div>
              <h3 className="text-lg">Trusted Shop</h3>
              <p className="text-sm text-gray">Serving thousands of happy customers in Chennai.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx="true">{`
        .hero {
          position: relative;
          height: 80vh;
          min-height: 500px;
          display: flex;
          align-items: center;
          background: url('/images/hero.png') no-repeat center center/cover;
          color: white;
        }
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.2));
          z-index: 1;
        }
        .hero .container {
          position: relative;
          z-index: 2;
        }
        .hero-content {
          max-width: 600px;
        }
        .hero-subtitle {
          text-transform: uppercase;
          letter-spacing: 3px;
          font-weight: 700;
          color: var(--secondary);
          margin-bottom: 1rem;
          display: block;
        }
        .hero-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: white;
        }
        .highlight {
          color: var(--secondary);
        }
        .hero-description {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }
        .cat-img-wrapper {
          height: 180px;
          overflow: hidden;
        }
        .cat-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        .category-card:hover .cat-img-wrapper img {
          transform: scale(1.1);
        }
        .mx-auto { margin-left: auto; margin-right: auto; }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .hero {
            height: 60vh;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
