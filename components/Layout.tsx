
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { STORE_INFO } from '../constants';
import { CartItem, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  cartItems: CartItem[];
  currentUser: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, cartItems, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Editorial Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/5">
        <div className="editorial-container h-24 flex items-center justify-between">
          <div className="flex items-center space-x-12">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-black p-2">
              <i className="fas fa-bars-staggered text-xl"></i>
            </button>
            <nav className="hidden lg:flex items-center space-x-10 text-[10px] font-black uppercase tracking-[0.4em]">
              <Link to="/shop" className="hover:text-gray-400 transition-colors">Archive</Link>
              <Link to="/try-on" className="hover:text-gray-400 transition-colors">Neural Studio</Link>
              {currentUser && <Link to="/profile" className="hover:text-gray-400 transition-colors">Account</Link>}
            </nav>
          </div>

          <Link to="/" className="text-4xl md:text-5xl font-editorial italic tracking-tighter hover:opacity-70 transition-opacity">
            THE <span className="not-italic font-black">KAALA</span>
          </Link>

          <div className="flex items-center space-x-8 md:space-x-10">
            {currentUser?.role === 'admin' && (
              <button onClick={() => navigate('/admin')} className="hidden sm:block text-[9px] font-black uppercase tracking-[0.3em] text-black bg-beige px-4 py-2 border border-black/5">
                Terminal
              </button>
            )}
            <div className="flex items-center space-x-6">
              {currentUser ? (
                <div className="flex items-center space-x-4">
                  <Link to="/profile" className="text-[10px] font-black uppercase tracking-widest hidden md:block">Hi, {currentUser.name.split(' ')[0]}</Link>
                  <button onClick={onLogout} className="hover:opacity-50 text-gray-400"><i className="fas fa-power-off"></i></button>
                </div>
              ) : (
                <Link to="/login" className="text-[10px] font-black uppercase tracking-[0.3em] hover:text-gray-400 transition-colors">Login</Link>
              )}
              <Link to="/cart" className="relative group p-2">
                <i className="fas fa-shopping-bag text-lg"></i>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-black text-white text-[8px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Fullscreen Mobile Menu */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-white z-[60] flex flex-col p-10 animate-fadeIn">
             <div className="flex justify-between items-center mb-20">
                <h2 className="text-3xl font-editorial italic tracking-tighter">Navigation</h2>
                <button onClick={() => setIsMenuOpen(false)} className="p-2"><i className="fas fa-times text-2xl"></i></button>
             </div>
             <nav className="space-y-10">
                {['Shop', 'Try-On', 'Profile', 'Admin'].map(link => (
                  <Link 
                    key={link} 
                    to={`/${link.toLowerCase()}`} 
                    className="block text-6xl font-editorial italic hover:translate-x-4 transition-all hover:text-gray-400"
                  >
                    {link}
                  </Link>
                ))}
                {currentUser && (
                  <button onClick={onLogout} className="text-left block text-5xl font-editorial italic text-red-500 mt-12">Sign Out</button>
                )}
             </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* COMPACT EDITORIAL FOOTER */}
      <footer className="bg-[#111] text-white pt-16 pb-8 border-t border-white/5">
        <div className="editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Branding & Newsletter */}
            <div className="space-y-6">
              <Link to="/" className="text-3xl font-editorial italic tracking-tighter">
                THE <span className="not-italic font-black">KAALA</span>
              </Link>
              <p className="text-gray-500 text-xs font-editorial italic max-w-xs">
                Crafting modern masculinity from Morbi. Join the archive for exclusive updates.
              </p>
              <div className="relative max-w-xs">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS" 
                  className="w-full bg-transparent border-b border-white/10 py-2 text-[9px] font-black uppercase tracking-[0.3em] outline-none focus:border-white transition-colors"
                />
                <button className="absolute right-0 bottom-2 text-[9px] font-black uppercase tracking-[0.1em] opacity-40 hover:opacity-100 transition-opacity">
                  Join
                </button>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h4 className="text-[9px] font-black uppercase tracking-[0.3em] mb-6 text-white/20">Archive</h4>
              <ul className="space-y-3 text-[9px] font-bold uppercase tracking-[0.2em]">
                <li><Link to="/shop" className="hover:text-gray-400 transition-colors">Shop All</Link></li>
                <li><Link to="/shop?category=Shirts" className="hover:text-gray-400 transition-colors">Shirts</Link></li>
                <li><Link to="/try-on" className="hover:text-gray-400 transition-colors">Neural Studio</Link></li>
              </ul>
            </div>

            {/* Client Services */}
            <div>
              <h4 className="text-[9px] font-black uppercase tracking-[0.3em] mb-6 text-white/20">Atelier</h4>
              <ul className="space-y-3 text-[9px] font-bold uppercase tracking-[0.2em]">
                <li><Link to="/profile" className="hover:text-gray-400 transition-colors">Order History</Link></li>
                <li><a href="#" className="hover:text-gray-400 transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-gray-400 transition-colors">Returns</a></li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="space-y-6">
              <h4 className="text-[9px] font-black uppercase tracking-[0.3em] mb-6 text-white/20">Contact</h4>
              <p className="text-[10px] text-gray-500 font-medium">
                {STORE_INFO.location}<br />
                {STORE_INFO.phone}
              </p>
              <div className="flex space-x-4 text-sm text-white/40">
                <a href="#" className="hover:text-white transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="#" className="hover:text-white transition-colors"><i className="fab fa-x-twitter"></i></a>
                <a href="#" className="hover:text-white transition-colors"><i className="fab fa-pinterest-p"></i></a>
              </div>
            </div>
          </div>

          {/* Minimal Bottom Bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[8px] font-black uppercase tracking-[0.4em] text-white/10">
            <p>© 2024 THE KAALA STUDIO. MORBI, INDIA.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <button onClick={scrollToTop} className="hover:text-white uppercase">Back to Top</button>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        }
      `}</style>
    </div>
  );
};

export default Layout;
