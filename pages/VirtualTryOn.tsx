
import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { geminiService } from '../services/gemini';

interface VirtualTryOnProps {
  products: Product[];
}

const VirtualTryOn: React.FC<VirtualTryOnProps> = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUserImage(event.target?.result as string);
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const runTryOn = async () => {
    if (!userImage || !selectedProduct) {
      setError("Atelier: Please provide a photo and garment for processing.");
      return;
    }

    setIsLoading(true);
    setError(null);
    
    const result = await geminiService.virtualTryOn(userImage, selectedProduct.name);
    
    if (result) {
      setResultImage(result);
    } else {
      setError("Processing failed. Please ensure the lighting is adequate.");
    }
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto px-6 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <span className="text-accent text-xs font-black tracking-[0.5em] uppercase mb-4 block">Experimental Vision</span>
          <h1 className="text-5xl md:text-7xl font-brand mb-6 italic">Digital Atelier</h1>
          <p className="text-gray-500 max-w-xl mx-auto text-sm tracking-wide">
            Our neural-fabric engine allows you to witness the silhouette of THE KAALA on your own frame before committing to the stitch.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Step 1: User Portrait */}
          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent flex items-center">
              <span className="h-1 w-6 bg-accent mr-3"></span> Phase 01: Subject
            </h3>
            <div 
              className="aspect-[3/4] glass rounded-sm flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-all overflow-hidden relative group border-white/5"
              onClick={() => fileInputRef.current?.click()}
            >
              {userImage ? (
                <>
                  <img src={userImage} className="w-full h-full object-cover" alt="Subject" />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white">Modify Input</p>
                  </div>
                </>
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-6 mx-auto group-hover:border-accent group-hover:text-accent transition-all">
                    <i className="fas fa-camera text-xl"></i>
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Input Portrait</p>
                </div>
              )}
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
          </div>

          {/* Step 2: Selection Catalog */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent flex items-center">
              <span className="h-1 w-6 bg-accent mr-3"></span> Phase 02: Selection
            </h3>
            <div className="glass p-6 rounded-sm h-[500px] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {products.map(p => (
                  <div 
                    key={p.id}
                    className={`cursor-pointer transition-all p-3 rounded-sm ${selectedProduct?.id === p.id ? 'bg-white/10 border-accent' : 'border-transparent hover:bg-white/5'}`}
                    onClick={() => setSelectedProduct(p)}
                  >
                    <div className="aspect-square bg-black overflow-hidden mb-3">
                      <img src={p.images[0]} className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all" alt={p.name} />
                    </div>
                    <p className="text-[9px] uppercase font-black text-gray-400 truncate tracking-tighter">{p.name}</p>
                    <p className="text-[9px] text-accent mt-1">₹{p.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3: Synthesis Result */}
          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent flex items-center">
              <span className="h-1 w-6 bg-accent mr-3"></span> Phase 03: Synthesis
            </h3>
            <div className="aspect-[3/4] glass rounded-sm flex flex-col items-center justify-center relative overflow-hidden">
              {isLoading ? (
                <div className="text-center p-8">
                  <div className="relative h-20 w-20 mx-auto mb-8">
                    <div className="absolute inset-0 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-4 border-2 border-white/10 border-b-transparent rounded-full animate-spin-slow"></div>
                  </div>
                  <p className="text-[10px] text-accent font-black uppercase tracking-[0.2em] animate-pulse">Mapping Fabric Textures...</p>
                  <p className="text-[9px] text-gray-600 mt-4 leading-relaxed uppercase">Neural engine is aligning silhouette to subject pose.</p>
                </div>
              ) : resultImage ? (
                <img src={resultImage} className="w-full h-full object-cover reveal-up" alt="Synthesis" />
              ) : (
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-accent/5 rounded-full flex items-center justify-center mb-8 mx-auto">
                    <i className="fas fa-magic text-accent/20 text-3xl"></i>
                  </div>
                  <p className="text-xs text-gray-600 font-bold uppercase tracking-widest">Awaiting Synthesis</p>
                </div>
              )}
            </div>
            
            <button 
              className={`group relative w-full py-5 font-black uppercase tracking-[0.3em] text-[10px] transition-all overflow-hidden ${
                userImage && selectedProduct && !isLoading 
                ? 'bg-white text-black' 
                : 'bg-gray-900 text-gray-700 cursor-not-allowed'
              }`}
              disabled={!userImage || !selectedProduct || isLoading}
              onClick={runTryOn}
            >
              <span className="relative z-10">{isLoading ? 'Processing Neural Data...' : 'Invoke Vision AI'}</span>
              <div className="absolute inset-0 bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            </button>
            {error && <p className="text-red-500 text-[9px] font-bold uppercase tracking-widest text-center mt-4">{error}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTryOn;
