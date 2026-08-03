import React, { useState } from 'react';
import { Package, ShoppingBag, Users, DollarSign, Plus, Trash2, Edit3, ShieldAlert, X, TrendingUp } from 'lucide-react';

const CATEGORIES = ['Electronics', 'Audio', 'Fashion', 'Accessories', 'Home & Living'];

const STATUS_STYLES = {
  Pending:    { bg: 'rgba(251,191,36,0.18)', border: 'rgba(251,191,36,0.40)', color: '#fcd34d' },
  Processing: { bg: 'rgba(99,102,241,0.18)',  border: 'rgba(99,102,241,0.40)',  color: '#a5b4fc' },
  Shipped:    { bg: 'rgba(59,130,246,0.18)',  border: 'rgba(59,130,246,0.40)',  color: '#93c5fd' },
  Delivered:  { bg: 'rgba(52,211,153,0.18)',  border: 'rgba(52,211,153,0.40)',  color: '#6ee7b7' },
  Cancelled:  { bg: 'rgba(239,68,68,0.15)',   border: 'rgba(239,68,68,0.35)',   color: '#fca5a5' },
};

export default function AdminDashboard({ products, orders, users, onAddProduct, onUpdateProduct, onDeleteProduct, onUpdateOrderStatus, onDeleteUser }) {
  const [tab, setTab]             = useState('overview');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form, setForm] = useState({ title:'', description:'', price:'', originalPrice:'', category:'Electronics', image:'', countInStock:'10', isFeatured:false });

  const totalRevenue = orders.reduce((s, o) => s + (o.totalPrice || 0), 0);

  const openAdd = () => {
    setEditing(null);
    setForm({ title:'', description:'', price:'', originalPrice:'', category:'Electronics', image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', countInStock:'10', isFeatured:false });
    setShowModal(true);
  };
  const openEdit = p => {
    setEditing(p);
    setForm({ title:p.title, description:p.description, price:p.price, originalPrice:p.originalPrice||p.price, category:p.category, image:p.image, countInStock:p.countInStock||10, isFeatured:p.isFeatured||false });
    setShowModal(true);
  };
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

  const handleFormSubmit = e => {
    e.preventDefault();
    const finalImage = (form.image && form.image.trim() !== '')
      ? form.image
      : (CATEGORY_DEFAULT_IMAGES[form.category] || CATEGORY_DEFAULT_IMAGES['Electronics']);
    const d = { ...form, image: finalImage, price:parseFloat(form.price), originalPrice:parseFloat(form.originalPrice||form.price*1.2), countInStock:parseInt(form.countInStock,10), rating:editing?.rating||4.9, numReviews:editing?.numReviews||12 };
    if (editing) onUpdateProduct(editing._id||editing.id, d);
    else onAddProduct({ ...d, _id:'prod_'+Date.now() });
    setShowModal(false);
  };

  const TABS = [
    { id:'overview',  label:'Overview',          Icon:TrendingUp  },
    { id:'products',  label:`Products (${products.length})`, Icon:Package },
    { id:'orders',    label:`Orders (${orders.length})`,   Icon:ShoppingBag },
    { id:'users',     label:`Users (${users.length})`,     Icon:Users },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-6 animate-fade-in">

      {/* Banner */}
      <div className="glass-panel px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="badge-slate mb-3">
            <ShieldAlert className="w-3.5 h-3.5" /> Admin Portal
          </span>
          <h1 className="text-3xl font-black mt-2" style={{ color: '#FFFFE3' }}>Admin Dashboard</h1>
          <p className="text-sm mt-1" style={{ color: '#CBCBCB' }}>
            Logged in as <strong style={{ color: '#FFFFE3' }}>admin@gmail.com</strong>
          </p>
        </div>
        <button onClick={openAdd} className="btn-ivory text-sm font-bold py-3 px-7 shadow-xl">
          <Plus className="w-4 h-4" /> Add New Product
        </button>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-1 border-b" style={{ borderColor: 'rgba(203,203,203,0.14)' }}>
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setTab(id)}
                  className="flex items-center gap-2 px-5 py-3.5 rounded-t-xl text-sm font-bold whitespace-nowrap transition-all border-x border-t"
                  style={{
                    background:   tab === id ? 'rgba(30,34,40,0.90)' : 'transparent',
                    borderColor:  tab === id ? 'rgba(203,203,203,0.20)' : 'transparent',
                    color:        tab === id ? '#FFFFE3' : '#CBCBCB',
                  }}>
            <Icon className="w-4 h-4" style={{ color: '#6D8196' }} />
            {label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-fade-in">
          {[
            { label:'Total Revenue',   val:`$${totalRevenue.toFixed(2)}`, Icon:DollarSign, trend:'+18.5%', c:'#34d399' },
            { label:'Total Orders',    val:orders.length,                 Icon:ShoppingBag, trend:'All time', c:'#6D8196' },
            { label:'Active Products', val:products.length,               Icon:Package,    trend:'In catalog', c:'#a78bfa' },
            { label:'Customers',       val:users.length,                  Icon:Users,      trend:'Registered', c:'#60a5fa' },
          ].map(({ label, val, Icon, trend, c }) => (
            <div key={label} className="glass-card p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#CBCBCB' }}>{label}</span>
                <div className="p-2 rounded-xl" style={{ background: 'rgba(74,74,74,0.40)' }}>
                  <Icon className="w-4 h-4" style={{ color: c }} />
                </div>
              </div>
              <p className="text-3xl font-black" style={{ color: '#FFFFE3' }}>{val}</p>
              <p className="text-xs font-semibold" style={{ color: c }}>{trend}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── PRODUCTS ── */}
      {tab === 'products' && (
        <div className="glass-panel overflow-hidden animate-fade-in">
          <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: 'rgba(203,203,203,0.12)' }}>
            <h3 className="text-lg font-bold" style={{ color: '#FFFFE3' }}>Product Catalog</h3>
            <button onClick={openAdd} className="btn-ivory text-xs py-2 px-5">
              <Plus className="w-3.5 h-3.5" /> Add Product
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full admin-table">
              <thead><tr>
                <th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th className="text-right">Actions</th>
              </tr></thead>
              <tbody className="divide-y" style={{ borderColor: 'rgba(203,203,203,0.08)' }}>
                {products.map(p => (
                  <tr key={p._id||p.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={p.image || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23121418"/><text x="50%" y="100" font-family="sans-serif" font-size="12" fill="%23FFFFE3" text-anchor="middle">ShopEZ</text></svg>'} alt={p.title} className="w-11 h-11 rounded-xl object-cover shrink-0" style={{ background:'#121418' }}
                             onError={(e) => {
                               e.target.onerror = null;
                               e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23121418"/><text x="50%" y="100" font-family="sans-serif" font-size="12" fill="%23FFFFE3" text-anchor="middle">ShopEZ</text></svg>';
                             }} />
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate" style={{ color:'#FFFFE3' }}>{p.title}</p>
                          <p className="text-xs truncate" style={{ color:'#CBCBCB' }}>{p.description}</p>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge-ivory">{p.category}</span></td>
                    <td className="font-extrabold" style={{ color:'#FFFFE3' }}>${p.price.toFixed(2)}</td>
                    <td className="font-semibold" style={{ color:'#6D8196' }}>{p.countInStock||10} units</td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(p)} className="p-2 rounded-xl transition-colors" style={{ background:'rgba(109,129,150,0.18)', color:'#FFFFE3' }}>
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => onDeleteProduct(p._id||p.id)} className="p-2 rounded-xl transition-colors" style={{ background:'rgba(239,68,68,0.15)', color:'#fca5a5' }}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── ORDERS ── */}
      {tab === 'orders' && (
        <div className="glass-panel overflow-hidden animate-fade-in">
          <div className="px-6 py-5 border-b" style={{ borderColor: 'rgba(203,203,203,0.12)' }}>
            <h3 className="text-lg font-bold" style={{ color: '#FFFFE3' }}>All Customer Orders</h3>
          </div>
          {orders.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="w-10 h-10 mx-auto mb-3" style={{ color: '#4A4A4A' }} />
              <p className="text-sm font-bold" style={{ color: '#FFFFE3' }}>No orders yet</p>
              <p className="text-xs mt-1" style={{ color: '#CBCBCB' }}>Orders will appear here once customers place them.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full admin-table">
                <thead><tr>
                  <th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th className="text-right">Update</th>
                </tr></thead>
                <tbody className="divide-y" style={{ borderColor: 'rgba(203,203,203,0.08)' }}>
                  {orders.map(o => {
                    const s = STATUS_STYLES[o.status] || STATUS_STYLES.Pending;
                    return (
                      <tr key={o._id||o.id}>
                        <td className="font-mono font-bold text-xs" style={{ color:'#FFFFE3' }}>{o._id||o.id}</td>
                        <td>
                          <p className="text-sm font-bold" style={{ color:'#FFFFE3' }}>{o.shippingAddress?.fullName||'Customer'}</p>
                          <p className="text-xs" style={{ color:'#CBCBCB' }}>{o.shippingAddress?.city}</p>
                        </td>
                        <td className="text-sm" style={{ color:'#CBCBCB' }}>{o.orderItems?.length||1} item(s)</td>
                        <td className="font-extrabold" style={{ color:'#FFFFE3' }}>${(o.totalPrice||0).toFixed(2)}</td>
                        <td>
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase border"
                                style={{ background:s.bg, borderColor:s.border, color:s.color }}>
                            {o.status||'Pending'}
                          </span>
                        </td>
                        <td className="text-right">
                          <select value={o.status||'Pending'}
                                  onChange={e => onUpdateOrderStatus(o._id||o.id, e.target.value)}
                                  className="glass-input text-xs py-1.5 px-3 w-36"
                                  style={{ background:'rgba(18,20,24,0.90)' }}>
                            {Object.keys(STATUS_STYLES).map(st => <option key={st} value={st}>{st}</option>)}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── USERS ── */}
      {tab === 'users' && (
        <div className="glass-panel overflow-hidden animate-fade-in">
          <div className="px-6 py-5 border-b" style={{ borderColor: 'rgba(203,203,203,0.12)' }}>
            <h3 className="text-lg font-bold" style={{ color: '#FFFFE3' }}>Registered Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full admin-table">
              <thead><tr>
                <th>User</th><th>Email</th><th>Role</th><th className="text-right">Action</th>
              </tr></thead>
              <tbody className="divide-y" style={{ borderColor: 'rgba(203,203,203,0.08)' }}>
                {users.map(u => (
                  <tr key={u._id||u.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black shrink-0"
                             style={{ background:'linear-gradient(135deg,#6D8196,#4A4A4A)', color:'#FFFFE3' }}>
                          {(u.name||'U')[0].toUpperCase()}
                        </div>
                        <span className="font-bold text-sm" style={{ color:'#FFFFE3' }}>{u.name}</span>
                      </div>
                    </td>
                    <td className="text-sm font-mono" style={{ color:'#CBCBCB' }}>{u.email}</td>
                    <td>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase"
                            style={{ background: u.role==='admin' ? '#6D8196' : 'rgba(74,74,74,0.40)', color: u.role==='admin' ? '#fff' : '#CBCBCB' }}>
                        {u.role}
                      </span>
                    </td>
                    <td className="text-right">
                      {u.email !== 'admin@gmail.com' && (
                        <button onClick={() => onDeleteUser(u._id||u.id)}
                                className="text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                                style={{ background:'rgba(239,68,68,0.15)', color:'#fca5a5', border:'1px solid rgba(239,68,68,0.25)' }}>
                          Remove
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── ADD/EDIT PRODUCT MODAL ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
             style={{ background:'rgba(0,0,0,0.85)', backdropFilter:'blur(12px)' }}
             onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="glass-modal w-full max-w-lg overflow-y-auto" style={{ maxHeight:'90vh' }}>
            <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor:'rgba(203,203,203,0.12)' }}>
              <h3 className="text-lg font-bold" style={{ color:'#FFFFE3' }}>{editing ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-xl hover:bg-white/10 transition-colors" style={{ color:'#CBCBCB' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              {[
                { key:'title',       label:'Product Title',    placeholder:'e.g. Wireless Headphones', type:'text' },
                { key:'image',       label:'Image URL',        placeholder:'https://...', type:'url' },
                { key:'price',       label:'Price ($)',         placeholder:'99.99', type:'number' },
                { key:'originalPrice',label:'Original Price ($)',placeholder:'129.99',type:'number' },
                { key:'countInStock',label:'Stock Units',      placeholder:'10', type:'number' },
              ].map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold mb-1" style={{ color:'#CBCBCB' }}>{label}</label>
                  <input type={type} required={key!=='originalPrice'} step={type==='number'?'any':undefined}
                         value={form[key]} onChange={e => setForm(f => ({ ...f, [key]:e.target.value }))}
                         placeholder={placeholder} className="glass-input text-sm" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color:'#CBCBCB' }}>Description</label>
                <textarea required rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description:e.target.value }))}
                          placeholder="Product description…" className="glass-input text-sm resize-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color:'#CBCBCB' }}>Category</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category:e.target.value }))}
                        className="glass-input text-sm" style={{ background:'rgba(18,20,24,0.80)' }}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.isFeatured} onChange={e => setForm(f => ({ ...f, isFeatured:e.target.checked }))}
                       style={{ accentColor:'#6D8196', width:'16px', height:'16px' }} />
                <span className="text-sm font-medium" style={{ color:'#FFFFE3' }}>Show as Featured Product</span>
              </label>
              <button type="submit" className="btn-ivory w-full py-3.5 text-sm font-bold mt-2">
                {editing ? 'Save Changes' : 'Publish Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
