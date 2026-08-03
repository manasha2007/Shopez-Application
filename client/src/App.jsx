import React, { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import UserProfile from './components/UserProfile';
import LookbookModal from './components/LookbookModal';
import Footer from './components/Footer';

// ─────────────────────────────────────────────────────────────────────────
// DEMO PRODUCTS CATALOG (Ink Wash Glassmorphic ShopEZ Collection)
// ─────────────────────────────────────────────────────────────────────────
const DEMO_PRODUCTS = [
  // ── AUDIO ───────────────────────────────────────────────────────────────
  {
    _id: 'prod_001',
    title: 'AuraSound Pro X1 Spatial Speaker',
    description: 'Revolutionary 360° spatial audio speaker with AI-tuned room acoustics, 24-bit lossless streaming, and a handcrafted hexagonal anodized aluminum body.',
    price: 249.99,
    originalPrice: 349.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',
    countInStock: 12,
    rating: 4.9,
    numReviews: 512,
    isFeatured: true
  },
  {
    _id: 'prod_009',
    title: 'Studio Reference Open-Back Headphones',
    description: 'Flat-frequency response open-back studio headphones with 50mm neodymium drivers and velvet memory foam ear cushions for sound engineers.',
    price: 179.99,
    originalPrice: 239.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    countInStock: 17,
    rating: 4.8,
    numReviews: 203,
    isFeatured: false
  },
  {
    _id: 'prod_010',
    title: 'True Wireless ANC Earbuds Pro',
    description: 'Hybrid active noise cancellation, 36-hour total playtime with wireless charging case, transparency mode, and IPX5 sweat resistance.',
    price: 99.99,
    originalPrice: 139.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
    countInStock: 45,
    rating: 4.7,
    numReviews: 389,
    isFeatured: true
  },
  {
    _id: 'prod_011',
    title: 'Vintage Belt-Drive Vinyl Turntable',
    description: 'Belt-drive analog turntable with built-in phono preamp, USB encoding output, and an anti-resonance platter in walnut finish.',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&q=80',
    countInStock: 8,
    rating: 4.9,
    numReviews: 118,
    isFeatured: true
  },


  // ── ELECTRONICS ─────────────────────────────────────────────────────────
  {
    _id: 'prod_004',
    title: 'Ergonomic Split Wireless Keyboard',
    description: 'Curved split 75% mechanical keyboard with Cherry MX Silent Red switches, per-key RGB, and magnetic wrist rest.',
    price: 149.99,
    originalPrice: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
    countInStock: 19,
    rating: 4.9,
    numReviews: 228,
    isFeatured: true
  },
  {
    _id: 'prod_006',
    title: 'Smart Fitness Tracker Band',
    description: 'Always-on AMOLED display with continuous heart rate monitoring, SPO2 sensor, GPS tracking, and 10-day battery life.',
    price: 219.99,
    originalPrice: 299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80',
    countInStock: 22,
    rating: 4.8,
    numReviews: 416,
    isFeatured: true
  },
  {
    _id: 'prod_014',
    title: '4K Ultra Short Throw Projector',
    description: 'Native 4K laser projector with auto-keystone correction, integrated Smart TV OS, and 120-inch projection capability.',
    price: 549.99,
    originalPrice: 749.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
    countInStock: 9,
    rating: 4.8,
    numReviews: 97,
    isFeatured: true
  },

  {
    _id: 'prod_016',
    title: 'Precision Vertical Ergonomic Mouse',
    description: '57° natural handshake vertical mouse with dual Bluetooth/2.4GHz connectivity, silent click switches, and 4000 DPI sensor.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',
    countInStock: 24,
    rating: 4.7,
    numReviews: 167,
    isFeatured: false
  },
  {
    _id: 'prod_017',
    title: 'Smart LED Screenbar Desk Light',
    description: 'Monitor-mounted light bar with anti-glare asymmetrical optical design, auto-dimming touch sensor, and adjustable color temperature.',
    price: 79.99,
    originalPrice: 109.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1504204267155-aaad8e81290d?w=800&q=80',
    countInStock: 38,
    rating: 4.7,
    numReviews: 214,
    isFeatured: false
  },

  {
    _id: 'prod_019',
    title: '4K Waterproof Action Camera',
    description: 'Pocket-sized 4K/60fps action camera with horizon steadying, 10m waterproof body, voice control, and dual color screens.',
    price: 329.99,
    originalPrice: 449.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80',
    countInStock: 15,
    rating: 4.8,
    numReviews: 245,
    isFeatured: false
  },
  {
    _id: 'prod_020',
    title: 'E-Ink Digital Paper Tablet',
    description: '10.3" glare-free digital paper notepad with pressure-sensitive stylus, PDF annotation, handwriting recognition, and 3-week battery.',
    price: 249.99,
    originalPrice: 319.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
    countInStock: 20,
    rating: 4.7,
    numReviews: 193,
    isFeatured: false
  },

  // ── FASHION ─────────────────────────────────────────────────────────────
  {
    _id: 'prod_005',
    title: 'Merino Wool Crewneck Sweater',
    description: '100% extra-fine Merino wool sweater in gallery-neutral charcoal. Anti-itch, moisture-wicking, and temperature regulating.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800&q=80',
    countInStock: 31,
    rating: 4.6,
    numReviews: 142,
    isFeatured: false
  },
  {
    _id: 'prod_021',
    title: 'Italian Silk Button-Up Shirt',
    description: 'Tailored 100% mulberry silk button-up dress shirt with mother-of-pearl buttons and relaxed drape for effortless elegance.',
    price: 69.99,
    originalPrice: 95.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    countInStock: 50,
    rating: 4.6,
    numReviews: 178,
    isFeatured: false
  },
  {
    _id: 'prod_022',
    title: 'Wool Blend Minimalist Trench Coat',
    description: 'Structured wool-blend long double-breasted trench coat with storm flap, waist belt, and deep welt side pockets.',
    price: 189.99,
    originalPrice: 249.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    countInStock: 14,
    rating: 4.8,
    numReviews: 96,
    isFeatured: true
  },
  {
    _id: 'prod_023',
    title: 'Technical Stretch Running Shorts',
    description: '4-way stretch recycled fabric shorts with built-in compression liner, zippered phone pocket, and reflective nocturnal strips.',
    price: 54.99,
    originalPrice: 74.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80',
    countInStock: 42,
    rating: 4.5,
    numReviews: 209,
    isFeatured: false
  },
  {
    _id: 'prod_024',
    title: 'Cashmere Winter Scarf & Gloves Set',
    description: 'Grade-A Inner Mongolian cashmere scarf and glove duo. Touchscreen-compatible fingertips and feather-soft texture.',
    price: 119.99,
    originalPrice: 159.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80',
    countInStock: 25,
    rating: 4.7,
    numReviews: 88,
    isFeatured: false
  },
  {
    _id: 'prod_026',
    title: 'Japanese Selvedge Denim Jacket',
    description: '14.5oz raw indigo selvedge denim trucker jacket woven on traditional shuttle looms with custom copper hardware.',
    price: 159.99,
    originalPrice: 219.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800&q=80',
    countInStock: 22,
    rating: 4.8,
    numReviews: 143,
    isFeatured: true
  },

  // ── ACCESSORIES ─────────────────────────────────────────────────────────
  {
    _id: 'prod_002',
    title: 'Carbon Fiber RFID Cardholder',
    description: '3K weave carbon fiber minimalist wallet with RFID-blocking aluminum chamber and integrated elastic money clip.',
    price: 49.99,
    originalPrice: 69.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
    countInStock: 55,
    rating: 4.7,
    numReviews: 182,
    isFeatured: false
  },
  {
    _id: 'prod_008',
    title: 'Leather Journal Notebook',
    description: 'Hand-stitched full-grain leather journal with 240 acid-free cream pages, lay-flat binding, and ribbon bookmark.',
    price: 39.99,
    originalPrice: 54.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    countInStock: 60,
    rating: 4.5,
    numReviews: 74,
    isFeatured: false
  },
  {
    _id: 'prod_027',
    title: 'Titanium Frame Aviator Sunglasses',
    description: 'Ultra-lightweight Japanese titanium frame with polarized anti-glare CR-39 lenses and 100% UV400 protection.',
    price: 189.99,
    originalPrice: 249.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    countInStock: 30,
    rating: 4.7,
    numReviews: 121,
    isFeatured: false
  },
  {
    _id: 'prod_028',
    title: 'Automatic Stainless Dive Watch',
    description: '42mm 316L stainless steel dive watch with 300m water resistance, sapphire crystal, and Swiss automatic movement.',
    price: 499.99,
    originalPrice: 649.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    countInStock: 6,
    rating: 4.9,
    numReviews: 94,
    isFeatured: true
  },
  {
    _id: 'prod_029',
    title: 'Vegetable-Tanned Leather Belt',
    description: 'Solid 3.8mm thick vegetable-tanned leather belt with solid brass roller buckle and hand-finished burnished edges.',
    price: 34.99,
    originalPrice: 49.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80',
    countInStock: 47,
    rating: 4.4,
    numReviews: 63,
    isFeatured: false
  },
  {
    _id: 'prod_030',
    title: 'Hardshell Tech Camera Sling Bag',
    description: 'Weatherproof EVA hardshell crossbody camera bag with customizable divider foam, hidden passport pocket, and USB port.',
    price: 44.99,
    originalPrice: 59.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    countInStock: 38,
    rating: 4.6,
    numReviews: 158,
    isFeatured: false
  },
  {
    _id: 'prod_031',
    title: 'Waxed Canvas Commuter Backpack',
    description: 'Heavyweight 18oz waxed canvas laptop backpack with padded 16" sleeve, leather trim, and YKK weatherproof zippers.',
    price: 129.99,
    originalPrice: 179.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1491637639811-60e2756cc522?w=800&q=80',
    countInStock: 20,
    rating: 4.7,
    numReviews: 105,
    isFeatured: false
  },

  // ── HOME & LIVING ───────────────────────────────────────────────────────
  {
    _id: 'prod_003',
    title: 'Ceramic Pour-Over Coffee Drip Set',
    description: 'Artisan matte ceramic dripper with matching carafe server. Slow brew precision for specialty coffee at home.',
    price: 79.99,
    originalPrice: 109.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    countInStock: 14,
    rating: 4.8,
    numReviews: 95,
    isFeatured: true
  },
  {
    _id: 'prod_007',
    title: 'Solid Walnut Desk Riser Stand',
    description: 'Solid American walnut wooden desktop riser stand with cork pads, cable cutouts, and ergonomic height elevation.',
    price: 64.99,
    originalPrice: 84.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80',
    countInStock: 40,
    rating: 4.7,
    numReviews: 89,
    isFeatured: false
  },
  {
    _id: 'prod_032',
    title: 'Botanical Aromatherapy Soy Candle',
    description: 'Hand-poured 100% natural soy wax candle infused with cedarwood, bergamot, and wild lavender essential oils in amber jar.',
    price: 54.99,
    originalPrice: 74.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80',
    countInStock: 35,
    rating: 4.8,
    numReviews: 211,
    isFeatured: false
  },

  {
    _id: 'prod_034',
    title: 'Japanese Cast-Iron Teapot Kettle',
    description: 'Traditional Nambu tekki iron teapot with enamel interior lining and stainless steel mesh tea infuser. 800ml capacity.',
    price: 99.99,
    originalPrice: 139.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80',
    countInStock: 16,
    rating: 4.9,
    numReviews: 134,
    isFeatured: true
  },
  {
    _id: 'prod_035',
    title: 'French Flax Organic Linen Sheets',
    description: '100% pure French flax linen 4-piece bed sheet set. Breathable, hypoallergenic, and stonewashed for supreme softness.',
    price: 139.99,
    originalPrice: 189.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    countInStock: 28,
    rating: 4.7,
    numReviews: 162,
    isFeatured: false
  },
  {
    _id: 'prod_036',
    title: 'Ultrasonic Cool Mist Air Purifier',
    description: 'True HEPA air purifier with activated carbon filtration, quiet night mode, ambient mood lighting, and fragrance diffuser slot.',
    price: 179.99,
    originalPrice: 249.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80',
    countInStock: 21,
    rating: 4.8,
    numReviews: 198,
    isFeatured: false
  },
  {
    _id: 'prod_037',
    title: 'Artisan Stoneware Ceramic Mug Set',
    description: 'Set of 4 hand-thrown stoneware coffee mugs with speckled reactive glaze finish. Dishwasher and microwave safe.',
    price: 64.99,
    originalPrice: 84.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
    countInStock: 44,
    rating: 4.8,
    numReviews: 147,
    isFeatured: false
  },
  {
    _id: 'prod_038',
    title: 'Handwoven New Zealand Wool Rug',
    description: 'Hand-tufted 100% New Zealand wool area rug in subtle geometric pattern with plush 15mm pile height.',
    price: 319.99,
    originalPrice: 429.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80',
    countInStock: 5,
    rating: 4.6,
    numReviews: 58,
    isFeatured: false
  },

  // ── SPORTS & FITNESS ────────────────────────────────────────────────────
  {
    _id: 'prod_039',
    title: 'Pro Heavy-Duty Resistance Band Set',
    description: '5 snap-proof latex resistance bands with door anchor, padded ankle straps, handles, and waterproof travel pouch.',
    price: 34.99,
    originalPrice: 49.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800&q=80',
    countInStock: 65,
    rating: 4.7,
    numReviews: 312,
    isFeatured: false
  },
  {
    _id: 'prod_040',
    title: 'Speed Bearing Metal Jump Rope',
    description: 'High-speed dual ball-bearing jump rope with aluminum knurled handles and tangle-free steel wire cable.',
    price: 24.99,
    originalPrice: 39.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1562771242-a02d9090c90c?w=800&q=80',
    countInStock: 80,
    rating: 4.5,
    numReviews: 189,
    isFeatured: false
  },
  {
    _id: 'prod_041',
    title: 'Deep Tissue Grid Foam Roller',
    description: '36-inch high-density EPP foam roller with multi-zone matrix surface for myofascial trigger point massage.',
    price: 44.99,
    originalPrice: 59.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    countInStock: 42,
    rating: 4.6,
    numReviews: 145,
    isFeatured: false
  },

  {
    _id: 'prod_043',
    title: 'Organic Cork Eco Yoga Mat',
    description: '6mm thick natural tree rubber & sustainable cork surface yoga mat with alignment guidelines and shoulder strap.',
    price: 69.99,
    originalPrice: 89.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
    countInStock: 54,
    rating: 4.7,
    numReviews: 228,
    isFeatured: false
  },

  // ── GAMING ──────────────────────────────────────────────────────────────
  {
    _id: 'prod_044',
    title: 'Wireless Arcade Joystick Controller',
    description: 'Sanwa Denshi arcade joystick and buttons with low-latency 2.4GHz wireless, Bluetooth, and tournament lock switch.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=800&q=80',
    countInStock: 27,
    rating: 4.8,
    numReviews: 376,
    isFeatured: true
  },
  {
    _id: 'prod_045',
    title: 'Studio Condenser Podcast Microphone',
    description: 'Cardioid USB/XLR broadcast condenser microphone with built-in pop filter, shock mount, and gain dial.',
    price: 79.99,
    originalPrice: 109.99,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80',
    countInStock: 31,
    rating: 4.6,
    numReviews: 284,
    isFeatured: false
  },

  {
    _id: 'prod_047',
    title: 'Custom Hot-Swappable Macro Keypad',
    description: '9-key mechanical macropad with dual rotary encoders, hot-swap PCB sockets, and customizable QMK firmware.',
    price: 109.99,
    originalPrice: 149.99,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&q=80',
    countInStock: 22,
    rating: 4.8,
    numReviews: 197,
    isFeatured: true
  },
  {
    _id: 'prod_048',
    title: 'Motorized Height-Adjustable Standing Desk',
    description: 'Dual-motor electric standing desk with memory presets, cable management tray, and 160cm carbon fiber top.',
    price: 249.99,
    originalPrice: 349.99,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1593640408182-31c228b50784?w=800&q=80',
    countInStock: 12,
    rating: 4.5,
    numReviews: 163,
    isFeatured: false
  },

  // ── BEAUTY & CARE ───────────────────────────────────────────────────────

  {
    _id: 'prod_050',
    title: 'Microcurrent Facial Toning Device',
    description: 'Handheld FDA-cleared microcurrent device that stimulates facial muscles for improved jawline firmness and radiance.',
    price: 59.99,
    originalPrice: 84.99,
    category: 'Beauty & Care',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    countInStock: 36,
    rating: 4.6,
    numReviews: 248,
    isFeatured: false
  },
  {
    _id: 'prod_051',
    title: 'Rose Quartz Facial Massager Set',
    description: 'Hand-carved natural Brazilian rose quartz roller and Gua Sha scraping stone in velvet presentation case.',
    price: 29.99,
    originalPrice: 44.99,
    category: 'Beauty & Care',
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=800&q=80',
    countInStock: 70,
    rating: 4.7,
    numReviews: 316,
    isFeatured: false
  },
  {
    _id: 'prod_052',
    title: 'Organic Cedarwood Beard Balm Kit',
    description: 'Nourishing organic beard balm, beard oil, stainless trimming shears, and wild boar bristle brush set.',
    price: 54.99,
    originalPrice: 74.99,
    category: 'Beauty & Care',
    image: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=800&q=80',
    countInStock: 29,
    rating: 4.8,
    numReviews: 183,
    isFeatured: false
  },
  {
    _id: 'prod_053',
    title: 'Tourmaline Ceramic Hair Styler',
    description: 'Floating ceramic plates infused with tourmaline ions for snag-free smoothing, rapid 15-second heat up, and auto shut-off.',
    price: 89.99,
    originalPrice: 129.99,
    category: 'Beauty & Care',
    image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=800&q=80',
    countInStock: 24,
    rating: 4.7,
    numReviews: 274,
    isFeatured: true
  },

  // ── BOOKS & STATIONERY ──────────────────────────────────────────────────
  {
    _id: 'prod_054',
    title: 'Solid Brass Heavyweight Fountain Pen',
    description: 'Machine-milled raw brass fountain pen with German stainless steel Medium nib and refillable piston converter.',
    price: 119.99,
    originalPrice: 159.99,
    category: 'Books & Stationery',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800&q=80',
    countInStock: 20,
    rating: 4.9,
    numReviews: 134,
    isFeatured: true
  },
  {
    _id: 'prod_055',
    title: 'Undated Acrylic Desktop Weekly Planner',
    description: 'Clear acrylic dry-erase desk planner board with solid wood stand, 4 neon dry-erase markers, and microfiber cloth.',
    price: 24.99,
    originalPrice: 34.99,
    category: 'Books & Stationery',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
    countInStock: 85,
    rating: 4.6,
    numReviews: 207,
    isFeatured: false
  },
  {
    _id: 'prod_056',
    title: 'Artist Grade Gouache Paint Set',
    description: '24 vivid jelly-cup gouache paint set with mixing palette, 3 synthetic squirrel hair brushes, and airtight travel case.',
    price: 64.99,
    originalPrice: 89.99,
    category: 'Books & Stationery',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80',
    countInStock: 32,
    rating: 4.8,
    numReviews: 166,
    isFeatured: false
  },
  {
    _id: 'prod_057',
    title: 'Precision Stainless Drafting Compass Kit',
    description: '10-piece technical drawing compass set with extension beam, lead pointer, ruling pen adapter, and protective tin case.',
    price: 39.99,
    originalPrice: 54.99,
    category: 'Books & Stationery',
    image: 'https://images.unsplash.com/photo-1468366688496-3e72f4c2f078?w=800&q=80',
    countInStock: 57,
    rating: 4.7,
    numReviews: 118,
    isFeatured: false
  },
];

const DEMO_USERS = [
  { _id: 'admin_1', name: 'ShopEZ Admin', email: 'admin@gmail.com', role: 'admin', createdAt: new Date().toISOString() }
];

const CATEGORIES = ['All', 'Electronics', 'Audio', 'Fashion', 'Accessories', 'Home & Living', 'Sports & Fitness', 'Gaming', 'Beauty & Care', 'Books & Stationery'];

// Toast Notification Component
function Toast({ toasts }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-5 py-3.5 rounded-xl text-sm font-bold shadow-2xl border animate-fade-in backdrop-blur-xl flex items-center gap-2 min-w-[240px] ${
            toast.type === 'success'
              ? 'bg-emerald-500/25 border-emerald-500/50 text-emerald-300'
              : toast.type === 'error'
              ? 'bg-red-500/25 border-red-500/50 text-red-300'
              : 'bg-[#6D8196]/30 border-[#6D8196]/50 text-[#FFFFE3]'
          }`}
        >
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  // ── STATE ──
  const [currentView, setCurrentView] = useState('shop'); // 'shop' | 'admin' | 'profile'
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState(DEMO_USERS);

  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutItems, setCheckoutItems] = useState([]);

  const [showAuth, setShowAuth] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showLookbook, setShowLookbook] = useState(false);

  const [toasts, setToasts] = useState([]);

  // ── TOAST HELPER ──
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  };

  // ── FILTERED PRODUCTS ──
  const filteredProducts = products.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch =
      !searchTerm ||
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  // ── CART OPERATIONS ──
  const handleAddToCart = (product, qty = 1) => {
    if (user?.role === 'admin') {
      addToast('Admin accounts manage products and cannot place retail orders. Please use a customer account.', 'info');
      return;
    }
    if (!user) {
      setShowAuth(true);
      addToast('Please log in to add items to your cart', 'info');
      return;
    }
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    addToast(`"${product.title}" added to cart!`, 'success');
  };

  const handleUpdateQuantity = (productId, newQty) => {
    if (newQty < 1) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product._id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.product._id !== productId));
  };

  // ── SHOP NOW (Quick Buy) ──
  const handleQuickBuy = (product, qty = 1) => {
    if (user?.role === 'admin') {
      addToast('Admin accounts manage products and cannot place retail orders. Please use a customer account.', 'info');
      return;
    }
    if (!user) {
      setShowAuth(true);
      addToast('Please log in to purchase', 'info');
      return;
    }
    setCheckoutItems([{ product, quantity: qty }]);
    setShowCheckout(true);
  };

  // ── PROCEED TO CHECKOUT FROM CART ──
  const handleCheckoutFromCart = () => {
    if (cartItems.length === 0) return;
    setCheckoutItems([...cartItems]);
    setShowCheckout(true);
  };

  // ── PLACE ORDER ──
  const handlePlaceOrder = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    // Add new user to users list (if not already present)
    if (user && !users.find((u) => u._id === user._id)) {
      setUsers((prev) => [...prev, user]);
    }
    setCartItems([]);
    setCheckoutItems([]);
    setShowCheckout(false);
    addToast('Order placed successfully! 🎉', 'success');
  };

  // ── AUTH ──
  const handleLogin = (userData) => {
    setUser(userData);
    addToast(`Welcome back, ${userData.name}!`, 'success');
    if (userData.role === 'admin') {
      setCurrentView('admin');
    }
    if (!users.find((u) => u._id === userData._id)) {
      setUsers((prev) => [...prev, userData]);
    }
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setUsers((prev) => {
      if (!prev.find((u) => u._id === userData._id)) return [...prev, userData];
      return prev;
    });
    addToast(`Account created! Welcome to ShopEZ, ${userData.name}!`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setCartItems([]);
    setCurrentView('shop');
    addToast('Signed out successfully.', 'info');
  };

  // ── ADMIN OPERATIONS ──
  const handleAddProduct = (product) => {
    setProducts((prev) => [product, ...prev]);
    addToast(`Product "${product.title}" published!`, 'success');
  };

  const handleUpdateProduct = (id, data) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === id || p.id === id ? { ...p, ...data } : p))
    );
    addToast('Product updated successfully!', 'success');
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p._id !== id && p.id !== id));
    addToast('Product deleted from catalog.', 'info');
  };

  const handleUpdateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((o) => (o._id === id || o.id === id ? { ...o, status } : o))
    );
    addToast(`Order status updated to ${status}`, 'info');
  };

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u._id !== id && u.id !== id));
    addToast('User account removed.', 'info');
  };

  const handleUpdateProfile = (data) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setShowCart(true)}
        onOpenAuth={() => setShowAuth(true)}
        user={user}
        onLogout={handleLogout}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {/* MAIN CONTENT ROUTER */}
      <main className="flex-1">
        {/* ── SHOP VIEW ── */}
        {currentView === 'shop' && (
          <div>
            <HeroBanner 
              onShopNow={() => document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' })} 
              onViewLookbook={() => setShowLookbook(true)}
            />

            {/* Category Filter Bar */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8" id="catalog-section">
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                      activeCategory === cat
                        ? 'bg-[#FFFFE3] text-[#121418] border-[#FFFFE3] shadow-lg'
                        : 'glass-btn text-[#CBCBCB] border-[#CBCBCB]/20 hover:border-[#CBCBCB]/50 hover:text-[#FFFFE3] bg-[#1E2228]/50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-[#FFFFE3]">
                  {activeCategory === 'All' ? 'All Products' : activeCategory}
                  <span className="ml-2 text-sm font-normal text-[#CBCBCB]">({filteredProducts.length} items)</span>
                </h2>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-24 text-center space-y-3">
                  <p className="text-3xl font-black text-[#FFFFE3]">No products found</p>
                  <p className="text-[#CBCBCB] text-sm">Try adjusting your search or browse a different category.</p>
                  <button onClick={() => { setSearchTerm(''); setActiveCategory('All'); }} className="btn-ivory mt-4 px-6 py-2">
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      user={user}
                      onQuickBuy={handleQuickBuy}
                      onAddToCart={handleAddToCart}
                      onViewDetails={(p) => setSelectedProduct(p)}
                      onEditProduct={() => setCurrentView('admin')}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── ADMIN VIEW ── */}
        {currentView === 'admin' && user?.role === 'admin' && (
          <AdminDashboard
            products={products}
            orders={orders}
            users={users}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeleteUser={handleDeleteUser}
          />
        )}

        {/* ── USER PROFILE VIEW ── */}
        {currentView === 'profile' && user && (
          <UserProfile
            user={user}
            orders={orders}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onCategoryClick={(cat) => { setActiveCategory(cat); setCurrentView('shop'); }} />

      {/* ── MODALS & DRAWERS ── */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          user={user}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleQuickBuy}
          onEditProduct={() => setCurrentView('admin')}
        />
      )}

      <CartDrawer
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleCheckoutFromCart}
      />

      {showCheckout && (
        <CheckoutModal
          isOpen={showCheckout}
          onClose={() => { setShowCheckout(false); setCheckoutItems([]); }}
          cartItems={checkoutItems.length > 0 ? checkoutItems : cartItems}
          user={user}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      <LookbookModal
        isOpen={showLookbook}
        onClose={() => setShowLookbook(false)}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} />
    </div>
  );
}
