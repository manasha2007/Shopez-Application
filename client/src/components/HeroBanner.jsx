import React from 'react';
import { ArrowRight, Sparkles, Shield, Truck, RefreshCw, TrendingUp, Star } from 'lucide-react';

const FEATURED_IMGS = [
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=85',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=85',
  'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=85',
];

export default function HeroBanner({ onShopNow, onViewLookbook }) {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: '88vh', background: 'linear-gradient(135deg, #0D0F12 0%, #1A1D23 50%, #0F1215 100%)' }}>

      {/* Background texture grid */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(rgba(255,255,227,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,227,0.5) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />

      {/* Ambient glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
           style={{ background: 'radial-gradient(circle, #6D8196, transparent)' }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-8 pointer-events-none"
           style={{ background: 'radial-gradient(circle, #FFFFE3, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full py-20 lg:py-0" style={{ minHeight: '88vh' }}>

          {/* ── LEFT: COPY ── */}
          <div className="flex flex-col justify-center space-y-8 animate-fade-in">

            {/* Badge */}
            <div className="flex items-center gap-2 self-start">
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3.5 h-3.5" style={{ color: '#FFD700', fill: '#FFD700' }} />
                ))}
              </div>
              <span className="text-xs font-bold" style={{ color: '#CBCBCB' }}>4.9 · Trusted by 12,000+ customers</span>
            </div>

            {/* Headline */}
            <div>
              <p className="text-xs font-black tracking-[0.35em] uppercase mb-4" style={{ color: '#6D8196' }}>
                ✦ Ink-Wash Gallery — Season 2026
              </p>
              <h1 className="font-black leading-[1.05] tracking-tighter" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', color: '#FFFFE3' }}>
                Where Style<br />
                <span style={{
                  background: 'linear-gradient(95deg, #FFFFE3 0%, #CBCBCB 40%, #6D8196 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                }}>
                  Meets Effortless.
                </span>
              </h1>
            </div>

            <p className="text-lg leading-relaxed max-w-lg" style={{ color: 'rgba(203,203,203,0.80)' }}>
              Discover curated luxury essentials — from premium audio to minimalist fashion — all in one gallery-grade online destination.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <button onClick={onShopNow} className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-black transition-all duration-300"
                      style={{ background: '#FFFFE3', color: '#121418', boxShadow: '0 8px 32px rgba(255,255,227,0.25)' }}
                      onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 16px 48px rgba(255,255,227,0.35)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 8px 32px rgba(255,255,227,0.25)'; }}>
                Explore Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>
              <button 
                onClick={onViewLookbook}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-bold border transition-all duration-300 cursor-pointer shadow-lg hover:scale-105"
                style={{ color: '#FFFFE3', borderColor: 'rgba(255,255,227,0.3)', background: 'rgba(109,129,150,0.15)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(255,255,227,0.6)'; e.currentTarget.style.background='rgba(109,129,150,0.30)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,227,0.3)'; e.currentTarget.style.background='rgba(109,129,150,0.15)'; }}>
                View Lookbook
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex gap-8 pt-6 border-t" style={{ borderColor: 'rgba(203,203,203,0.10)' }}>
              {[
                { val: '1,200+', label: 'Products' },
                { val: '$50+', label: 'Free Shipping' },
                { val: '30-Day', label: 'Easy Returns' },
              ].map(({ val, label }) => (
                <div key={label}>
                  <p className="text-2xl font-black" style={{ color: '#FFFFE3' }}>{val}</p>
                  <p className="text-xs mt-0.5 font-semibold" style={{ color: '#6D8196' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: VISUAL SHOWCASE ── */}
          <div className="hidden lg:flex items-center justify-center relative" style={{ height: '600px' }}>

            {/* Center main product card */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-80 rounded-3xl overflow-hidden shadow-2xl border z-20"
                 style={{ borderColor: 'rgba(255,255,227,0.18)', boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,227,0.10)' }}>
              <img src={FEATURED_IMGS[0]} alt="featured" className="w-full h-full object-cover" onError={e => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'; }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(18,20,24,0.75) 0%, transparent 55%)' }} />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs font-bold text-white/80">Smart Watch Elite</p>
                <p className="text-xl font-black" style={{ color: '#FFFFE3' }}>$219.99</p>
              </div>
            </div>

            {/* Top-left floating card */}
            <div className="absolute top-8 left-4 w-44 h-60 rounded-2xl overflow-hidden shadow-xl border z-10"
                 style={{ borderColor: 'rgba(255,255,227,0.12)', transform: 'rotate(-6deg)', boxShadow: '0 24px 48px rgba(0,0,0,0.60)' }}>
              <img src={FEATURED_IMGS[1]} alt="headphones" className="w-full h-full object-cover opacity-90" onError={e => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'; }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(18,20,24,0.70) 0%, transparent 60%)' }} />
              <div className="absolute bottom-3 left-3">
                <p className="text-[10px] font-bold text-white/70">Headphones Pro</p>
                <p className="text-sm font-black" style={{ color: '#FFFFE3' }}>$129.99</p>
              </div>
            </div>

            {/* Bottom-right floating card */}
            <div className="absolute bottom-8 right-0 w-44 h-60 rounded-2xl overflow-hidden shadow-xl border z-10"
                 style={{ borderColor: 'rgba(255,255,227,0.12)', transform: 'rotate(5deg)', boxShadow: '0 24px 48px rgba(0,0,0,0.60)' }}>
              <img src={FEATURED_IMGS[2]} alt="keyboard" className="w-full h-full object-cover opacity-90" onError={e => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80'; }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(18,20,24,0.70) 0%, transparent 60%)' }} />
              <div className="absolute bottom-3 left-3">
                <p className="text-[10px] font-bold text-white/70">Mechanical KB Pro</p>
                <p className="text-sm font-black" style={{ color: '#FFFFE3' }}>$149.99</p>
              </div>
            </div>

            {/* Floating badge top-right */}
            <div className="absolute top-16 right-0 px-4 py-3 rounded-2xl border z-30"
                 style={{ background: 'rgba(109,129,150,0.22)', backdropFilter: 'blur(16px)', borderColor: 'rgba(109,129,150,0.40)' }}>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" style={{ color: '#6D8196' }} />
                <div>
                  <p className="text-[10px] font-semibold" style={{ color: '#CBCBCB' }}>Best Seller</p>
                  <p className="text-xs font-black" style={{ color: '#FFFFE3' }}>+840 sold</p>
                </div>
              </div>
            </div>

            {/* Floating badge bottom-left */}
            <div className="absolute bottom-20 left-0 px-4 py-3 rounded-2xl border z-30"
                 style={{ background: 'rgba(30,34,40,0.85)', backdropFilter: 'blur(16px)', borderColor: 'rgba(255,255,227,0.18)' }}>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" style={{ color: '#34d399' }} />
                <div>
                  <p className="text-[10px] font-semibold" style={{ color: '#CBCBCB' }}>Protected</p>
                  <p className="text-xs font-black" style={{ color: '#FFFFE3' }}>100% Secure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
           style={{ background: 'linear-gradient(to bottom, transparent, #0D0F12)' }} />
    </section>
  );
}
