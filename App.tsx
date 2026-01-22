
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import VirtualTryOn from './pages/VirtualTryOn';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Profile from './pages/Profile';
import { Product, CartItem, Order, User, Coupon } from './types';
import { MOCK_PRODUCTS } from './constants';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([
    { id: 'admin-1', email: 'admin@thekaala.com', name: 'Master Admin', role: 'admin', password: 'admin123', joinedDate: 'Jan 2024' }
  ]);
  const [coupons, setCoupons] = useState<Coupon[]>([
    { code: 'KAALA10', discount: 10, isActive: true },
    { code: 'MORBI', discount: 20, isActive: true }
  ]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Initialize data
  useEffect(() => {
    const savedCart = localStorage.getItem('tk_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    
    const savedProducts = localStorage.getItem('tk_products');
    if (savedProducts) setProducts(JSON.parse(savedProducts));

    const savedOrders = localStorage.getItem('tk_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));

    const savedUsers = localStorage.getItem('tk_users');
    if (savedUsers) setUsers(JSON.parse(savedUsers));

    const activeUser = localStorage.getItem('tk_current_user');
    if (activeUser) setCurrentUser(JSON.parse(activeUser));
  }, []);

  useEffect(() => {
    localStorage.setItem('tk_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('tk_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('tk_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('tk_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('tk_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('tk_current_user');
    }
  }, [currentUser]);

  const addToCart = (product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => item === existing ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, selectedSize: size, selectedColor: color, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.selectedSize === size && item.selectedColor === color)));
  };

  const updateQuantity = (productId: string, size: string, color: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId && item.selectedSize === size && item.selectedColor === color) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleLogin = (user: User) => setCurrentUser(user);
  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
  };

  const placeOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setProducts(prev => prev.map(p => {
      const orderItem = order.items.find(item => item.id === p.id);
      if (orderItem) return { ...p, stock: Math.max(0, p.stock - orderItem.quantity) };
      return p;
    }));
    setCart([]);
  };

  return (
    <HashRouter>
      <Layout cartItems={cart} currentUser={currentUser} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Home products={products.filter(p => p.featured).slice(0, 4)} />} />
          <Route path="/shop" element={<Shop products={products} />} />
          <Route path="/product/:id" element={<ProductDetail products={products} onAddToCart={addToCart} />} />
          <Route path="/cart" element={<Cart items={cart} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />} />
          <Route path="/login" element={<Login users={users} setUsers={setUsers} onLogin={handleLogin} />} />
          
          <Route path="/checkout" element={
            currentUser ? <Checkout cartItems={cart} onPlaceOrder={placeOrder} coupons={coupons} currentUser={currentUser} /> 
            : <Navigate to="/login?redirect=checkout" />
          } />
          
          <Route path="/profile" element={
            currentUser ? <Profile currentUser={currentUser} orders={orders.filter(o => o.userId === currentUser.id)} /> 
            : <Navigate to="/login" />
          } />

          <Route path="/try-on" element={<VirtualTryOn products={products} />} />
          
          <Route path="/admin/*" element={
            currentUser?.role === 'admin' ? 
            <Admin 
              products={products} setProducts={setProducts} 
              orders={orders} setOrders={setOrders}
              coupons={coupons} setCoupons={setCoupons}
              users={users}
            /> : <Navigate to="/login" />
          } />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
