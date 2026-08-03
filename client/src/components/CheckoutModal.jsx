import React, { useState } from 'react';
import { X, CreditCard, Wallet, Banknote, ShieldCheck, ArrowRight, CheckCircle2, Truck } from 'lucide-react';

const PAYMENT_METHODS = [
  { id: 'Credit Card',      label: 'Credit / Debit Card', Icon: CreditCard },
  { id: 'UPI / Wallet',     label: 'UPI / Digital Wallet', Icon: Wallet },
  { id: 'Cash On Delivery', label: 'Cash On Delivery (COD)', Icon: Banknote },
];

export default function CheckoutModal({ isOpen, onClose, cartItems, user, onPlaceOrder }) {
  const [form, setForm] = useState({
    fullName: user?.name || '', street: '', city: '', zipCode: '', phone: '',
    paymentMethod: 'Credit Card'
  });
  const [done, setDone] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const total    = subtotal + shipping;

  const handleSubmit = e => {
    e.preventDefault();
    const oid = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(oid);
    onPlaceOrder({
      _id: oid,
      orderItems: cartItems.map(i => ({ title: i.product.title, quantity: i.quantity, price: i.product.price, image: i.product.image, product: i.product._id })),
      shippingAddress: { fullName: form.fullName, street: form.street, city: form.city, zipCode: form.zipCode, phone: form.phone },
      paymentMethod: form.paymentMethod,
      totalPrice: total,
      status: 'Pending',
      createdAt: new Date().toISOString()
    });
    setDone(true);
  };

  const handleClose = () => { setDone(false); setOrderId(''); onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
         style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
         onClick={e => e.target === e.currentTarget && handleClose()}>
      <div className="glass-modal w-full max-w-3xl overflow-y-auto" style={{ maxHeight: '90vh' }}>

        {done ? (
          /* ── SUCCESS SCREEN ── */
          <div className="flex flex-col items-center justify-center gap-6 py-16 px-8 text-center animate-fade-in">
            <div className="w-24 h-24 rounded-full flex items-center justify-center"
                 style={{ background: 'rgba(52,211,153,0.15)', border: '2px solid rgba(52,211,153,0.40)' }}>
              <CheckCircle2 className="w-14 h-14" style={{ color: '#34d399' }} />
            </div>
            <div>
              <h2 className="text-3xl font-black" style={{ color: '#FFFFE3' }}>Order Placed! 🎉</h2>
              <p className="text-sm mt-2 mb-4" style={{ color: '#CBCBCB' }}>Thank you for shopping with ShopEZ. Your order ID:</p>
              <div className="inline-block px-5 py-2.5 rounded-xl font-mono font-bold text-lg"
                   style={{ background: 'rgba(74,74,74,0.50)', border: '1px solid rgba(203,203,203,0.25)', color: '#FFFFE3' }}>
                {orderId}
              </div>
            </div>
            <p className="text-xs max-w-sm" style={{ color: '#CBCBCB' }}>
              Track your real-time delivery status under <strong style={{ color: '#FFFFE3' }}>My Orders</strong> in your profile.
            </p>
            <button onClick={handleClose} className="btn-ivory px-10 py-3.5 text-base font-bold">Continue Shopping</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b"
                 style={{ borderColor: 'rgba(203,203,203,0.12)' }}>
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5" style={{ color: '#6D8196' }} />
                <div>
                  <h2 className="text-xl font-black" style={{ color: '#FFFFE3' }}>Checkout</h2>
                  <p className="text-xs" style={{ color: '#CBCBCB' }}>Shipping & Payment details</p>
                </div>
              </div>
              <button type="button" onClick={handleClose} className="p-2 rounded-xl hover:bg-white/10 transition-colors" style={{ color: '#CBCBCB' }}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x"
                 style={{ borderColor: 'rgba(203,203,203,0.10)', '--tw-divide-opacity': 1 }}>

              {/* LEFT: Shipping */}
              <div className="p-6 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest pb-2 border-b"
                    style={{ color: '#FFFFE3', borderColor: 'rgba(203,203,203,0.12)' }}>
                  1. Shipping Information
                </h3>
                {[
                  { key: 'fullName', label: 'Full Name', placeholder: 'John Doe', type: 'text' },
                  { key: 'street',   label: 'Street Address', placeholder: '742 Evergreen Terrace', type: 'text' },
                  { key: 'city',     label: 'City', placeholder: 'New York', type: 'text' },
                  { key: 'zipCode',  label: 'ZIP Code', placeholder: '10001', type: 'text' },
                  { key: 'phone',    label: 'Phone Number', placeholder: '+1 555 000 0000', type: 'tel' },
                ].map(({ key, label, placeholder, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold mb-1" style={{ color: '#CBCBCB' }}>{label}</label>
                    <input type={type} required value={form[key]}
                           onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                           placeholder={placeholder} className="glass-input text-sm" />
                  </div>
                ))}
              </div>

              {/* RIGHT: Payment + Summary */}
              <div className="p-6 space-y-5">
                <h3 className="text-xs font-bold uppercase tracking-widest pb-2 border-b"
                    style={{ color: '#FFFFE3', borderColor: 'rgba(203,203,203,0.12)' }}>
                  2. Payment Method
                </h3>
                <div className="space-y-2">
                  {PAYMENT_METHODS.map(({ id, label, Icon }) => (
                    <label key={id}
                           className="flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all"
                           style={{
                             background:   form.paymentMethod === id ? 'rgba(109,129,150,0.22)' : 'rgba(18,20,24,0.70)',
                             borderColor:  form.paymentMethod === id ? '#6D8196'                : 'rgba(203,203,203,0.18)',
                             color:        '#FFFFE3'
                           }}>
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" style={{ color: '#6D8196' }} />
                        <span className="text-sm font-semibold">{label}</span>
                      </div>
                      <input type="radio" name="pm" checked={form.paymentMethod === id}
                             onChange={() => setForm(f => ({ ...f, paymentMethod: id }))}
                             style={{ accentColor: '#6D8196' }} />
                    </label>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl p-4 space-y-2 text-sm border"
                     style={{ background: 'rgba(18,20,24,0.80)', borderColor: 'rgba(203,203,203,0.12)' }}>
                  {cartItems.map(i => (
                    <div key={i.product._id} className="flex justify-between text-xs" style={{ color: '#CBCBCB' }}>
                      <span className="truncate pr-2 max-w-[180px]">{i.product.title} ×{i.quantity}</span>
                      <span className="shrink-0 font-bold" style={{ color: '#FFFFE3' }}>${(i.product.price * i.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-xs pt-2 border-t" style={{ borderColor: 'rgba(203,203,203,0.12)', color: '#CBCBCB' }}>
                    <span>Shipping</span>
                    <span style={{ color: shipping === 0 ? '#34d399' : '#FFFFE3' }}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-base font-black pt-2 border-t" style={{ borderColor: 'rgba(203,203,203,0.12)', color: '#FFFFE3' }}>
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button type="submit" className="btn-ivory w-full py-4 text-base font-bold">
                  <ShieldCheck className="w-5 h-5" style={{ color: '#16a34a' }} />
                  Confirm & Place Order · ${total.toFixed(2)}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
