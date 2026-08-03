import React from 'react';
import { ShoppingBag, Heart, ArrowRight, Sparkles } from 'lucide-react';

const CATS = ['Electronics', 'Audio', 'Fashion', 'Accessories', 'Home & Living'];

export default function Footer({ onCategoryClick }) {
  return (
    <footer className="mt-20" style={{ borderTop:'1px solid rgba(203,203,203,0.12)', background:'rgba(18,20,24,0.96)' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-2xl flex items-center justify-center shadow-xl border overflow-hidden shrink-0"
                 style={{
                   background: 'linear-gradient(135deg, #6D8196 0%, #1E2228 100%)',
                   borderColor: 'rgba(255,255,227,0.25)',
                   boxShadow: '0 0 16px rgba(109,129,150,0.3)'
                 }}>
              <ShoppingBag className="w-5 h-5 relative z-10" style={{ color: '#FFFFE3' }} />
              <Sparkles className="w-2.5 h-2.5 absolute top-1 right-1 text-amber-300" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight flex items-center gap-1.5 leading-none" style={{ color: '#FFFFE3' }}>
                Shop<span style={{ color: '#6D8196' }}>EZ</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded-md font-extrabold uppercase tracking-wider"
                      style={{ background: 'rgba(109,129,150,0.25)', color: '#FFFFE3', border: '1px solid rgba(109,129,150,0.4)' }}>
                  Luxe
                </span>
              </div>
              <div className="text-[9px] tracking-widest uppercase font-bold mt-0.5" style={{ color: '#CBCBCB' }}>
                Ink Wash Edition
              </div>
            </div>
          </div>
          <p className="text-xs leading-relaxed" style={{ color:'#CBCBCB' }}>
            Your one-stop destination for effortless online shopping. Premium Ink Wash Glassmorphic design by ShopEZ Inc.
          </p>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest mb-5" style={{ color:'#FFFFE3' }}>Shop Categories</h4>
          <ul className="space-y-3">
            {CATS.map(cat => (
              <li key={cat}>
                <button onClick={() => onCategoryClick(cat)}
                        className="text-xs transition-colors hover:underline" style={{ color:'#CBCBCB' }}
                        onMouseEnter={e => e.target.style.color='#FFFFE3'}
                        onMouseLeave={e => e.target.style.color='#CBCBCB'}>
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Evaluation Info */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest mb-5" style={{ color:'#FFFFE3' }}>Mentor Info</h4>
          <div className="space-y-2 text-xs" style={{ color:'#CBCBCB' }}>
            <p>Admin: <span className="font-mono" style={{ color:'#FFFFE3' }}>admin@gmail.com</span></p>
            <p>Pass: <span className="font-mono" style={{ color:'#FFFFE3' }}>admin123</span></p>
            <p>Stack: <span style={{ color:'#6D8196', fontWeight:'bold' }}>MERN + MVC</span></p>
            <p>Theme: <span style={{ color:'#FFFFE3', fontWeight:'bold' }}>Ink Wash Glassmorphism</span></p>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest mb-5" style={{ color:'#FFFFE3' }}>Stay Updated</h4>
          <p className="text-xs mb-3" style={{ color:'#CBCBCB' }}>Subscribe for product drops & collection releases.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="your@email.com" className="glass-input text-xs py-2.5 flex-1" />
            <button className="btn-slate shrink-0 px-3 py-2.5 text-xs">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto text-xs"
           style={{ borderColor:'rgba(203,203,203,0.08)', color:'#CBCBCB' }}>
        <p>© 2026 ShopEZ Inc. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Crafted with <Heart className="w-3.5 h-3.5" style={{ color:'#f87171', fill:'#f87171' }} /> for Mentor Evaluation
        </p>
      </div>
    </footer>
  );
}
