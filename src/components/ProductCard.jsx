import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <button className="wishlist-btn" aria-label="Add to wishlist">
          <Heart size={18} />
        </button>
        {product.discount && <span className="discount-tag">{product.discount}% OFF</span>}
      </div>
      <div className="product-info">
        <div className="flex justify-between items-center mb-1">
          <span className="category-label">{product.category}</span>
          <div className="rating flex items-center gap-1">
            <Star size={12} fill="currentColor" className="text-secondary" />
            <span className="text-xs font-semibold">{product.rating}</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-price">
          <span className="current-price">₹{product.price}</span>
          {product.oldPrice && <span className="old-price">₹{product.oldPrice}</span>}
        </p>
        <button className="add-to-cart-btn btn btn-outline w-full mt-4">
          <ShoppingCart size={18} className="mr-2" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};


export default ProductCard;
