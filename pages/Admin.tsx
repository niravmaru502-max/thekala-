
import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Product, Order, Analytics, Category, Coupon, User } from '../types';
import AdminDashboard from '../components/Admin/Dashboard';
import { CATEGORIES, MATERIALS, STYLES, OCCASIONS } from '../constants';

interface AdminProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  coupons: Coupon[];
  setCoupons: React.Dispatch<React.SetStateAction<Coupon[]>>;
  users: User[];
}

const Admin: React.FC<AdminProps> = ({ products, setProducts, orders, setOrders, coupons, setCoupons, users }) => {
  const location = useLocation();
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCouponForm, setShowCouponForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form States
  const initialProductState: Partial<Product> = {
    name: '',
    price: 0,
    category: 'Shirts',
    description: '',
    stock: 50,
    material: 'Egyptian Cotton',
    style: 'Tailored',
    occasion: 'Business',
    images: ['https://picsum.photos/seed/tk-new/800/1000'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black']
  };

  const [newProduct, setNewProduct] = useState<Partial<Product>>(initialProductState);

  const [newCoupon, setNewCoupon] = useState<Coupon>({
    code: '',
    discount: 0,
    isActive: true
  });

  const totalSales = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const analytics: Analytics = {
    totalSales,
    totalOrders: orders.length,
    totalCustomers: Array.from(new Set(orders.map(o => o.userId))).length,
    revenueByDay: [
      { date: 'Mon', revenue: totalSales * 0.1 },
      { date: 'Tue', revenue: totalSales * 0.15 },
      { date: 'Wed', revenue: totalSales * 0.2 },
      { date: 'Thu', revenue: totalSales * 0.12 },
      { date: 'Fri', revenue: totalSales * 0.18 },
      { date: 'Sat', revenue: totalSales * 0.25 },
    ]
  };

  const deleteProduct = (id: string) => {
    if(window.confirm('Archive this piece from the collection? This action is permanent.')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleModify = (p: Product) => {
    setNewProduct(p);
    setEditingId(p.id);
    setShowProductForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setProducts(prev => prev.map(p => p.id === editingId ? { ...p, ...newProduct } as Product : p));
      setEditingId(null);
    } else {
      const product: Product = {
        ...newProduct as Product,
        id: `tk-${Date.now()}`,
        rating: 5.0,
        reviewsCount: 0,
        featured: true
      };
      setProducts(prev => [product, ...prev]);
    }
    setShowProductForm(false);
    setNewProduct(initialProductState);
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCoupon.code && newCoupon.discount > 0) {
      setCoupons(prev => [...prev, { ...newCoupon, code: newCoupon.code.toUpperCase() }]);
      setShowCouponForm(false);
      setNewCoupon({ code: '', discount: 0, isActive: true });
    }
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const sidebarLinks = [
    { label: 'Intelligence', path: '/admin', icon: 'fa-chart-line' },
    { label: 'Collection', path: '/admin/products', icon: 'fa-tshirt' },
    { label: 'Shipments', path: '/admin/orders', icon: 'fa-truck' },
    { label: 'Clients', path: '/admin/clients', icon: 'fa-users' },
    { label: 'Coupons', path: '/admin/coupons', icon: 'fa-ticket-alt' },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-grey">
      <div className="w-full lg:w-72 bg-white border-r border-black/5 p-6 lg:p-10 flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen z-40">
        <div>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-8 lg:mb-12">Atelier Menu</h3>
          <nav className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible space-x-4 lg:space-x-0 lg:space-y-4 pb-4 lg:pb-0 no-scrollbar">
            {sidebarLinks.map(link => (
              <Link 
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-4 p-3 lg:p-4 text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap border border-transparent ${
                  location.pathname === link.path ? 'bg-black text-white border-black' : 'text-gray-500 hover:text-black hover:bg-beige'
                }`}
              >
                <i className={`fas ${link.icon} w-5`}></i>
                <span className="hidden lg:inline">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="pt-6 border-t border-black/5 hidden lg:block">
           <Link to="/" className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black transition-colors">
             <i className="fas fa-arrow-left mr-2"></i> Exit Terminal
           </Link>
        </div>
      </div>

      <div className="flex-1 p-6 lg:p-20 overflow-y-auto">
        <header className="mb-10 lg:mb-16 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div>
            <h1 className="text-4xl lg:text-6xl font-editorial font-black italic tracking-tighter">Workspace</h1>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.4em] mt-2">Operational Command Center</p>
          </div>
          <Link to="/" className="lg:hidden text-[10px] font-bold uppercase tracking-widest text-gray-400">Exit Terminal</Link>
        </header>

        <Routes>
          <Route index element={<AdminDashboard analytics={analytics} recentOrders={orders.slice(0, 5)} />} />
          
          <Route path="products" element={
            <div className="bg-white p-6 lg:p-12 border border-black/5 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
                <h4 className="text-2xl font-editorial italic">Collection Registry</h4>
                <button 
                  onClick={() => {
                    if (showProductForm && editingId) {
                      setNewProduct(initialProductState);
                      setEditingId(null);
                    }
                    setShowProductForm(!showProductForm);
                  }} 
                  className={`btn-puro text-[10px] py-3 w-full sm:w-auto px-8 transition-colors ${showProductForm ? 'bg-black text-white' : 'bg-transparent text-black'}`}
                >
                  {showProductForm ? 'Close Editor' : 'Ingest New Piece'}
                </button>
              </div>

              {showProductForm && (
                <form onSubmit={handleAddProduct} className="mb-20 bg-grey p-8 lg:p-12 space-y-10 border-l-[6px] border-black animate-fadeIn relative">
                  <div className="absolute top-6 right-6 text-[10px] font-black uppercase tracking-widest text-black/10">
                    {editingId ? 'Modification Mode' : 'Creation Mode'}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Garment Name</label>
                      <input required type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all" placeholder="e.g. Midnight Onyx Shirt" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Price (INR)</label>
                      <input required type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Category</label>
                      <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all">
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Fabrication</label>
                      <select value={newProduct.material} onChange={e => setNewProduct({...newProduct, material: e.target.value})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all">
                        {MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Aesthetic Fit</label>
                      <select value={newProduct.style} onChange={e => setNewProduct({...newProduct, style: e.target.value})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all">
                        {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Occasion</label>
                      <select value={newProduct.occasion} onChange={e => setNewProduct({...newProduct, occasion: e.target.value})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all">
                        {OCCASIONS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Detailed Specification</label>
                    <textarea required rows={4} value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all" placeholder="Detail the craftsmanship, origin, and texture..." />
                  </div>
                  <div className="flex items-center space-x-6">
                    <button type="submit" className="btn-puro bg-black text-white px-12 py-4 shadow-xl shadow-black/10">
                      {editingId ? 'Update Collection' : 'Commit to Collection'}
                    </button>
                    {editingId && (
                      <button 
                        type="button" 
                        onClick={() => { setEditingId(null); setNewProduct(initialProductState); setShowProductForm(false); }}
                        className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                      >
                        Cancel Modification
                      </button>
                    )}
                  </div>
                </form>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] uppercase tracking-widest font-bold">
                  <thead>
                    <tr className="text-gray-400 border-b border-black/5">
                      <th className="pb-8 pl-4">ID</th>
                      <th className="pb-8">Object Details</th>
                      <th className="pb-8 text-center">Unit Stock</th>
                      <th className="pb-8 text-right pr-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {products.map(p => (
                      <tr key={p.id} className="group hover:bg-beige transition-colors duration-300">
                        <td className="py-8 pl-4 font-black text-gray-300 group-hover:text-black transition-colors">#{p.id.slice(-6)}</td>
                        <td className="py-8">
                           <div className="flex items-center space-x-6">
                              <div className="w-14 h-18 bg-grey overflow-hidden flex-shrink-0">
                                <img src={p.images[0]} className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0" />
                              </div>
                              <div>
                                <p className="font-black text-sm tracking-tight">{p.name}</p>
                                <p className="text-[9px] text-gray-400 mt-1 font-editorial italic tracking-normal lowercase">₹{p.price} • {p.category}</p>
                              </div>
                           </div>
                        </td>
                        <td className="py-8 text-center">
                          <span className={`px-3 py-1 text-[9px] rounded-full font-black ${p.stock < 10 ? 'bg-red-500 text-white' : 'bg-grey text-black border border-black/5'}`}>
                            {p.stock}
                          </span>
                        </td>
                        <td className="py-8 text-right pr-4">
                          <div className="flex items-center justify-end space-x-6">
                            <button 
                              onClick={() => handleModify(p)}
                              className="text-black hover:tracking-[0.2em] transition-all flex items-center"
                            >
                              <i className="far fa-edit mr-2"></i> Modify
                            </button>
                            <button 
                              onClick={() => deleteProduct(p.id)} 
                              className="text-red-500 hover:tracking-[0.2em] transition-all flex items-center"
                            >
                              <i className="far fa-trash-alt mr-2"></i> Archive
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          } />

          <Route path="orders" element={
            <div className="bg-white p-6 lg:p-12 border border-black/5 shadow-sm">
              <h4 className="text-2xl font-editorial mb-12 italic">Logistics Command</h4>
              <div className="space-y-8">
                {orders.length === 0 ? (
                  <div className="py-32 text-center text-gray-300 text-[10px] font-black uppercase tracking-[0.5em] italic">Archive Empty / No Transactions Logged</div>
                ) : orders.map(o => (
                  <div key={o.id} className="p-8 lg:p-10 border border-black/5 bg-grey/20 rounded-sm hover:shadow-md transition-shadow duration-500">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-10">
                      <div className="flex-grow space-y-4">
                        <div className="flex items-center gap-6">
                           <p className="text-[10px] font-black uppercase tracking-widest text-black/20">LOG REF: {o.id}</p>
                           <span className="h-[1px] w-12 bg-black/5"></span>
                           <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{o.date}</span>
                        </div>
                        <h5 className="text-2xl font-editorial italic tracking-tight">{o.address.name}</h5>
                        <p className="text-[11px] text-gray-500 font-medium tracking-wide uppercase">{o.customerEmail}</p>
                        <div className="pt-6 flex flex-wrap gap-4">
                           {o.items.map((item, i) => (
                             <div key={i} className="group relative">
                               <img src={item.images[0]} className="w-12 h-16 object-cover border border-black/5 grayscale hover:grayscale-0 transition-all cursor-crosshair" title={item.name} />
                               <div className="absolute -bottom-2 -right-2 bg-black text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                 {item.quantity}
                               </div>
                             </div>
                           ))}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-6 w-full md:w-auto border-t md:border-t-0 md:border-l border-black/5 pt-8 md:pt-0 md:pl-10">
                        <div className="text-right">
                          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Final Transaction</p>
                          <p className="font-editorial italic text-3xl">₹{o.totalAmount}</p>
                        </div>
                        <select 
                          value={o.status}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value as Order['status'])}
                          className={`text-[10px] px-6 py-3 uppercase font-black tracking-widest outline-none border transition-colors w-full md:w-auto cursor-pointer ${
                            o.status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-200' :
                            o.status === 'Cancelled' ? 'bg-red-50 text-red-600 border-red-200' :
                            'bg-black text-white border-black'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          } />

          <Route path="clients" element={
            <div className="bg-white p-6 lg:p-12 border border-black/5 shadow-sm">
              <h4 className="text-2xl font-editorial mb-12 italic">Client Directory</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] uppercase tracking-widest font-bold">
                  <thead>
                    <tr className="border-b border-black/5 text-gray-400">
                      <th className="pb-8 pl-4">Client Name</th>
                      <th className="pb-8">Identifier (Email)</th>
                      <th className="pb-8">Permissions</th>
                      <th className="pb-8 pr-4 text-right">Acquisition History</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-beige transition-colors duration-300">
                        <td className="py-8 pl-4 font-black text-sm tracking-tight">{u.name}</td>
                        <td className="py-8 text-gray-400 lowercase">{u.email}</td>
                        <td className="py-8">
                          <span className={`px-3 py-1 border rounded-full text-[9px] ${u.role === 'admin' ? 'border-red-200 text-red-600' : 'border-black/10 text-black'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-8 text-right pr-4 font-medium text-gray-300">{u.joinedDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          } />

          <Route path="coupons" element={
            <div className="bg-white p-6 lg:p-12 border border-black/5 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
                <h4 className="text-2xl font-editorial italic">Discount Schematics</h4>
                <button 
                  onClick={() => setShowCouponForm(!showCouponForm)} 
                  className={`btn-puro text-[10px] py-3 w-full sm:w-auto px-10 transition-colors ${showCouponForm ? 'bg-black text-white' : 'bg-transparent text-black'}`}
                >
                  {showCouponForm ? 'Close Schematic' : 'Create New Schema'}
                </button>
              </div>

              {showCouponForm && (
                <form onSubmit={handleAddCoupon} className="mb-16 bg-grey p-8 lg:p-12 flex flex-col md:flex-row items-end gap-10 border-l-[6px] border-black animate-fadeIn">
                  <div className="flex-1 space-y-3 w-full">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Coupon Identifier</label>
                    <input required type="text" value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all" placeholder="E.G. KAALA_SUMMER_24" />
                  </div>
                  <div className="flex-1 space-y-3 w-full">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Reduction Value (%)</label>
                    <input required type="number" max="100" min="1" value={newCoupon.discount} onChange={e => setNewCoupon({...newCoupon, discount: Number(e.target.value)})} className="w-full bg-white p-4 text-xs font-medium outline-none border border-black/5 focus:border-black transition-all" />
                  </div>
                  <button type="submit" className="btn-puro bg-black text-white px-12 h-[52px] w-full md:w-auto shadow-xl shadow-black/10">Activate Schema</button>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {coupons.map(c => (
                  <div key={c.code} className="p-8 border border-black/5 bg-grey/20 flex flex-col justify-between group hover:bg-black transition-all duration-700 hover:scale-[1.02]">
                    <div className="mb-10">
                      <div className="flex justify-between items-center mb-6">
                        <p className="text-3xl font-editorial italic group-hover:text-white transition-colors">{c.code}</p>
                        <i className="fas fa-ticket-alt text-black/10 text-3xl group-hover:text-white/10 transition-colors"></i>
                      </div>
                      <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${c.isActive ? 'text-green-500 group-hover:text-green-300' : 'text-gray-400'}`}>
                        {c.discount}% REDUCTION • {c.isActive ? 'ACTIVE PROTOCOL' : 'EXPIRED'}
                      </p>
                    </div>
                    <button 
                      onClick={() => setCoupons(prev => prev.filter(cp => cp.code !== c.code))}
                      className="w-full border border-black/10 py-3 text-[9px] font-black uppercase tracking-[0.3em] group-hover:border-white/20 group-hover:text-white hover:bg-red-600 transition-all"
                    >
                      Void Schematic
                    </button>
                  </div>
                ))}
              </div>
            </div>
          } />

          <Route path="*" element={<Navigate to="/admin" />} />
        </Routes>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s cubic-bezier(0.19, 1, 0.22, 1);
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Admin;
