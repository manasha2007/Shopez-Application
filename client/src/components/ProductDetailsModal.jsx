import React, { useState } from 'react';
import { X, Star, ShoppingBag, Truck, ShieldCheck, Check, Plus, Minus } from 'lucide-react';

const CATEGORY_DEFAULT_IMAGES = {
  'Audio': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
  'Electronics': 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
  'Fashion': 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
  'Accessories': 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
  'Home & Living': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  'Sports & Fitness': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
  'Gaming': 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=800&q=80',
  'Beauty & Care': 'https://images.unsplash.com/photo-1608248597266-c89050df9c15?w=800&q=80',
  'Books & Stationery': 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=800&q=80',
};

export default function ProductDetailsModal({ product, onClose, onAddToCart, onBuyNow, user, onEditProduct }) {
  const [qty, setQty] = useState(1);
  if (!product) return null;

  const isAdmin = user?.role === 'admin';
  const discount = product.originalPrice > product.price
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : 0;

  const productImage = (product.image && product.image.trim() !== '')
    ? product.image
    : (CATEGORY_DEFAULT_IMAGES[product.category] || CATEGORY_DEFAULT_IMAGES['Electronics']);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="glass-modal w-full max-w-4xl overflow-hidden flex flex-col md:flex-row"
           style={{ maxHeight: '90vh' }}>

        {/* Left: Image */}
        <div className="md:w-5/12 relative shrink-0" style={{ background: '#121418', minHeight: '280px' }}>
          <img src={productImage} alt={product.title}
               className="w-full h-full object-cover" style={{ minHeight: '280px' }}
               onError={(e) => {
                 e.target.onerror = null;
                 e.target.src = CATEGORY_DEFAULT_IMAGES[product.category] || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23181C22'/%3E%3Ccircle cx='400' cy='250' r='60' fill='%236D8196' opacity='0.25'/%3E%3Ctext x='50%25' y='320' font-family='sans-serif' font-size='20' font-weight='bold' fill='%23FFFFE3' text-anchor='middle'%3EShopEZ Product%3C/text%3E%3C/svg%3E";
               }} />
          <span className="absolute top-4 left-4 badge-ivory">{product.category}</span>
          {discount > 0 && (
            <span className="absolute top-4 right-4 badge-slate">-{discount}% OFF</span>
          )}
        </div>

        {/* Right: Details */}
        <div className="flex flex-col flex-1 p-6 md:p-8 overflow-y-auto gap-5">
          {/* Close */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
                <span className="text-sm font-bold" style={{ color: '#FFFFE3' }}>{product.rating || '4.9'}</span>
                <span className="text-xs" style={{ color: '#CBCBCB' }}>({product.numReviews || 120}+ reviews)</span>
              </div>
              <h2 className="text-2xl font-black leading-tight" style={{ color: '#FFFFE3' }}>{product.title}</h2>
            </div>
            <button onClick={onClose} className="shrink-0 p-2 rounded-full transition-colors hover:bg-white/10" style={{ color: '#CBCBCB' }}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black" style={{ color: '#FFFFE3' }}>${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm line-through" style={{ color: '#CBCBCB' }}>${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed pb-4 border-b" style={{ color: '#CBCBCB', borderColor: 'rgba(203,203,203,0.12)' }}>
            {product.description}
          </p>

          {/* Quantity */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#CBCBCB' }}>Quantity</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-xl border overflow-hidden"
                   style={{ background: 'rgba(18,20,24,0.80)', borderColor: 'rgba(203,203,203,0.22)' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                        className="px-4 py-2.5 text-lg font-bold transition-colors hover:bg-white/10"
                        style={{ color: '#CBCBCB' }}>−</button>
                <span className="px-5 py-2.5 text-base font-black border-x"
                      style={{ color: '#FFFFE3', borderColor: 'rgba(203,203,203,0.18)' }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}
                        className="px-4 py-2.5 text-lg font-bold transition-colors hover:bg-white/10"
                        style={{ color: '#CBCBCB' }}>+</button>
              </div>
              <span className="text-xs font-semibold" style={{ color: '#6D8196' }}>
                {product.countInStock} in stock
              </span>
            </div>
          </div>

          {/* Guarantees */}
          <div className="space-y-2 text-xs" style={{ color: '#CBCBCB' }}>
            {[
              { Icon: Check,       text: '100% Genuine Certified Product', c: '#34d399' },
              { Icon: Truck,       text: 'Dispatched within 24 hours',     c: '#6D8196' },
              { Icon: ShieldCheck, text: 'ShopEZ Buyer Protection Included',c: '#FFFFE3' },
            ].map(({ Icon, text, c }) => (
              <div key={text} className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" style={{ color: c }} />
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="pt-4 border-t mt-auto" style={{ borderColor: 'rgba(203,203,203,0.12)' }}>
            {isAdmin ? (
              <button 
                onClick={() => { if (onEditProduct) onEditProduct(product); onClose(); }} 
                className="w-full btn-slate py-3.5 text-sm font-bold flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-slate-300" />
                Admin Panel: Manage Product Inventory & Pricing
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => { onBuyNow(product, qty); onClose(); }} className="btn-ivory py-3.5 text-sm font-bold">
                  <ShoppingBag className="w-4 h-4" /> Shop Now
                </button>
                <button onClick={() => { onAddToCart(product, qty); onClose(); }} className="btn-slate py-3.5 text-sm font-semibold">
                  Add to Cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
