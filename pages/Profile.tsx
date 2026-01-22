
import React from 'react';
import { Link } from 'react-router-dom';
import { User, Order } from '../types';

interface ProfileProps {
  currentUser: User;
  orders: Order[];
}

const Profile: React.FC<ProfileProps> = ({ currentUser, orders }) => {
  return (
    <div className="editorial-container py-20">
      <div className="flex flex-col lg:flex-row gap-20">
        {/* Profile Sidebar */}
        <aside className="w-full lg:w-80">
          <div className="bg-grey p-10 border border-black/5">
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-black text-white flex items-center justify-center rounded-full mx-auto mb-6 text-3xl font-editorial italic">
                {currentUser.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-editorial italic">{currentUser.name}</h2>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Member since {currentUser.joinedDate}</p>
            </div>
            
            <nav className="space-y-4 pt-10 border-t border-black/10">
              <Link to="/profile" className="block text-[10px] font-black uppercase tracking-[0.3em] text-black">Dashboard</Link>
              <Link to="/try-on" className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black transition-colors">Digital Atelier</Link>
              <Link to="/shop" className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black transition-colors">Continue Shopping</Link>
            </nav>
          </div>
        </aside>

        {/* Orders Content */}
        <div className="flex-1">
          <h1 className="text-5xl font-editorial italic mb-12">Collection History</h1>
          
          {orders.length === 0 ? (
            <div className="py-20 text-center glass rounded-sm">
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">No objects acquired yet.</p>
              <Link to="/shop" className="btn-puro mt-10 inline-block">Explore the Archive</Link>
            </div>
          ) : (
            <div className="space-y-10">
              {orders.map(order => (
                <div key={order.id} className="border border-black/5 bg-grey/30 p-8 rounded-sm hover:border-black/20 transition-all">
                  <div className="flex flex-col md:flex-row justify-between mb-8 gap-6">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Reference: {order.id}</p>
                      <h4 className="text-xl font-editorial italic">{order.date}</h4>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1 border border-black rounded-full">
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <div className="flex items-center space-x-6">
                          <img src={item.images[0]} className="w-16 h-20 object-cover grayscale" alt={item.name} />
                          <div>
                            <h5 className="text-sm font-bold">{item.name}</h5>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.selectedSize} / {item.quantity} Unit(s)</p>
                          </div>
                        </div>
                        <p className="text-sm font-bold">₹{item.price * item.quantity}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-black/10 mt-8 pt-8 flex justify-between items-end">
                    <div>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Shipping Destination</p>
                      <p className="text-xs text-gray-500">{order.address.street}, {order.address.city}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Valuation</p>
                      <p className="text-2xl font-editorial italic">₹{order.totalAmount}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
