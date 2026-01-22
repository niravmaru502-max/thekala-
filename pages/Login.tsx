
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { User } from '../types';

interface LoginProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ users, setUsers, onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (users.find(u => u.email === formData.email)) {
        setError('This identifier is already in our archive.');
        return;
      }
      const newUser: User = {
        id: `u-${Date.now()}`,
        email: formData.email,
        password: formData.password,
        name: formData.name,
        role: 'customer',
        joinedDate: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
      };
      setUsers(prev => [...prev, newUser]);
      onLogin(newUser);
      navigate(redirect);
    } else {
      const user = users.find(u => u.email === formData.email && u.password === formData.password);
      if (user) {
        onLogin(user);
        navigate(user.role === 'admin' ? '/admin' : redirect);
      } else {
        setError('Authentication failed. Verify your credentials.');
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-grey px-6 py-20">
      <div className="w-full max-w-xl bg-white p-12 lg:p-20 shadow-sm border border-black/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-black"></div>
        
        <header className="mb-12 text-center">
          <h2 className="text-5xl font-editorial italic mb-4">
            {isRegistering ? 'Join the Archive' : 'Atelier Access'}
          </h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
            {isRegistering ? 'Create your profile' : 'Sign in to your account'}
          </p>
        </header>

        {error && (
          <div className="bg-red-50 border border-red-100 p-4 mb-8 text-[10px] font-bold text-red-500 uppercase tracking-widest">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {isRegistering && (
            <div>
              <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border-b border-black/20 p-3 text-sm focus:border-black transition-colors outline-none bg-transparent" 
                placeholder="JEAN-PAUL LAURENT"
              />
            </div>
          )}
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500 mb-2">Identifier (Email)</label>
            <input 
              type="email" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full border-b border-black/20 p-3 text-sm focus:border-black transition-colors outline-none bg-transparent" 
              placeholder="CLIENT@THEKAALA.COM"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500 mb-2">Secret Code (Password)</label>
            <input 
              type="password" 
              required 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full border-b border-black/20 p-3 text-sm focus:border-black transition-colors outline-none bg-transparent" 
              placeholder="••••••••"
            />
          </div>

          <button className="w-full btn-puro bg-black text-white mt-10 py-5">
            {isRegistering ? 'Create Profile' : 'Authenticate'}
          </button>
        </form>

        <footer className="mt-12 text-center border-t border-black/5 pt-10">
          <button 
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
          >
            {isRegistering ? 'Already registered? Access' : 'New client? Join Archive'}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Login;
