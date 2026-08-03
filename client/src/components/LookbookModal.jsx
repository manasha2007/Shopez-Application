import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, Eye, ShoppingBag, Compass, Layers, CheckCircle2, Bookmark } from 'lucide-react';

const LOOKBOOK_COLLECTIONS = [
  {
    id: 'look_01',
    title: 'Ink Wash Studio Essentials',
    subtitle: 'Season 2026 Flagship Edit',
    category: 'Audio',
    tag: 'Featured Edit',
    heroImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=85',
    description: 'Precision-tuned sound meet minimalist architectural aesthetics. Crafted for creative professionals and audiophiles.',
    items: [
      { id: 'prod_001', name: 'AuraSound Pro X1', price: '$249.99', desc: '360° Spatial Audio Speaker' },
      { id: 'prod_009', name: 'Studio Reference Headphones', price: '$179.99', desc: '50mm Neodymium Drivers' },
      { id: 'prod_010', name: 'True Wireless ANC Earbuds', price: '$99.99', desc: '36h ANC Playtime' }
    ]
  },
  {
    id: 'look_02',
    title: 'Minimalist Workspace Architecture',
    subtitle: 'Ergonomic & Minimalist Series',
    category: 'Electronics',
    tag: 'Design Award 2026',
    heroImage: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1000&q=85',
    description: 'Elevate your daily workstation with quiet tactile keyboards, precision wireless mice, and cable-free power hubs.',
    items: [
      { id: 'prod_004', name: 'Ergonomic Split Wireless KB', price: '$149.99', desc: 'Cherry MX Silent Switches' },
      { id: 'prod_005', name: 'Precision Ergonomic Mouse', price: '$79.99', desc: '4000 DPI Darkfield Sensor' }
    ]
  },
  {
    id: 'look_03',
    title: 'Modern Executive Living',
    subtitle: 'Urban Luxury Accessories',
    category: 'Fashion',
    tag: 'Trending Now',
    heroImage: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=1000&q=85',
    description: 'Timepieces and smart wearables crafted with Grade-5 Titanium and sapphire crystal displays for timeless elegance.',
    items: [
      { id: 'prod_002', name: 'Smart Watch Elite', price: '$219.99', desc: 'Titanium Case & AMOLED Display' },
      { id: 'prod_003', name: 'Minimalist Leather Tote', price: '$129.99', desc: 'Italian Full-Grain Leather' }
    ]
  }
];

export default function LookbookModal({ isOpen, onClose, onSelectCategory, onViewProduct }) {
  const [activeLook, setActiveLook] = useState(LOOKBOOK_COLLECTIONS[0]);
  const [savedLooks, setSavedLooks]   = useState([]);

  if (!isOpen) return null;

  const toggleSave = (id) => {
    setSavedLooks(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 animate-fade-in"
         style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(20px)' }}
         onClick={e => e.target === e.currentTarget && onClose()}>
      
      <div className="glass-modal w-full max-w-5xl max-h-[90vh] flex flex-col relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl"
           style={{ background: 'rgba(18,20,24,0.96)' }}>
        
        {/* Header Bar */}
        <div className="px-6 py-5 border-b flex items-center justify-between shrink-0"
             style={{ borderColor: 'rgba(203,203,203,0.12)', background: 'rgba(30,34,40,0.60)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
                 style={{ background: 'linear-gradient(135deg, #6D8196, #1E2228)', borderColor: 'rgba(255,255,227,0.3)' }}>
              <Compass className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-[#FFFFE3]">Ink Wash Lookbook 2026</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-amber-400/10 text-amber-300 border border-amber-400/30">
                  Curated Gallery
                </span>
              </div>
              <p className="text-xs text-[#CBCBCB]">Explore high-end aesthetic collection edits & featured pairings</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Collection Tabs / Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-black uppercase tracking-widest text-[#6D8196] mb-3">Seasonal Edits</p>
            {LOOKBOOK_COLLECTIONS.map(look => {
              const isSelected = activeLook.id === look.id;
              const isSaved    = savedLooks.includes(look.id);
              return (
                <button
                  key={look.id}
                  onClick={() => setActiveLook(look)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border relative group overflow-hidden ${
                    isSelected 
                      ? 'bg-gradient-to-r from-[#6D8196]/30 to-[#1E2228] border-white/30 shadow-xl' 
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {look.tag}
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleSave(look.id); }} 
                      className="text-slate-400 hover:text-amber-300 transition-colors"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-300 text-amber-300' : ''}`} />
                    </button>
                  </div>
                  <h3 className="text-sm font-black mt-2 text-[#FFFFE3] group-hover:text-amber-200 transition-colors">
                    {look.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{look.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Active Lookbook Showcase */}
          <div className="lg:col-span-8 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl group" style={{ height: '320px' }}>
              <img 
                src={activeLook.heroImage} 
                alt={activeLook.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121418] via-[#121418]/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="badge-slate text-[10px]">{activeLook.category} Collection</span>
                <h3 className="text-2xl font-black text-[#FFFFE3]">{activeLook.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-xl">{activeLook.description}</p>
              </div>
            </div>

            {/* Lookbook Tagged Items */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-extrabold text-[#FFFFE3] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Featured Collection Products
                </h4>
                <button
                  onClick={() => { onSelectCategory(activeLook.category); onClose(); }}
                  className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1 hover:underline"
                >
                  View full {activeLook.category} category <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeLook.items.map(item => (
                  <div key={item.id} 
                       className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all group flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-black text-[#FFFFE3] group-hover:text-amber-200 transition-colors">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/10">
                      <span className="text-xs font-extrabold text-amber-300">{item.price}</span>
                      <button 
                        onClick={() => { onSelectCategory(activeLook.category); onClose(); }}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-700/60 hover:bg-slate-600 text-white font-bold flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" /> Shop
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex items-center justify-between shrink-0"
             style={{ borderColor: 'rgba(203,203,203,0.12)', background: 'rgba(18,20,24,0.90)' }}>
          <p className="text-xs text-slate-400">
            Selected Edit: <strong className="text-white">{activeLook.title}</strong>
          </p>
          <button 
            onClick={() => { onSelectCategory(activeLook.category); onClose(); }} 
            className="btn-ivory text-xs py-2.5 px-6 font-bold"
          >
            Explore Category in Store <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
