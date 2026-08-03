import React from 'react';
import { Star, ShoppingCart, ArrowUpRight, Zap, ShieldCheck } from 'lucide-react';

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

export default function ProductCard({ product, onQuickBuy, onAddToCart, onViewDetails, user, onEditProduct }) {
  const isAdmin = user?.role === 'admin';
  const discount = product.originalPrice > product.price
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : 0;

  const productImage = (product.image && product.image.trim() !== '')
    ? product.image
    : (CATEGORY_DEFAULT_IMAGES[product.category] || CATEGORY_DEFAULT_IMAGES['Electronics']);

  return (
    <div className="glass-card flex flex-col h-full">
      {/* Image */}
      <div
        onClick={() => onViewDetails(product)}
        className="relative overflow-hidden rounded-t-2xl cursor-pointer"
        style={{ height: '240px', background: '#121418' }}
      >
        <img
          src={productImage}
          alt={product.title}
          className="w-full h-full object-cover opacity-90 hover:opacity-100"
          style={{ transition: 'transform 0.5s ease, opacity 0.3s ease' }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = CATEGORY_DEFAULT_IMAGES[product.category] ||
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23181C22'/%3E%3Ccircle cx='400' cy='250' r='60' fill='%236D8196' opacity='0.25'/%3E%3Cpath d='M370 240 L430 240 M400 210 L400 270' stroke='%23FFFFE3' stroke-width='4' stroke-linecap='round'/%3E%3Ctext x='50%25' y='360' font-family='sans-serif' font-size='20' font-weight='bold' fill='%23FFFFE3' text-anchor='middle'%3EShopEZ Luxury Product%3C/text%3E%3C/svg%3E";
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(18,20,24,0.7) 0%, transparent 55%)' }}
        />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          <span className="badge-ivory">{product.category}</span>
          {product.isFeatured && (
            <span className="badge-slate">
              <Zap className="w-3 h-3" style={{ color: '#FFD700' }} />
              Featured
            </span>
          )}
        </div>

        {/* Discount ribbon */}
        {discount > 0 && (
          <div
            className="absolute bottom-3 right-3 px-2 py-1 rounded-lg text-xs font-black"
            style={{ background: 'rgba(109,129,150,0.90)', color: '#fff' }}
          >
            -{discount}%
          </div>
        )}

        {/* Rating */}
        <div
          className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: 'rgba(18,20,24,0.85)', backdropFilter: 'blur(8px)' }}
        >
          <Star className="w-3.5 h-3.5" style={{ color: '#FFD700', fill: '#FFD700' }} />
          <span className="text-xs font-bold" style={{ color: '#FFFFE3' }}>{product.rating || '4.9'}</span>
          <span className="text-[10px]" style={{ color: '#CBCBCB' }}>({product.numReviews || 18})</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        <div className="flex-1">
          <h3
            onClick={() => onViewDetails(product)}
            className="text-base font-bold leading-snug cursor-pointer hover:text-white transition-colors line-clamp-1"
            style={{ color: '#FFFFE3' }}
          >
            {product.title}
          </h3>
          <p className="text-xs mt-1.5 leading-relaxed line-clamp-2" style={{ color: '#CBCBCB' }}>
            {product.description}
          </p>
        </div>

        {/* Price row */}
        <div
          className="flex items-center justify-between pt-3 border-t"
          style={{ borderColor: 'rgba(203,203,203,0.12)' }}
        >
          <div>
            <span className="text-xl font-black" style={{ color: '#FFFFE3' }}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && (
              <span className="ml-2 text-xs line-through" style={{ color: '#CBCBCB' }}>
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <span className="text-xs font-semibold" style={{ color: '#6D8196' }}>
            {product.countInStock > 0 ? `${product.countInStock} left` : 'Out of stock'}
          </span>
        </div>

        {/* Action buttons */}
        {isAdmin ? (
          <button
            onClick={() => onEditProduct ? onEditProduct(product) : onViewDetails(product)}
            className="w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all hover:scale-[1.02]"
            style={{
              background: 'rgba(109,129,150,0.22)',
              color: '#FFFFE3',
              borderColor: 'rgba(109,129,150,0.5)',
            }}
          >
            <ShieldCheck className="w-4 h-4" style={{ color: '#6D8196' }} />
            Manage in Admin Panel
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onQuickBuy(product)}
              className="btn-ivory text-xs py-2.5 px-3"
            >
              Shop Now <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="btn-glass text-xs py-2.5 px-3"
            >
              <ShoppingCart className="w-3.5 h-3.5" style={{ color: '#FFFFE3' }} />
              Add Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
