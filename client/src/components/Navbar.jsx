import React, { useState } from 'react';
import { 
  ShoppingBag, ShoppingCart, Search, User, ShieldCheck, LogOut, Package, 
  Menu, X, LogIn, Sparkles, LayoutGrid, SlidersHorizontal, Command 
} from 'lucide-react';

export default function Navbar({
  searchTerm, setSearchTerm,
  cartCount, onOpenCart, onOpenAuth,
  user, onLogout, currentView, setCurrentView
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="glass-nav">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* ── LOGO / APP ICON ── */}
        <button
          onClick={() => setCurrentView('shop')}
          className="flex items-center gap-3 shrink-0 group text-left focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-105 transition-all duration-300 border overflow-hidden"
               style={{
                 background: 'linear-gradient(135deg, #6D8196 0%, #1E2228 100%)',
                 borderColor: 'rgba(255,255,227,0.25)',
                 boxShadow: '0 0 18px rgba(109,129,150,0.4)'
               }}>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <ShoppingBag className="w-5 h-5 relative z-10 transition-transform group-hover:-rotate-12" style={{ color: '#FFFFE3' }} />
            <Sparkles className="w-3 h-3 absolute top-1 right-1 text-amber-300 animate-pulse" />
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
        </button>

        {/* ── SEARCH BAR (desktop) ── */}
        <div className="hidden md:flex flex-1 max-w-md relative group">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5 pointer-events-none">
            <Search className="w-4 h-4 text-slate-400 group-focus-within:text-amber-300 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search luxury products, categories…"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="glass-input pl-10 pr-10 py-2.5 text-sm rounded-xl transition-all duration-300 focus:outline-none"
            style={{
              background: 'rgba(18,20,24,0.75)',
              borderColor: 'rgba(203,203,203,0.2)'
            }}
          />
          {searchTerm ? (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-0.5 text-[10px] font-mono px-1.5 py-0.5 rounded border border-slate-700/60 bg-slate-800/60 text-slate-400 pointer-events-none">
              <Command className="w-2.5 h-2.5" /> K
            </div>
          )}
        </div>

        {/* ── RIGHT ACTIONS (desktop) ── */}
        <div className="hidden md:flex items-center gap-2">
          {/* CATALOG OPTION WITH UNIQUE ICON */}
          <button
            onClick={() => setCurrentView('shop')}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 border"
            style={{
              color: currentView === 'shop' ? '#FFFFE3' : '#CBCBCB',
              background: currentView === 'shop' ? 'rgba(109,129,150,0.30)' : 'rgba(74,74,74,0.15)',
              borderColor: currentView === 'shop' ? 'rgba(255,255,227,0.35)' : 'transparent'
            }}
          >
            <LayoutGrid className={`w-4 h-4 transition-transform duration-300 ${currentView === 'shop' ? 'text-amber-300 scale-110' : 'text-slate-400 group-hover:rotate-90 group-hover:text-amber-300'}`} />
            <span>Catalog</span>
          </button>

          {user?.role === 'admin' && (
            <button
              onClick={() => setCurrentView('admin')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold border transition-all"
              style={{
                background: currentView === 'admin' ? '#6D8196' : 'rgba(109,129,150,0.15)',
                color: '#FFFFE3',
                borderColor: 'rgba(109,129,150,0.5)'
              }}
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Panel
            </button>
          )}

          {user && user.role !== 'admin' && (
            <button
              onClick={() => setCurrentView('profile')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
              style={{ color: currentView === 'profile' ? '#FFFFE3' : '#CBCBCB',
                       background: currentView === 'profile' ? 'rgba(74,74,74,0.40)' : 'transparent' }}
            >
              <Package className="w-4 h-4" />
              My Orders
            </button>
          )}

          {/* CART OPTION WITH UNIQUE ICON & BADGE */}
          <button
            onClick={onOpenCart}
            className="group relative flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all duration-300 hover:scale-105 shadow-md"
            style={{ 
              background: cartCount > 0 ? 'rgba(109,129,150,0.22)' : 'rgba(74,74,74,0.25)', 
              borderColor: cartCount > 0 ? 'rgba(109,129,150,0.5)' : 'rgba(203,203,203,0.20)' 
            }}
            aria-label="Cart"
          >
            <div className="relative">
              <ShoppingCart className="w-4 h-4 transition-transform group-hover:-rotate-12" style={{ color: '#FFFFE3' }} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              )}
            </div>
            <span className="text-xs font-extrabold hidden sm:inline" style={{ color: '#FFFFE3' }}>
              Cart
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-black tracking-tight text-white shadow-inner"
                  style={{ 
                    background: cartCount > 0 ? 'linear-gradient(135deg, #6D8196, #4A4A4A)' : 'rgba(74,74,74,0.60)',
                    border: '1px solid rgba(255,255,227,0.2)'
                  }}>
              {cartCount}
            </span>
          </button>

          {/* Auth / Login */}
          {user ? (
            <div className="flex items-center gap-3 pl-3 border-l" style={{ borderColor: 'rgba(203,203,203,0.18)' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black ring-2 ring-slate-400/40"
                   style={{ background: 'linear-gradient(135deg,#6D8196,#4A4A4A)', color: '#FFFFE3' }}>
                {user.name?.[0]?.toUpperCase()}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold leading-none" style={{ color: '#FFFFE3' }}>{user.name}</p>
                <p className="text-[10px] capitalize mt-0.5" style={{ color: '#6D8196' }}>{user.role}</p>
              </div>
              <button onClick={onLogout} title="Logout"
                      className="p-1.5 rounded-lg transition-colors hover:bg-red-500/15 text-slate-300 hover:text-red-400">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="group relative px-5 py-2.5 rounded-xl text-sm font-extrabold flex items-center gap-2 transition-all duration-300 hover:scale-105 border shadow-xl"
              style={{
                background: 'linear-gradient(135deg, #FFFFE3 0%, #E8E8D5 100%)',
                color: '#121418',
                borderColor: 'rgba(255,255,227,0.5)',
                boxShadow: '0 4px 18px rgba(255,255,227,0.25)'
              }}
            >
              <div className="w-6 h-6 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12"
                   style={{ background: 'rgba(18,20,24,0.12)' }}>
                <LogIn className="w-3.5 h-3.5" style={{ color: '#121418' }} />
              </div>
              <span>Login</span>
            </button>
          )}
        </div>

        {/* ── MOBILE: cart + hamburger ── */}
        <div className="flex md:hidden items-center gap-2">
          <button onClick={onOpenCart} className="relative p-2 rounded-xl flex items-center gap-1.5" style={{ background: 'rgba(74,74,74,0.30)' }}>
            <ShoppingCart className="w-5 h-5" style={{ color: '#FFFFE3' }} />
            {cartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black text-white"
                    style={{ background: '#6D8196' }}>
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setMobileOpen(v => !v)} className="p-2 rounded-xl" style={{ background: 'rgba(74,74,74,0.30)' }}>
            {mobileOpen ? <X className="w-5 h-5" style={{ color: '#FFFFE3' }} /> : <Menu className="w-5 h-5" style={{ color: '#FFFFE3' }} />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {mobileOpen && (
        <div className="md:hidden border-t animate-fade-in px-4 py-4 space-y-3" style={{ borderColor: 'rgba(203,203,203,0.12)', background: 'rgba(18,20,24,0.97)' }}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                   className="glass-input pl-9 text-sm" />
          </div>
          <button onClick={() => { setCurrentView('shop'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2" style={{ color: '#FFFFE3', background: 'rgba(74,74,74,0.30)' }}>
            <LayoutGrid className="w-4 h-4 text-amber-300" /> Catalog
          </button>
          {user?.role === 'admin' && (
            <button onClick={() => { setCurrentView('admin'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold flex items-center gap-2" style={{ color: '#FFFFE3', background: 'rgba(109,129,150,0.25)' }}>
              <ShieldCheck className="w-4 h-4" /> Admin Panel
            </button>
          )}
          {user && user.role !== 'admin' && (
            <button onClick={() => { setCurrentView('profile'); setMobileOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2" style={{ color: '#FFFFE3', background: 'rgba(74,74,74,0.30)' }}>
              <Package className="w-4 h-4" /> My Orders
            </button>
          )}
          {user ? (
            <div className="flex items-center justify-between px-3 py-2 rounded-xl" style={{ background: 'rgba(74,74,74,0.25)' }}>
              <div>
                <p className="text-sm font-bold" style={{ color: '#FFFFE3' }}>{user.name}</p>
                <p className="text-xs capitalize" style={{ color: '#6D8196' }}>{user.role}</p>
              </div>
              <button onClick={() => { onLogout(); setMobileOpen(false); }} className="flex items-center gap-1 text-xs text-red-400 font-bold">
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => { onOpenAuth(); setMobileOpen(false); }}
              className="w-full py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #FFFFE3 0%, #CBCBCB 100%)', color: '#121418' }}
            >
              <LogIn className="w-4 h-4" /> Login / Sign Up
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
