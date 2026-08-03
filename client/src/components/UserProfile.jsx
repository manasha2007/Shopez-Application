import React, { useState } from 'react';
import { User, Package, CheckCircle2, Clock, Truck, XCircle } from 'lucide-react';

const STATUS_ICON = { Delivered:<CheckCircle2 />, Shipped:<Truck />, Cancelled:<XCircle />, Pending:<Clock /> };
const STATUS_STYLE = {
  Delivered:  { bg:'rgba(52,211,153,0.15)', border:'rgba(52,211,153,0.35)', color:'#6ee7b7' },
  Shipped:    { bg:'rgba(59,130,246,0.15)',  border:'rgba(59,130,246,0.35)',  color:'#93c5fd' },
  Processing: { bg:'rgba(99,102,241,0.15)',  border:'rgba(99,102,241,0.35)',  color:'#a5b4fc' },
  Pending:    { bg:'rgba(251,191,36,0.15)',  border:'rgba(251,191,36,0.35)',  color:'#fcd34d' },
  Cancelled:  { bg:'rgba(239,68,68,0.13)',   border:'rgba(239,68,68,0.30)',   color:'#fca5a5' },
};

export default function UserProfile({ user, orders, onUpdateProfile }) {
  const [name,    setName]    = useState(user?.name    || '');
  const [phone,   setPhone]   = useState(user?.phone   || '');
  const [street,  setStreet]  = useState(user?.address?.street  || '');
  const [city,    setCity]    = useState(user?.address?.city    || '');
  const [zipCode, setZipCode] = useState(user?.address?.zipCode || '');
  const [saved,   setSaved]   = useState(false);

  const handleSave = e => {
    e.preventDefault();
    onUpdateProfile({ name, phone, address: { street, city, zipCode } });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-8 animate-fade-in">

      {/* Header */}
      <div className="glass-panel px-8 py-7 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black shadow-xl shrink-0"
             style={{ background:'linear-gradient(135deg,#6D8196,#4A4A4A)', color:'#FFFFE3' }}>
          {(user?.name||'U')[0].toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-black" style={{ color:'#FFFFE3' }}>{user?.name || 'My Account'}</h1>
          <p className="text-xs font-mono mt-0.5" style={{ color:'#CBCBCB' }}>{user?.email}</p>
          <span className="inline-block mt-2 badge-ivory">ShopEZ VIP Customer</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Profile Form */}
        <div className="glass-panel p-6 space-y-5">
          <div className="flex items-center gap-2 border-b pb-4" style={{ borderColor:'rgba(203,203,203,0.12)' }}>
            <User className="w-5 h-5" style={{ color:'#6D8196' }} />
            <h3 className="text-base font-bold" style={{ color:'#FFFFE3' }}>Account Details</h3>
          </div>
          {saved && (
            <div className="p-3 rounded-xl text-xs text-center"
                 style={{ background:'rgba(52,211,153,0.15)', border:'1px solid rgba(52,211,153,0.30)', color:'#6ee7b7' }}>
              ✓ Profile saved successfully!
            </div>
          )}
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            {[
              { label:'Full Name',   val:name,    set:setName,    ph:'John Doe' },
              { label:'Phone',       val:phone,   set:setPhone,   ph:'+1 555 000 0000' },
              { label:'Street',      val:street,  set:setStreet,  ph:'123 Main St' },
              { label:'City',        val:city,    set:setCity,    ph:'New York' },
              { label:'ZIP Code',    val:zipCode, set:setZipCode, ph:'10001' },
            ].map(({ label, val, set, ph }) => (
              <div key={label}>
                <label className="block font-semibold mb-1" style={{ color:'#CBCBCB' }}>{label}</label>
                <input type="text" value={val} onChange={e => set(e.target.value)} placeholder={ph}
                       className="glass-input" />
              </div>
            ))}
            <button type="submit" className="btn-ivory w-full py-3 font-bold mt-2">
              Save Account Details
            </button>
          </form>
        </div>

        {/* Orders */}
        <div className="lg:col-span-2 glass-panel p-6 space-y-5">
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor:'rgba(203,203,203,0.12)' }}>
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5" style={{ color:'#6D8196' }} />
              <h3 className="text-base font-bold" style={{ color:'#FFFFE3' }}>Order History</h3>
            </div>
            <span className="badge-slate">{orders.length} orders</span>
          </div>

          <div className="space-y-4 overflow-y-auto pr-1" style={{ maxHeight:'520px' }}>
            {orders.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <Package className="w-12 h-12 mx-auto" style={{ color:'#4A4A4A' }} />
                <p className="text-base font-bold" style={{ color:'#FFFFE3' }}>No orders yet</p>
                <p className="text-xs" style={{ color:'#CBCBCB' }}>Your completed orders will track here.</p>
              </div>
            ) : orders.map(order => {
              const s = STATUS_STYLE[order.status] || STATUS_STYLE.Pending;
              return (
                <div key={order._id||order.id} className="p-5 rounded-2xl border space-y-3"
                     style={{ background:'rgba(18,20,24,0.80)', borderColor:'rgba(203,203,203,0.12)' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono font-bold text-sm" style={{ color:'#FFFFE3' }}>{order._id||order.id}</p>
                      <p className="text-[10px] mt-0.5" style={{ color:'#CBCBCB' }}>
                        {new Date(order.createdAt||Date.now()).toLocaleDateString('en-US',{ dateStyle:'medium' })}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase border"
                          style={{ background:s.bg, borderColor:s.border, color:s.color }}>
                      {order.status||'Pending'}
                    </span>
                  </div>

                  {/* Items */}
                  <div className="space-y-1.5 pt-2 border-t" style={{ borderColor:'rgba(203,203,203,0.10)' }}>
                    {order.orderItems?.map((item,i) => (
                      <div key={i} className="flex justify-between text-xs">
                        <span className="truncate pr-2" style={{ color:'#CBCBCB' }}>{item.title} ×{item.quantity}</span>
                        <span className="font-bold shrink-0" style={{ color:'#FFFFE3' }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t" style={{ borderColor:'rgba(203,203,203,0.10)' }}>
                    <span className="text-xs" style={{ color:'#CBCBCB' }}>
                      via <strong style={{ color:'#FFFFE3' }}>{order.paymentMethod}</strong>
                    </span>
                    <span className="text-lg font-black" style={{ color:'#FFFFE3' }}>
                      ${(order.totalPrice||0).toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
