
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem, Order, Coupon, User } from '../types';

interface CheckoutProps {
  cartItems: CartItem[];
  onPlaceOrder: (order: Order) => void;
  coupons: Coupon[];
  currentUser: User;
}

const Checkout: React.FC<CheckoutProps> = ({ cartItems, onPlaceOrder, coupons, currentUser }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: currentUser.name.split(' ')[0] || '',
    lastName: currentUser.name.split(' ')[1] || '',
    address: '',
    city: 'Morbi',
    zip: '',
    phone: '',
    email: currentUser.email || ''
  });
  const [couponInput, setCouponInput] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = activeCoupon ? (subtotal * activeCoupon.discount) / 100 : 0;
  const tax = Math.round((subtotal - discountAmount) * 0.05);
  const total = subtotal - discountAmount + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const applyCoupon = () => {
    setCouponError('');
    const found = coupons.find(c => c.code === couponInput.toUpperCase() && c.isActive);
    if(found) {
        setActiveCoupon(found);
        setCouponInput('');
    } else {
        setCouponError("This code is not valid in our records.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(() => {
      const order: Order = {
        id: `TK-${Math.floor(100000 + Math.random() * 900000)}`,
        userId: currentUser.id,
        customerEmail: currentUser.email,
        items: [...cartItems],
        totalAmount: total,
        status: 'Pending',
        address: {
            name: `${formData.firstName} ${formData.lastName}`,
            street: formData.address,
            city: formData.city,
            zip: formData.zip,
            phone: formData.phone
        },
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        paymentMethod: paymentMethod
      };
      onPlaceOrder(order);
      setIsProcessing(false);
      navigate('/profile');
    }, 2000);
  };

  if (cartItems.length === 0) return <div className="py-20 text-center font-editorial italic text-3xl">The bag is empty.</div>;

  return (
    <div className="editorial-container py-12 lg:py-20">
        <h1 className="text-5xl lg:text-7xl font-editorial italic mb-12 lg:mb-20 text-center">Acquisition</h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-7 space-y-12 lg:space-y-16">
                <section>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 lg:mb-10 border-b border-black/5 pb-4 text-gray-400">Shipping Protocol</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                        <input name="firstName" placeholder="First Name" value={formData.firstName} required onChange={handleInputChange} className="w-full bg-grey p-4 text-xs font-medium border-none outline-none focus:ring-1 focus:ring-black" />
                        <input name="lastName" placeholder="Last Name" value={formData.lastName} required onChange={handleInputChange} className="w-full bg-grey p-4 text-xs font-medium border-none outline-none focus:ring-1 focus:ring-black" />
                        <input name="address" placeholder="Address line" required onChange={handleInputChange} className="sm:col-span-2 w-full bg-grey p-4 text-xs font-medium border-none outline-none focus:ring-1 focus:ring-black" />
                        <input name="zip" placeholder="PIN Code" required onChange={handleInputChange} className="w-full bg-grey p-4 text-xs font-medium border-none outline-none focus:ring-1 focus:ring-black" />
                        <input name="city" defaultValue="Morbi" required readOnly className="w-full bg-grey/50 p-4 text-xs font-medium border-none outline-none cursor-not-allowed" />
                        <input name="phone" placeholder="Phone Number" required onChange={handleInputChange} className="sm:col-span-2 w-full bg-grey p-4 text-xs font-medium border-none outline-none focus:ring-1 focus:ring-black" />
                    </div>
                </section>

                <section>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 lg:mb-10 border-b border-black/5 pb-4 text-gray-400">Transaction Method</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {['UPI', 'Card'].map(m => (
                            <label key={m} className={`flex items-center p-6 border cursor-pointer transition-all ${paymentMethod === m ? 'border-black bg-beige' : 'border-black/5 hover:border-black/20'}`}>
                                <input type="radio" name="pay" checked={paymentMethod === m} onChange={() => setPaymentMethod(m)} className="accent-black h-4 w-4" />
                                <span className="ml-6 text-[10px] font-black uppercase tracking-widest">{m}</span>
                            </label>
                        ))}
                    </div>
                </section>
            </div>

            <div className="lg:col-span-5">
                <div className="bg-grey p-8 lg:p-10 lg:sticky lg:top-32 border border-black/5">
                    <h3 className="text-xs font-bold uppercase tracking-widest mb-10 border-b border-black/5 pb-4">Valuation Summary</h3>
                    
                    <div className="mb-8">
                        <div className="flex space-x-2">
                            <input 
                                value={couponInput}
                                onChange={(e) => setCouponInput(e.target.value)}
                                placeholder="ENTER CODE" 
                                className="flex-1 bg-white p-3 text-[10px] font-black tracking-widest border border-black/10 outline-none" 
                            />
                            <button type="button" onClick={applyCoupon} className="px-6 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest transition-all hover:bg-black/90 active:scale-95">Apply</button>
                        </div>
                        {couponError && <p className="text-[9px] text-red-500 font-bold uppercase tracking-widest mt-2">{couponError}</p>}
                        {activeCoupon && <p className="text-[9px] text-green-600 font-bold uppercase tracking-widest mt-2">Success: {activeCoupon.code} Activated ({activeCoupon.discount}%)</p>}
                    </div>

                    <div className="space-y-6 text-[11px] font-bold uppercase tracking-widest pt-6 border-t border-black/10">
                        <div className="flex justify-between text-gray-500">
                            <span>Bag Subtotal</span>
                            <span>₹{subtotal}</span>
                        </div>
                        {activeCoupon && (
                            <div className="flex justify-between text-green-600">
                                <span>Atelier Adjustment</span>
                                <span>- ₹{discountAmount}</span>
                            </div>
                        )}
                        <div className="flex justify-between text-gray-500">
                           <span>Service Charge (Tax)</span>
                           <span>₹{tax}</span>
                        </div>
                        <div className="flex justify-between text-2xl font-editorial italic pt-8 border-t border-black text-black">
                            <span>Final Total</span>
                            <span>₹{total}</span>
                        </div>
                    </div>

                    <button 
                        type="submit"
                        disabled={isProcessing}
                        className={`w-full btn-puro mt-10 flex items-center justify-center space-x-4 ${isProcessing ? 'bg-gray-100 cursor-wait' : 'bg-black text-white hover:bg-black/90'}`}
                    >
                        {isProcessing ? (
                          <>
                            <div className="h-3 w-3 border-2 border-black/10 border-t-black rounded-full animate-spin"></div>
                            <span>Authenticating...</span>
                          </>
                        ) : `Execute Acquisition — ₹${total}`}
                    </button>
                    
                    <div className="mt-8 flex justify-center space-x-6 text-gray-300">
                       <i className="fab fa-cc-visa text-2xl"></i>
                       <i className="fab fa-cc-mastercard text-2xl"></i>
                       <i className="fab fa-google-pay text-3xl"></i>
                    </div>
                </div>
            </div>
        </form>
    </div>
  );
};

export default Checkout;
