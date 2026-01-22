
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';
import { geminiService } from '../services/gemini';

interface ProductDetailProps {
  products: Product[];
  onAddToCart: (p: Product, size: string, color: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ products, onAddToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const [stylingAdvice, setStylingAdvice] = useState<string>('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      fetchAdvice();
    }
  }, [product]);

  const fetchAdvice = async () => {
    if (product) {
      setIsLoadingAdvice(true);
      const advice = await geminiService.getStylingAdvice(product.name);
      setStylingAdvice(advice);
      setIsLoadingAdvice(false);
    }
  };

  if (!product) return <div className="py-20 text-center">Product not found.</div>;

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-gray-900 overflow-hidden rounded-xl border border-white/5">
            <img src={product.images[activeImage] || product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex space-x-4">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImage(i)}
                className={`w-24 aspect-[3/4] overflow-hidden rounded-lg border-2 transition-all ${activeImage === i ? 'border-white' : 'border-transparent opacity-50 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-8 border-b border-white/10 pb-8">
            <nav className="flex items-center text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-6 space-x-2">
              <Link to="/shop" className="hover:text-white">Shop</Link>
              <span>/</span>
              <Link to={`/shop?category=${product.category}`} className="hover:text-white">{product.category}</Link>
              <span>/</span>
              <span className="text-white">{product.name}</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-brand mb-4">{product.name}</h1>
            <p className="text-2xl font-bold mb-6">₹{product.price}</p>
            <p className="text-gray-400 leading-relaxed text-sm max-w-lg">{product.description}</p>
          </div>

          <div className="space-y-8 mb-10">
            {/* Colors */}
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-4">Color: <span className="text-white">{selectedColor}</span></h4>
              <div className="flex space-x-3">
                {product.colors.map(color => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-10 px-4 text-xs font-bold uppercase tracking-wider border transition-all ${selectedColor === color ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30'}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Select Size</h4>
                <button className="text-[10px] uppercase font-bold underline text-gray-500 hover:text-white transition-colors">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 w-12 flex items-center justify-center text-xs font-bold border transition-all ${selectedSize === size ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <button 
              onClick={() => onAddToCart(product, selectedSize, selectedColor)}
              className="flex-1 bg-white text-black py-5 font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors"
            >
              Add to Bag
            </button>
            <Link 
              to={`/try-on?productId=${product.id}`}
              className="px-8 py-5 border border-white/20 flex items-center justify-center hover:bg-white/5 transition-colors"
            >
              <i className="fas fa-magic mr-3"></i>
              <span className="text-xs font-bold uppercase tracking-widest">Virtual Try-On</span>
            </Link>
          </div>

          {/* AI Styling Advice */}
          <div className="bg-[#111] p-6 rounded-xl border border-white/10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4 flex items-center">
              <i className="fas fa-sparkles text-yellow-500 mr-2"></i> Styling Recommendations
            </h4>
            {isLoadingAdvice ? (
              <div className="flex space-x-2">
                <div className="h-1.5 w-1.5 bg-white/40 rounded-full animate-bounce"></div>
                <div className="h-1.5 w-1.5 bg-white/40 rounded-full animate-bounce delay-75"></div>
                <div className="h-1.5 w-1.5 bg-white/40 rounded-full animate-bounce delay-150"></div>
              </div>
            ) : (
              <div className="text-xs text-gray-400 leading-relaxed whitespace-pre-wrap">
                {stylingAdvice}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-32 pt-16 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-brand">Customer Experience</h2>
            <div className="flex items-center">
              <span className="text-xl font-bold mr-2">{product.rating}</span>
              <div className="flex text-yellow-500 text-xs">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={`fas fa-star ${i >= Math.floor(product.rating) ? 'text-gray-700' : ''}`}></i>
                ))}
              </div>
              <span className="ml-4 text-xs text-gray-500">{product.reviewsCount} Verified Purchases</span>
            </div>
          </div>

          <div className="space-y-10">
            {[1, 2].map(i => (
              <div key={i} className="pb-10 border-b border-white/5 last:border-0">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-bold text-sm mb-1">Satisfied Customer</p>
                    <div className="flex text-yellow-500 text-[10px]">
                      {[...Array(5)].map((_, j) => <i key={j} className="fas fa-star"></i>)}
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-600 uppercase font-bold">Verified Buyer</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Excellent fit and the fabric quality is noticeably premium compared to other high-street brands. The shipping to Morbi was very fast. Definitely my new go-to for essentials.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
