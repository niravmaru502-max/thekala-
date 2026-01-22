
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onRemove: (id: string, size: string, color: string) => void;
  onUpdateQuantity: (id: string, size: string, color: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ items, onRemove, onUpdateQuantity }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 1499 ? 0 : 99;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <i className="fas fa-shopping-bag text-6xl text-gray-800 mb-8"></i>
        <h2 className="text-4xl font-brand mb-4">Your bag is empty</h2>
        <p className="text-gray-500 mb-12">Discover our curated collection and find your perfect fit.</p>
        <Link to="/shop" className="bg-white text-black px-12 py-5 font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <h1 className="text-4xl font-brand mb-12">Shopping Bag ({items.length})</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {items.map((item, idx) => (
            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-white/10 last:border-0">
              <div className="w-32 aspect-[3/4] bg-gray-900 rounded overflow-hidden flex-shrink-0">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Size: {item.selectedSize} | Color: {item.selectedColor}</p>
                  </div>
                  <p className="font-bold">₹{item.price}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-white/20 rounded">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, -1)}
                      className="px-4 py-2 hover:bg-white/5"
                    >
                      <i className="fas fa-minus text-[10px]"></i>
                    </button>
                    <span className="px-4 text-sm font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, 1)}
                      className="px-4 py-2 hover:bg-white/5"
                    >
                      <i className="fas fa-plus text-[10px]"></i>
                    </button>
                  </div>
                  <button 
                    onClick={() => onRemove(item.id, item.selectedSize, item.selectedColor)}
                    className="text-[10px] uppercase font-bold text-gray-600 hover:text-white transition-colors underline underline-offset-4"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-[#111] p-8 rounded-xl border border-white/10 sticky top-24">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Order Summary</h3>
            <div className="space-y-4 text-sm mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Estimated Tax (GST 5%)</span>
                <span>₹{Math.round(subtotal * 0.05)}</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-xl font-bold mb-10 pt-4 border-t border-white/10">
              <span>Total</span>
              <span>₹{subtotal + shipping + Math.round(subtotal * 0.05)}</span>
            </div>
            <Link 
              to="/checkout" 
              className="block w-full bg-white text-black py-5 text-center font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors"
            >
              Checkout
            </Link>
            <div className="mt-8 space-y-4">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider text-center flex items-center justify-center">
                <i className="fas fa-shield-alt mr-2"></i> Secure Checkout Guaranteed
              </p>
              <div className="flex justify-center space-x-4 opacity-50">
                <i className="fab fa-cc-visa text-2xl"></i>
                <i className="fab fa-cc-mastercard text-2xl"></i>
                <i className="fab fa-google-pay text-2xl"></i>
                <i className="fas fa-university text-2xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
