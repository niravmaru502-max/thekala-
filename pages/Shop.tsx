
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Product, Category } from '../types';
import { CATEGORIES, MATERIALS, STYLES, OCCASIONS } from '../constants';

interface ShopProps {
  products: Product[];
}

const Shop: React.FC<ShopProps> = ({ products }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState(10000);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && CATEGORIES.includes(cat as Category)) {
      setActiveCategory(cat as Category);
    }
  }, [searchParams]);

  const toggleFilter = (item: string, set: string[], setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (set.includes(item)) {
      setter(set.filter(i => i !== item));
    } else {
      setter([...set, item]);
    }
  };

  const clearAllFilters = () => {
    setActiveCategory('All');
    setSelectedMaterials([]);
    setSelectedStyles([]);
    setSelectedOccasions([]);
    setPriceRange(10000);
    setSearchParams({});
  };

  const filteredProducts = products.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesPrice = p.price <= priceRange;
    const matchesMaterial = selectedMaterials.length === 0 || (p.material && selectedMaterials.includes(p.material));
    const matchesStyle = selectedStyles.length === 0 || (p.style && selectedStyles.includes(p.style));
    const matchesOccasion = selectedOccasions.length === 0 || (p.occasion && selectedOccasions.includes(p.occasion));
    
    return matchesCat && matchesPrice && matchesMaterial && matchesStyle && matchesOccasion;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0; // Default featured
  });

  return (
    <div className="editorial-container py-12">
      <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-6xl md:text-8xl font-editorial font-black italic mb-6">Archive</h1>
          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
            <span className="h-[1px] w-12 bg-black/10"></span>
            Inventory Management / {activeCategory}
          </div>
        </div>
        {(activeCategory !== 'All' || selectedMaterials.length > 0 || selectedStyles.length > 0 || selectedOccasions.length > 0) && (
          <button 
            onClick={clearAllFilters}
            className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-400 transition-colors"
          >
            Reset All Filters
          </button>
        )}
      </header>

      <div className="flex flex-col lg:flex-row gap-20">
        {/* Sidebar with Advanced Filters */}
        <aside className="w-full lg:w-72 space-y-12">
          {/* Category Filter */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-black border-b border-black/5 pb-4">Categories</h3>
            <ul className="space-y-4">
              <li>
                <button 
                  onClick={() => setActiveCategory('All')}
                  className={`text-[11px] font-medium uppercase tracking-widest transition-all ${activeCategory === 'All' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
                >
                  Entire Archive
                </button>
              </li>
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveCategory(cat)}
                    className={`text-[11px] font-medium uppercase tracking-widest transition-all ${activeCategory === cat ? 'text-black' : 'text-gray-400 hover:text-black'}`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Occasion Filter */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-black border-b border-black/5 pb-4">Occasion</h3>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map(occ => (
                <button 
                  key={occ}
                  onClick={() => toggleFilter(occ, selectedOccasions, setSelectedOccasions)}
                  className={`px-3 py-2 text-[9px] font-bold uppercase tracking-widest border transition-all ${selectedOccasions.includes(occ) ? 'bg-black text-white border-black' : 'bg-transparent text-gray-500 border-black/10 hover:border-black/30'}`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </section>

          {/* Style Filter */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-black border-b border-black/5 pb-4">Fit & Style</h3>
            <ul className="space-y-4">
              {STYLES.map(style => (
                <li key={style} className="flex items-center">
                  <button 
                    onClick={() => toggleFilter(style, selectedStyles, setSelectedStyles)}
                    className="flex items-center group w-full"
                  >
                    <div className={`w-3 h-3 border border-black/20 mr-4 transition-colors flex items-center justify-center ${selectedStyles.includes(style) ? 'bg-black border-black' : 'group-hover:border-black'}`}>
                      {selectedStyles.includes(style) && <i className="fas fa-check text-[6px] text-white"></i>}
                    </div>
                    <span className={`text-[11px] font-medium uppercase tracking-widest ${selectedStyles.includes(style) ? 'text-black' : 'text-gray-400 group-hover:text-black'}`}>{style}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Material Filter */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-black border-b border-black/5 pb-4">Fabrication</h3>
            <ul className="space-y-4">
              {MATERIALS.map(mat => (
                <li key={mat} className="flex items-center">
                   <button 
                    onClick={() => toggleFilter(mat, selectedMaterials, setSelectedMaterials)}
                    className="flex items-center group w-full"
                  >
                    <div className={`w-3 h-3 border border-black/20 mr-4 transition-colors flex items-center justify-center ${selectedMaterials.includes(mat) ? 'bg-black border-black' : 'group-hover:border-black'}`}>
                      {selectedMaterials.includes(mat) && <i className="fas fa-check text-[6px] text-white"></i>}
                    </div>
                    <span className={`text-[11px] font-medium uppercase tracking-widest ${selectedMaterials.includes(mat) ? 'text-black' : 'text-gray-400 group-hover:text-black'}`}>{mat}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Price Range Filter */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-black border-b border-black/5 pb-4">Threshold</h3>
            <div className="px-2">
              <input 
                type="range" 
                min="500" 
                max="10000" 
                step="500" 
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-black bg-grey h-[2px] rounded-full appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-6">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">MIN ₹500</span>
                <span className="text-[10px] font-bold text-black uppercase tracking-widest">Under ₹{priceRange}</span>
              </div>
            </div>
          </section>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6 border-b border-black/5 pb-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{filteredProducts.length} Objects Found</p>
            <div className="flex items-center space-x-6">
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Sequential Order:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-[10px] font-bold uppercase tracking-widest border-none focus:ring-0 cursor-pointer text-black"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-40 text-center bg-grey/50 rounded-sm">
              <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center mx-auto mb-10">
                <i className="fas fa-search-minus text-gray-300 text-3xl"></i>
              </div>
              <h2 className="text-2xl font-editorial italic mb-4">Empty Archive</h2>
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Broaden your search criteria to reveal objects.</p>
              <button onClick={clearAllFilters} className="mt-10 btn-puro">Reset Collection</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
              {filteredProducts.map((product) => (
                <Link to={`/product/${product.id}`} key={product.id} className="group reveal-up">
                  <div className="aspect-[3/4] overflow-hidden bg-grey mb-6 relative img-zoom">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover grayscale brightness-95 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100"
                    />
                    <div className="absolute top-4 left-4">
                       <span className="text-[8px] font-black uppercase tracking-[0.2em] bg-white px-2 py-1 text-black shadow-sm">
                         {product.category}
                       </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-medium tracking-tight mb-1">{product.name}</h3>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">{product.material} / {product.style}</p>
                      </div>
                      <p className="text-sm font-bold font-editorial italic">₹{product.price}</p>
                    </div>
                    <div className="pt-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                       <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">View Details <i className="fas fa-arrow-right ml-1"></i></span>
                       <div className="flex space-x-1">
                         {product.colors.slice(0, 3).map(c => (
                           <div key={c} className="w-2 h-2 rounded-full border border-black/10" style={{ backgroundColor: c.toLowerCase() }}></div>
                         ))}
                       </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
