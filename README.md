# SHOPEZ : Effortless Ink-Wash Glassmorphism E-Commerce Platform

Retail individual ShopEZ is your one-stop destination for effortless online shopping. Featuring an exquisite **Ink-Wash Glassmorphism** visual theme, high-contrast dark charcoal aesthetic, smooth micro-interactions, single admin dashboard control, and seamless checkout experience.

---

## 🔗 Project Links
- **Live Website (Vercel):** [https://shopez-application.vercel.app/](https://shopez-application.vercel.app/)
- **Backend API (Render):** [https://shopez-application.onrender.com](https://shopez-application.onrender.com)
- **GitHub Repository:** [https://github.com/manasha2007/Shopez-Application](https://github.com/manasha2007/Shopez-Application)
- **📁 Project Documentation (Google Drive):** [Click here to view all project documents](https://drive.google.com/drive/folders/1lWz7tbmSMYkecdzpTmAYsV6y0lh-vdSL?usp=drive_link)

---

## 1. PROJECT ARCHITECTURE

### Technical Architecture
ShopEZ uses a modern full-stack decoupled architecture following the **Model-View-Controller (MVC)** design pattern.

```
+-----------------------------------------------------------------------+
|                            FRONTEND (React)                           |
|  +-----------------------------------------------------------------+  |
|  | Components: Navbar | HeroBanner | ProductCard | CheckoutModal    |  |
|  | Pages: Catalog | CartDrawer | AdminDashboard | UserProfile     |  |
|  | Aesthetics: Ink Wash Glassmorphism (#4A4A4A, #CBCBCB, #FFFFE3) |  |
|  +-----------------------------------------------------------------+  |
+-----------------------------------^-----------------------------------+
                                    | REST APIs (JSON / JWT)
+-----------------------------------v-----------------------------------+
|                            BACKEND (Express)                          |
|  +-----------------------------------------------------------------+  |
|  | Controllers: Auth | Product | Cart | Order | Admin | User       |  |
|  | Routes: /api/auth | /api/products | /api/cart | /api/orders    |  |
|  | Middleware: Auth verification, Admin guard, Error Handler       |  |
|  +-----------------------------------------------------------------+  |
+-----------------------------------^-----------------------------------+
                                    | Mongoose ORM
+-----------------------------------v-----------------------------------+
|                         DATABASE (MongoDB)                            |
|  Collections: Users | Products | Cart | Orders | Banners               |
+-----------------------------------------------------------------------+
```

---

### ER Diagram (Entity-Relationship)

```mermaid
erDiagram
    USER ||--o{ ORDER : "places"
    USER ||--o{ CART : "owns"
    CART ||--o{ CART_ITEM : "contains"
    PRODUCT ||--o{ CART_ITEM : "referenced in"
    PRODUCT ||--o{ ORDER_ITEM : "referenced in"
    ORDER ||--|{ ORDER_ITEM : "includes"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "user | admin"
        string phone
        string address
        date createdAt
    }

    PRODUCT {
        ObjectId _id PK
        string title
        string description
        number price
        number originalPrice
        string category
        string image
        number countInStock
        boolean isFeatured
        number rating
    }

    CART {
        ObjectId _id PK
        ObjectId userId FK
        array items
        number totalAmount
    }

    ORDER {
        ObjectId _id PK
        ObjectId userId FK
        array items
        object shippingAddress
        string paymentMethod
        number totalAmount
        string status "Pending | Processing | Shipped | Delivered | Cancelled"
        date createdAt
    }
```

---

### Features
1. **Comprehensive Product Catalog**: Filter by categories, instant search, price zoom preview, rating badges, stock status indicators.
2. **Shop Now & Instant Checkout**: Direct item ordering with modal popups for shipping details and payment selection.
3. **Ink Wash Glassmorphic Theme**: Dark Charcoal (`#4A4A4A`), Cool Gray (`#CBCBCB`), Soft Ivory (`#FFFFE3`), and Slate Blue (`#6D8196`) palette.
4. **Single Admin Portal**: Pre-configured admin credentials (`admin@gmail.com` / `admin123`) to manage products, categories, orders, and users.
5. **Interactive User Profile**: Order history timeline tracker, saved addresses, and profile details.
6. **Cart Drawer**: Real-time total calculation, item quantity updates, promo code application.

---

### Roles and Responsibilities

- **USER**:
  - Register & login to personal account.
  - Explore catalog, search products, filter by categories.
  - Add products to cart or click "Shop Now" for instant checkout.
  - Manage shipping address and view real-time order history.

- **ADMIN**:
  - Single secure account (`admin@gmail.com` / `admin123`).
  - Add, edit, or delete catalog items.
  - Monitor all customer orders & update order delivery status.
  - View registered user accounts and manage permissions.

---

### User Flow

```
[ Visitor Landing ] ---> [ Browse Products / Search ]
                                |
                   +------------+------------+
                   |                         |
            [ Add to Cart ]            [ Click "Shop Now" ]
                   |                         |
            [ Open Cart Drawer ] <-----------+
                   |
            [ Checkout Modal ] (Enter Address & Select Payment)
                   |
            [ Order Confirmation ]
                   |
     +-------------+-------------+
     |                           |
[ View in User Profile ]   [ View in Admin Dashboard ]
```

---

### MVC Pattern
- **Model (Mongoose Schemas)**: `User.js`, `Product.js`, `Cart.js`, `Order.js` handle database read/write logic.
- **View (React Glassmorphic UI)**: Components render interactive UI state, modal dialogues, toast alerts, and dark ink wash aesthetic.
- **Controller (Express Controllers)**: Handle business logic, authentication security, request validation, and API responses.

---

## 2. PROJECT SETUP AND CONFIGURATION

### Creating Project Folder
```bash
mkdir project2
cd project2
mkdir client server
```

### Client Setup (React Vite)
```bash
cd client
npm create vite@latest . -- --template react
npm install
npm install lucide-react
npm run dev
```

### Server Setup (Node.js & Express)
```bash
cd ../server
npm init -y
npm install express mongoose cors dotenv jsonwebtoken bcryptjs
```

---

## 3. BACKEND DEVELOPMENT

### Backend Structure
```
server/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── orderController.js
│   └── userController.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   └── userRoutes.js
└── server.js
```

---

## 4. DATABASE DEVELOPMENT

### Configure MongoDB
Ensure MongoDB is running locally or provide a MongoDB Atlas cloud URI in `.env`:
```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/shopez_db
JWT_SECRET=shopez_inkwash_secret_key_2026
```

---

## 5. FRONTEND DEVELOPMENT

### Frontend Structure
```
client/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroBanner.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductDetailsModal.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── CheckoutModal.jsx
│   │   ├── AuthModal.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── UserProfile.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## 6. PROJECT EXECUTION

### Steps For Execution

#### Step 1: Start Backend Express Server
```bash
cd server
npm start
# Express Server will start on http://localhost:8000
```

#### Step 2: Start Frontend React App
```bash
cd client
npm run dev
# React Vite App will start on http://localhost:5173
```

---

## 🔑 Default Credentials

- **Admin Account**:
  - **Email:** `admin@gmail.com`
  - **Password:** `admin123`
- **Customer Account**:
  - Register any email or login with prefilled user buttons in the Auth Modal.

---

## 📷 Demo Screenshots Placeholder

| Landing Page & Ink Wash Theme | Admin Control Panel |
| :---: | :---: |
| ![Landing Page](https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800) | ![Admin Panel](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800) |

| Products Catalog | Checkout & Payment Modal |
| :---: | :---: |
| ![Products Catalog](https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800) | ![Checkout](https://images.unsplash.com/photo-1556742049-0a67daf40042?w=800) |
