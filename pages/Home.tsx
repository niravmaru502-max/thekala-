
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { CATEGORIES } from '../constants';

interface HomeProps {
  products: Product[];
}

const Home: React.FC<HomeProps> = ({ products }) => {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative h-[90vh] flex items-center bg-grey overflow-hidden">
        <div className="editorial-container w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
          <div className="space-y-10 reveal-up">
            <h1 className="text-6xl md:text-8xl font-editorial leading-none">
              Modern <br />
              <span className="italic">Masculinity</span>
            </h1>
            <p className="text-gray-500 max-w-sm text-lg leading-relaxed">
              Timeless silhouettes designed in Morbi for the global explorer. Discover our curated collection.
            </p>
            <div className="flex space-x-4">
              <Link to="/shop" className="btn-puro">Shop Collection</Link>
              <Link to="/try-on" className="btn-puro bg-black text-white">AI Try-On</Link>
            </div>
          </div>
          <div className="relative h-full flex justify-end">
             <div className="img-zoom w-full h-[80vh] bg-beige relative">
                <img 
                  src="https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&w=1200&q=80" 
                  className="w-full h-full object-cover grayscale brightness-95"
                  alt="Hero"
                />
                <div className="absolute -bottom-10 -left-10 bg-white p-10 border border-black/5 hidden xl:block">
                   <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Summer / 24</p>
                   <h3 className="text-3xl font-editorial italic">The Linen <br />Series</h3>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Categories Horizontal Grid */}
      <section className="py-32 bg-white">
        <div className="editorial-container">
           <div className="flex justify-between items-end mb-16">
              <h2 className="text-4xl font-editorial italic">Categories</h2>
              <Link to="/shop" className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-400 transition-colors">View All</Link>
           </div>
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
             {CATEGORIES.slice(0, 4).map(cat => (
               <Link to={`/shop?category=${cat}`} key={cat} className="group block space-y-4">
                 <div className="aspect-[3/4] bg-grey overflow-hidden img-zoom">
                   <img src={`https://picsum.photos/seed/${cat}/800/1000`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                 </div>
                 <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-center">{cat}</h3>
               </Link>
             ))}
           </div>
        </div>
      </section>

      {/* Featured Drop */}
      <section className="py-32 bg-beige">
        <div className="editorial-container text-center">
           <span className="text-[10px] font-bold uppercase tracking-[0.5em] mb-6 block">Featured Drop</span>
           <h2 className="text-5xl md:text-7xl font-editorial italic mb-20">The Noir Atelier</h2>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             {products.slice(0, 4).map(p => (
               <Link to={`/product/${p.id}`} key={p.id} className="group">
                 <div className="aspect-[3/4] bg-white overflow-hidden img-zoom mb-6">
                    <img src={p.images[0]} className="w-full h-full object-cover grayscale" />
                 </div>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">{p.category}</p>
                 <h4 className="text-sm font-medium">{p.name}</h4>
                 <p className="font-bold text-xs mt-2 italic">₹{p.price}</p>
               </Link>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
