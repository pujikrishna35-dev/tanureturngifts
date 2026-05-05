import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, MessageCircle, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Mock product data (in a real app, this would be fetched based on id)
  const product = {
    id: id || 1,
    name: 'Traditional Brass Kumkum Box',
    category: 'Wedding Return Gifts',
    price: 150,
    oldPrice: 200,
    rating: 4.8,
    reviews: 24,
    image: '/images/wedding.png',
    description: 'This elegant handcrafted brass kumkum box is a perfect return gift for weddings and traditional functions. It features intricate traditional designs and a premium gold-finish that adds a touch of royalty to your gifts.',
    features: [
      'Material: High-quality Pure Brass',
      'Finish: Premium Gold Polished',
      'Dimensions: 3 x 3 x 2 inches',
      'Weight: 150g',
      'Perfect for: Weddings, Housewarmings, Puja'
    ],
    bulkPricing: [
      { min: 50, price: 135 },
      { min: 100, price: 120 },
      { min: 200, price: 105 }
    ]
  };

  const total = product.price * quantity;

  return (
    <div className="product-detail-page py-12">
      <div className="container">
        {/* Breadcrumbs */}
        <nav className="breadcrumbs mb-8 text-sm text-gray">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image card overflow-hidden mb-4">
              <img src={product.image} alt={product.name} className="w-full h-auto" />
            </div>
            <div className="thumbnail-grid grid grid-cols-4 gap-4">
              <div className="thumb card border-primary"><img src={product.image} alt="thumb" /></div>
              <div className="thumb card"><img src="/images/hero.png" alt="thumb" /></div>
              <div className="thumb card"><img src="/images/kids.png" alt="thumb" /></div>
              <div className="thumb card"><img src="/images/wedding.png" alt="thumb" /></div>
            </div>
          </div>

          {/* Product Info */}
          <div className="product-content">
            <span className="category-label text-primary font-bold">{product.category}</span>
            <h1 className="text-3xl mt-2 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-secondary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-sm text-gray">{product.reviews} Customer Reviews</span>
            </div>

            <div className="price-box mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-bold text-primary-dark">₹{product.price}</span>
                <span className="text-xl text-gray text-decoration-line-through">₹{product.oldPrice}</span>
                <span className="bg-accent-light text-accent-dark px-2 py-1 rounded text-sm font-bold">25% OFF</span>
              </div>
              <p className="text-sm text-gray">Inclusive of all taxes</p>
            </div>

            {/* Bulk Discount Table */}
            <div className="bulk-pricing card p-4 mb-8 bg-primary-light border-none">
              <h3 className="text-sm font-bold mb-3">Bulk Order Discounts</h3>
              <div className="grid grid-cols-3 gap-2">
                {product.bulkPricing.map((item, idx) => (
                  <div key={idx} className="bg-white p-2 text-center rounded">
                    <p className="text-xs text-gray">{item.min}+ Qty</p>
                    <p className="font-bold">₹{item.price}/pc</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="purchase-actions mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="quantity-selector flex items-center border rounded-pill">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3">-</button>
                  <input type="number" value={quantity} readOnly className="w-12 text-center border-none" />
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3">+</button>
                </div>
                <button className="btn btn-primary flex-1 py-4">
                  <ShoppingCart size={20} className="mr-2" /> Add to Cart
                </button>
                <button className="btn btn-outline p-4" aria-label="Add to wishlist">
                  <Heart size={20} />
                </button>
              </div>

              <a 
                href={`https://wa.me/919876543210?text=Hi, I want to order ${quantity} units of ${product.name}`} 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-secondary w-full py-4 flex items-center justify-center"
              >
                <MessageCircle size={20} className="mr-2" /> Order via WhatsApp
              </a>
            </div>

            <div className="product-features grid grid-cols-2 gap-4 pt-8 border-top">
              <div className="flex items-center gap-3">
                <Truck size={20} className="text-primary" />
                <span className="text-sm">Fast India-wide Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} className="text-primary" />
                <span className="text-sm">Premium Quality Check</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw size={20} className="text-primary" />
                <span className="text-sm">Easy Bulk Replacement</span>
              </div>
              <div className="flex items-center gap-3">
                <Share2 size={20} className="text-primary" />
                <span className="text-sm">Secure Payment Options</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="product-tabs mt-16">
          <div className="tabs-header flex border-bottom mb-8">
            <button 
              className={`tab-btn py-4 px-8 font-bold ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-btn py-4 px-8 font-bold ${activeTab === 'features' ? 'active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              Features
            </button>
          </div>
          <div className="tab-content animate-fade-in">
            {activeTab === 'description' ? (
              <p className="text-gray leading-relaxed">{product.description}</p>
            ) : (
              <ul className="feature-list">
                {product.features.map((f, i) => <li key={i} className="mb-2 text-gray">• {f}</li>)}
              </ul>
            )}
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .product-tabs {
          border-top: 1px solid var(--border-color);
        }
        .tab-btn {
          position: relative;
          color: var(--text-gray);
        }
        .tab-btn.active {
          color: var(--primary);
        }
        .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--primary);
        }
        .quantity-selector {
          background: var(--bg-main);
          border-radius: 50px;
          overflow: hidden;
        }
        .quantity-selector button {
          font-weight: bold;
          transition: background 0.3s;
        }
        .quantity-selector button:hover {
          background: var(--primary-light);
        }
        .thumb {
          cursor: pointer;
          overflow: hidden;
          height: 100px;
        }
        .thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .border-primary {
          border: 2px solid var(--primary);
        }
        .w-full { width: 100%; }
        .flex-1 { flex: 1; }
        .mr-2 { margin-right: 0.5rem; }
      `}</style>
    </div>
  );
};

export default ProductDetail;
