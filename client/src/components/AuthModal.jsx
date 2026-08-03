import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Lock, User, ArrowRight, Zap, CheckCircle2, Eye, EyeOff, ShoppingBag, Sparkles, LogIn } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLogin, onRegister }) {
  const [tab, setTab]             = useState('login');
  const [name, setName]           = useState('');
  const [email, setEmail]         = useState('');
  const [pw, setPw]               = useState('');
  const [showPw, setShowPw]       = useState(false);
  const [remember, setRemember]   = useState(true);
  const [err, setErr]             = useState('');
  const [forgotMsg, setForgotMsg] = useState(false);

  if (!isOpen) return null;

  const fillAdmin = () => { setEmail('admin@gmail.com'); setPw('admin123'); setTab('login'); setErr(''); setForgotMsg(false); };
  const fillUser  = () => { setEmail('alex.shop@gmail.com'); setPw('user123'); setTab('login'); setErr(''); setForgotMsg(false); };

  const handleSubmit = e => {
    e.preventDefault(); setErr(''); setForgotMsg(false);
    if (tab === 'login') {
      if (email && pw) {
        onLogin({
          _id: email === 'admin@gmail.com' ? 'admin_1' : 'user_' + Date.now(),
          name: email === 'admin@gmail.com' ? 'ShopEZ Admin' : (name || email.split('@')[0]),
          email, role: email.toLowerCase() === 'admin@gmail.com' ? 'admin' : 'user',
          token: 'mock_token'
        });
        onClose();
      } else setErr('Please enter your email and password.');
    } else {
      if (name && email && pw) {
        onRegister({
          _id: 'user_' + Date.now(), name, email,
          role: email.toLowerCase() === 'admin@gmail.com' ? 'admin' : 'user',
          token: 'mock_token'
        });
        onClose();
      } else setErr('Please fill in all required fields.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
         style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)' }}
         onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="glass-modal w-full max-w-md p-8 relative overflow-hidden"
           style={{ border: '1px solid rgba(255,255,227,0.22)', boxShadow: '0 32px 72px rgba(0,0,0,0.85)' }}>

        {/* Ambient Top Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full pointer-events-none"
             style={{ background: 'radial-gradient(circle, rgba(109,129,150,0.35) 0%, transparent 70%)' }}></div>

        {/* Close button */}
        <button onClick={onClose} className="absolute top-5 right-5 p-2 rounded-xl hover:bg-white/10 transition-colors" style={{ color: '#CBCBCB' }}>
          <X className="w-5 h-5" />
        </button>

        {/* Brand & App Icon Header */}
        <div className="text-center mb-6 relative">
          <div className="relative w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-2xl border"
               style={{
                 background: 'linear-gradient(135deg, #6D8196 0%, #1E2228 100%)',
                 borderColor: 'rgba(255,255,227,0.3)',
                 boxShadow: '0 0 24px rgba(109,129,150,0.5)'
               }}>
            <ShoppingBag className="w-7 h-7" style={{ color: '#FFFFE3' }} />
            <Sparkles className="w-3.5 h-3.5 absolute top-1.5 right-1.5 text-amber-300 animate-pulse" />
          </div>
          <h2 className="text-2xl font-black tracking-tight" style={{ color: '#FFFFE3' }}>
            Welcome to <span style={{ color: '#6D8196' }}>ShopEZ</span>
          </h2>
          <p className="text-xs mt-1" style={{ color: '#CBCBCB' }}>
            {tab === 'login' ? 'Sign in to access your orders & VIP perks' : 'Create an account to join ShopEZ Luxe'}
          </p>
        </div>

        {/* Quick Demo Fill Buttons */}
        <div className="mb-5 p-3.5 rounded-2xl border" style={{ background: 'rgba(109,129,150,0.12)', borderColor: 'rgba(109,129,150,0.35)' }}>
          <p className="text-[11px] font-bold text-center mb-2 flex items-center justify-center gap-1.5" style={{ color: '#FFFFE3' }}>
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            Quick Demo Credentials
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={fillAdmin} className="btn-ivory text-[11px] py-2 font-extrabold flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-700" /> Admin
            </button>
            <button type="button" onClick={fillUser} className="btn-glass text-[11px] py-2 font-extrabold flex items-center justify-center gap-1">
              <User className="w-3.5 h-3.5 text-slate-300" /> Customer
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex rounded-xl overflow-hidden mb-5 border p-1" style={{ borderColor: 'rgba(203,203,203,0.18)', background: 'rgba(18,20,24,0.6)' }}>
          {['login', 'register'].map(t => (
            <button key={t} type="button" onClick={() => { setTab(t); setErr(''); setForgotMsg(false); }}
                    className="flex-1 py-2.5 text-xs font-extrabold rounded-lg transition-all"
                    style={{
                      background: tab === t ? 'rgba(109,129,150,0.35)' : 'transparent',
                      color:      tab === t ? '#FFFFE3' : '#CBCBCB',
                      boxShadow:  tab === t ? '0 4px 12px rgba(0,0,0,0.3)' : 'none'
                    }}>
              {t === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        {err && (
          <div className="mb-4 p-3 rounded-xl text-xs text-center animate-fade-in" style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.35)', color: '#fca5a5' }}>
            {err}
          </div>
        )}

        {forgotMsg && (
          <div className="mb-4 p-3 rounded-xl text-xs text-center animate-fade-in" style={{ background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.35)', color: '#6ee7b7' }}>
            ✓ Demo account password reset simulation sent!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'register' && (
            <div>
              <label className="block text-xs font-semibold mb-1" style={{ color: '#CBCBCB' }}>Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#6D8196' }} />
                <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Alex Morgan"
                       className="glass-input pl-10 text-sm" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1" style={{ color: '#CBCBCB' }}>Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#6D8196' }} />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"
                     className="glass-input pl-10 text-sm" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold" style={{ color: '#CBCBCB' }}>Password</label>
              {tab === 'login' && (
                <button type="button" onClick={() => setForgotMsg(true)} className="text-[11px] font-semibold text-slate-400 hover:text-slate-200 transition-colors">
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#6D8196' }} />
              <input type={showPw ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} required placeholder="••••••••"
                     className="glass-input pl-10 pr-10 text-sm" />
              <button type="button" onClick={() => setShowPw(v => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {tab === 'login' && (
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none" style={{ color: '#CBCBCB' }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                       className="rounded accent-slate-500 bg-slate-800 border-slate-600 cursor-pointer" />
                <span>Remember me</span>
              </label>
            </div>
          )}

          <button type="submit" className="btn-ivory w-full py-3.5 text-base font-bold mt-2 shadow-xl hover:scale-[1.02]">
            {tab === 'login' ? 'Sign In to ShopEZ' : 'Create Account'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
