import React, { useState } from 'react';
import { Filter, ChevronDown, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    { id: 1, name: 'Traditional Brass Kumkum Box', category: 'Wedding', price: 150, oldPrice: 200, rating: 4.8, image: '/images/wedding.png', discount: 25 },
    { id: 2, name: 'Eco-friendly Jute Handbag', category: 'General', price: 85, rating: 4.5, image: '/images/hero.png' },
    { id: 3, name: 'Kids Birthday Stationery Set', category: 'Kids', price: 45, oldPrice: 60, rating: 4.9, image: '/images/kids.png', discount: 25 },
    { id: 4, name: 'Handcrafted Ceramic Diya Set', category: 'Festivals', price: 120, rating: 4.7, image: '/images/wedding.png' },
    { id: 5, name: 'Silk Potli Bag with Beads', category: 'Wedding', price: 95, rating: 4.6, image: '/images/hero.png' },
    { id: 6, name: 'Cartoon Theme Sipper Bottle', category: 'Kids', price: 75, rating: 4.4, image: '/images/kids.png' },
    { id: 7, name: 'Brass Peacock Oil Lamp', category: 'Festivals', price: 350, oldPrice: 450, rating: 4.9, image: '/images/wedding.png', discount: 22 },
    { id: 8, name: 'Corporate Desktop Organizer', category: 'Corporate', price: 299, rating: 4.3, image: '/images/hero.png' },
  ];

  const categories = ['All', 'Wedding', 'Kids', 'Corporate', 'Festivals', 'General'];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="shop-page">
      {/* Shop Header */}
      <div className="shop-header bg-primary-light py-12">
        <div className="container text-center">
          <h1 className="text-4xl mb-2">Our Collection</h1>
          <p className="text-gray">Find the perfect return gift for your special occasion</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="shop-layout">
          {/* Sidebar Filters - Desktop */}
          <aside className="shop-sidebar hide-mobile">
            <div className="filter-section mb-8">
              <h3 className="text-lg mb-4">Categories</h3>
              <ul className="filter-list">
                {categories.map(cat => (
                  <li key={cat}>
                    <button 
                      className={`filter-link ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-section mb-8">
              <h3 className="text-lg mb-4">Price Range</h3>
              <div className="price-filters">
                <label className="flex items-center gap-2 mb-2">
                  <input type="checkbox" /> <span>Under ₹50</span>
                </label>
                <label className="flex items-center gap-2 mb-2">
                  <input type="checkbox" /> <span>₹50 - ₹100</span>
                </label>
                <label className="flex items-center gap-2 mb-2">
                  <input type="checkbox" /> <span>₹100 - ₹200</span>
                </label>
                <label className="flex items-center gap-2 mb-2">
                  <input type="checkbox" /> <span>Above ₹200</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="shop-main">
            {/* Toolbar */}
            <div className="shop-toolbar flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <button className="mobile-filter-btn md-hidden flex items-center gap-2 btn btn-outline py-2 px-4" onClick={() => setFilterOpen(!filterOpen)}>
                  <Filter size={18} /> Filters
                </button>
                <span className="text-sm text-gray">{filteredProducts.length} products found</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray hide-mobile">Sort by:</span>
                <div className="sort-select flex items-center gap-1 cursor-pointer">
                  <span className="font-semibold text-sm">Best Selling</span>
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>

            {/* Mobile Filters Overlay */}
            {filterOpen && (
              <div className="mobile-filters-overlay md-hidden">
                <div className="mobile-filters-content p-8">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl">Filters</h2>
                    <button onClick={() => setFilterOpen(false)} className="text-primary font-bold">Close</button>
                  </div>
                  {/* ... repeat filters here for mobile ... */}
                  <div className="mb-6">
                    <h3 className="mb-3">Categories</h3>
                    <div className="flex flex-wrap gap-2">
                      {categories.map(cat => (
                        <button 
                          key={cat} 
                          className={`btn btn-outline py-1 px-3 text-xs ${selectedCategory === cat ? 'bg-primary text-white' : ''}`}
                          onClick={() => { setSelectedCategory(cat); setFilterOpen(false); }}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>

    </div>
  );
};

export default Shop;
