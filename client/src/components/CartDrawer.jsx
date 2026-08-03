import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Plus, Minus } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onProceedToCheckout }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 50 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50 flex" style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(8px)' }}
         onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ml-auto w-full max-w-md flex flex-col h-full animate-fade-in"
           style={{ background: 'rgba(18,20,24,0.97)', borderLeft: '1px solid rgba(203,203,203,0.15)' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b shrink-0"
             style={{ borderColor: 'rgba(203,203,203,0.12)' }}>
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" style={{ color: '#6D8196' }} />
            <h2 className="text-lg font-black" style={{ color: '#FFFFE3' }}>Shopping Cart</h2>
            <span className="badge-slate">{cartItems.length}</span>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl transition-colors hover:bg-white/10" style={{ color: '#CBCBCB' }}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                   style={{ background: 'rgba(74,74,74,0.30)', border: '1px solid rgba(203,203,203,0.15)' }}>
                <ShoppingBag className="w-8 h-8" style={{ color: '#CBCBCB' }} />
              </div>
              <div>
                <p className="text-base font-bold" style={{ color: '#FFFFE3' }}>Your cart is empty</p>
                <p className="text-xs mt-1" style={{ color: '#CBCBCB' }}>Browse the catalog and add some items!</p>
              </div>
              <button onClick={onClose} className="btn-ivory text-sm py-2.5 px-6">Continue Shopping</button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.product._id || item.product.id}
                   className="flex gap-3 p-3.5 rounded-2xl border"
                   style={{ background: 'rgba(30,34,40,0.80)', borderColor: 'rgba(203,203,203,0.12)' }}>
                <img src={item.product.image || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23121418"/><text x="50%" y="100" font-family="sans-serif" font-size="12" fill="%23FFFFE3" text-anchor="middle">ShopEZ</text></svg>'} alt={item.product.title}
                     className="w-16 h-16 rounded-xl object-cover shrink-0" style={{ background: '#121418' }}
                     onError={(e) => {
                       e.target.onerror = null;
                       e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23121418"/><text x="50%" y="100" font-family="sans-serif" font-size="12" fill="%23FFFFE3" text-anchor="middle">ShopEZ</text></svg>';
                     }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate" style={{ color: '#FFFFE3' }}>{item.product.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#CBCBCB' }}>${item.product.price.toFixed(2)} each</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center rounded-lg overflow-hidden border"
                         style={{ background: 'rgba(18,20,24,0.90)', borderColor: 'rgba(203,203,203,0.18)' }}>
                      <button
                        onClick={() => onUpdateQuantity(item.product._id || item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1.5 text-sm hover:bg-white/10 transition-colors"
                        style={{ color: '#CBCBCB' }}>
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-black border-x"
                            style={{ color: '#FFFFE3', borderColor: 'rgba(203,203,203,0.18)' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product._id || item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 text-sm hover:bg-white/10 transition-colors"
                        style={{ color: '#CBCBCB' }}>
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.product._id || item.product.id)}
                      className="p-1.5 rounded-lg text-xs hover:bg-red-500/15 transition-colors"
                      style={{ color: '#f87171' }}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black" style={{ color: '#FFFFE3' }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="px-6 py-5 border-t shrink-0 space-y-4"
               style={{ borderColor: 'rgba(203,203,203,0.12)' }}>
            <div className="space-y-2 text-sm">
              {[
                { label: 'Subtotal', val: `$${subtotal.toFixed(2)}` },
                { label: 'Shipping', val: shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}` },
              ].map(({ label, val }) => (
                <div key={label} className="flex justify-between">
                  <span style={{ color: '#CBCBCB' }}>{label}</span>
                  <span className="font-bold" style={{ color: val === 'FREE' ? '#34d399' : '#FFFFE3' }}>{val}</span>
                </div>
              ))}
              <div className="flex justify-between text-base font-black pt-2 border-t"
                   style={{ borderColor: 'rgba(203,203,203,0.12)', color: '#FFFFE3' }}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={() => { onProceedToCheckout(); onClose(); }}
              className="btn-ivory w-full py-4 text-base font-bold">
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
