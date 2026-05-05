import React from 'react';
import { ShoppingBag, ArrowRight, Trash2, ChevronRight, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  // Mock cart items
  const cartItems = [
    { id: 1, name: 'Traditional Brass Kumkum Box', price: 150, quantity: 2, image: '/images/wedding.png' },
    { id: 3, name: 'Kids Birthday Stationery Set', price: 45, quantity: 10, image: '/images/kids.png' },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 100;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="container py-20 text-center">
        <div className="mb-8 flex justify-center text-primary-light">
          <ShoppingBag size={100} />
        </div>
        <h1 className="text-3xl mb-4">Your Cart is Empty</h1>
        <p className="text-gray mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/shop" className="btn btn-primary px-8">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page py-16 bg-main">
      <div className="container">
        <h1 className="text-3xl mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="md:col-span-2">
            <div className="card border-none shadow-sm overflow-hidden">
              <div className="table-header hide-mobile bg-white p-4 border-bottom grid grid-cols-5 font-bold text-sm">
                <div className="col-span-2">Product</div>
                <div className="text-center">Price</div>
                <div className="text-center">Quantity</div>
                <div className="text-right">Total</div>
              </div>
              
              <div className="cart-items bg-white">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item p-4 border-bottom grid grid-cols-1 md:grid-cols-5 items-center gap-4">
                    <div className="flex items-center gap-4 md:col-span-2">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border">
                        <img src={item.image} alt={item.name} className="w-full h-full object-fit-cover" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold mb-1">{item.name}</h3>
                        <button className="text-xs text-primary flex items-center gap-1 hover:underline">
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-center md:block flex justify-between items-center">
                      <span className="md-hidden text-sm text-gray">Price:</span>
                      <span className="font-semibold">₹{item.price}</span>
                    </div>
                    <div className="flex justify-center">
                      <div className="quantity-ctrl flex items-center border rounded px-2">
                        <button className="p-1">-</button>
                        <span className="px-4 text-sm font-bold">{item.quantity}</span>
                        <button className="p-1">+</button>
                      </div>
                    </div>
                    <div className="text-right md:block flex justify-between items-center">
                      <span className="md-hidden text-sm text-gray">Total:</span>
                      <span className="font-bold text-primary-dark">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-8 flex justify-between items-center">
              <Link to="/shop" className="text-primary font-bold flex items-center gap-2">
                <ChevronRight size={18} className="rotate-180" /> Continue Shopping
              </Link>
              <button className="text-gray text-sm hover:text-primary transition">Clear Shopping Cart</button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <div className="card p-6 border-none shadow-sm sticky top-24">
              <h2 className="text-xl mb-6">Order Summary</h2>
              
              <div className="flex justify-between mb-4">
                <span className="text-gray">Subtotal</span>
                <span className="font-bold">₹{subtotal}</span>
              </div>
              
              <div className="flex justify-between mb-4">
                <span className="text-gray">Estimated Shipping</span>
                <span className="font-bold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              
              <div className="border-top my-4 pt-4 flex justify-between items-center">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-extrabold text-primary-dark">₹{total}</span>
              </div>
              
              <div className="shipping-notice p-3 bg-accent-light text-accent-dark rounded text-xs mb-6 flex items-start gap-2">
                <Truck size={16} />
                <span>{shipping === 0 ? 'Great! You have qualified for FREE shipping.' : `Add items worth ₹${1000 - subtotal} more for FREE shipping.`}</span>
              </div>

              <button className="btn btn-primary w-full py-4 mb-4 flex items-center justify-center gap-2">
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              
              <div className="payment-icons flex justify-center gap-4 opacity-50">
                {/* Placeholder icons */}
                <span className="text-xs font-bold border px-1">VISA</span>
                <span className="text-xs font-bold border px-1">UPI</span>
                <span className="text-xs font-bold border px-1">COD</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Cart;
