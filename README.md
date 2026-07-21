# ShopWave 🛍️

A production-ready full-stack e-commerce platform built with the MERN stack. Features real payment processing, Google OAuth, role-based access control, Cloudinary image uploads, and an admin analytics dashboard.

<div align="center">

<!-- ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Redux](https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**[Live Demo](https://shopwave.vercel.app)** · **[API Docs](#api-reference)** · **[Report Bug](https://github.com/YOUR_USERNAME/shopwave/issues)**

</div> -->

---

## 📸 Screenshots

| Home Page | Product Detail | Admin Dashboard |
|-----------|---------------|-----------------|
| ![Home](./screenshots/home.png) | ![Product](./screenshots/product.png) | ![Admin](./screenshots/admin.png) |

| Cart | Checkout | Orders |
|------|----------|--------|
| ![Cart](./screenshots/cart.png) | ![Checkout](./screenshots/checkout.png) | ![Orders](./screenshots/orders.png) |

<!-- > Add screenshots to a `/screenshots` folder in your repo root after deployment. -->

---

## ✨ Features

### Customer Facing
- 🔐 **JWT Authentication** — secure register/login with httpOnly cookies
- 🌐 **Google OAuth** — one-click sign-in with Google via Passport.js
- 🛍️ **Product Catalog** — search, category filter, price filter, and pagination
- 🖼️ **Image Gallery** — multiple product images with thumbnail navigation
- 🛒 **Persistent Cart** — Redux-powered cart with localStorage persistence
- 💳 **Real Payments** — Razorpay integration with server-side signature verification
- 📦 **Order Tracking** — full order history with visual status tracker
<!-- - ⭐ **Product Reviews** — rating and review system -->

### Admin Panel
- 📊 **Analytics Dashboard** — revenue, orders, users, top products via MongoDB aggregation
- 📈 **Sales Chart** — monthly revenue area chart built with Recharts
- 🏷️ **Product Management** — create, edit, delete products with Cloudinary image upload
- 📋 **Order Management** — view all orders, update status (Pending → Processing → Shipped → Delivered)
- 👥 **User Management** — view all users, toggle admin role, delete accounts

### Technical Highlights
- Role-based access control with `protect` and `adminOnly` middleware
- HMAC SHA256 payment signature verification (prevents fake payment attacks)
- Order price snapshotting (prices frozen at purchase time, immune to later changes)
- Cloudinary image cleanup on product delete
- Google OAuth account linking (same email across local + Google auth)
- Dynamic Mongoose query building for search/filter/pagination

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Redux Toolkit, React Router v6, Tailwind CSS |
| Backend | Node.js, Express.js, Mongoose |
| Database | MongoDB Atlas |
| Auth | JWT (httpOnly cookies), Passport.js, Google OAuth 2.0 |
| Payments | Razorpay |
| Storage | Cloudinary |
| Charts | Recharts |
| File Upload | Multer |
| Deployment | Vercel (frontend), Render (backend) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)
- Razorpay account (test mode)
- Google Cloud Console project with OAuth 2.0 credentials

### 1. Clone the repository

```bash
git clone https://github.com/Aditya-yadav-dev/Shopwave.git
cd shopwave
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create `server/.env` from the example:

<!-- ```bash
cp .env.example .env
``` -->

Fill in all values in `.env` (see [Environment Variables](#environment-variables) section below).

Start the backend:

```bash
npm run dev
# Server running on http://localhost:5000
# MongoDB connected: cluster0.xxxxx.mongodb.net
```

### 3. Set up the frontend

```bash
cd ../client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the frontend:

```bash
npm run dev
# App running on http://localhost:5173
```

---

## 🔑 Environment Variables

### Backend — `server/.env`

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/shopwave

# JWT
JWT_SECRET=your_super_secret_jwt_key_min_32_chars

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Google OAuth
GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# App
CLIENT_URL=http://localhost:5173
ADMIN_SECRET_CODE=shopwave_admin_2024
```

### Frontend — `client/.env`

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
```

<!-- > ⚠️ Never commit `.env` files to git. A `.env.example` with empty values is included for reference. -->

<!-- --- -->

<!-- ## 📁 Project Structure

```
shopwave/
├── client/                     # React frontend (Vite)
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js        # Axios instance with baseURL + credentials
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── MyOrders.jsx
│   │   │   ├── OrderDetail.jsx
│   │   │   ├── OAuthSuccess.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLayout.jsx
│   │   │       ├── Dashboard.jsx
│   │   │       ├── AdminProducts.jsx
│   │   │       ├── AdminOrders.jsx
│   │   │       └── AdminUsers.jsx
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   │       ├── authSlice.js
│   │   │       ├── productSlice.js
│   │   │       ├── cartSlice.js
│   │   │       ├── orderSlice.js
│   │   │       └── adminSlice.js
│   │   └── utils/
│   │       └── razorpayPayment.js
│   └── index.html
│
├── server/                     # Node.js + Express backend
│   ├── config/
│   │   ├── db.js               # MongoDB connection
│   │   └── passport.js         # Google OAuth strategy
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── authMiddleware.js   # protect + adminOnly
│   │   ├── uploadMiddleware.js # Multer config
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── userModel.js
│   │   ├── productModel.js
│   │   └── orderModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── adminRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── cloudinary.js
│   │   └── razorpay.js
│   ├── uploads/                # Temp local storage (gitignored)
│   └── server.js
│
├── .gitignore
└── README.md
``` -->

---

## 🔌 API Reference

### Auth Routes — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | Public | Register with name, email, password |
| POST | `/login` | Public | Login with email, password |
| POST | `/logout` | Public | Clear JWT cookie |
| GET | `/profile` | Protected | Get logged-in user profile |
| GET | `/google` | Public | Initiate Google OAuth flow |
| GET | `/google/callback` | Public | Google OAuth callback |

### Product Routes — `/api/products`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Public | Get all products (search, filter, paginate) |
| GET | `/categories` | Public | Get all distinct categories |
| GET | `/:id` | Public | Get single product |
| POST | `/` | Admin | Create product (multipart/form-data) |
| PUT | `/:id` | Admin | Update product |
| DELETE | `/:id` | Admin | Delete product + Cloudinary images |

### Order Routes — `/api/orders`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/` | Protected | Create order (reduces stock) |
| GET | `/myorders` | Protected | Get current user's orders |
| GET | `/:id` | Protected | Get single order |
| PUT | `/:id/pay` | Protected | Mark order as paid |
| GET | `/` | Admin | Get all orders |
| PUT | `/:id/status` | Admin | Update order status |

### Payment Routes — `/api/payment`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/create-order` | Protected | Create Razorpay order |
| POST | `/verify` | Protected | Verify payment signature + mark paid |

### Admin Routes — `/api/admin`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/stats` | Admin | Dashboard stats (revenue, counts, top products) |
| GET | `/sales-chart` | Admin | Monthly revenue data for chart |
| GET | `/users` | Admin | Get all users |
| DELETE | `/users/:id` | Admin | Delete user |
| PUT | `/users/:id/role` | Admin | Toggle user role |

---

## 💳 Test Payments

ShopWave uses Razorpay in test mode. Use these credentials to test payments:

| Field | Value |
|-------|-------|
| Card Number | `4100 2800 0000 1007` |
| Expiry | Any future date |
| CVV | Any 3 digits |
| OTP | `1234` (if prompted) |

> UPI Test ID: `success@razorpay`

---

## 🏗️ Architecture Decisions

**Why httpOnly cookies instead of localStorage for JWT?**->
localStorage is accessible via JavaScript, making it vulnerable to XSS attacks. httpOnly cookies cannot be accessed by client-side scripts, which is the production-standard approach for storing auth tokens.

**Why snapshot prices at order time?**->
If orders referenced live product prices, any price change would silently alter the displayed cost of past orders. By copying `price` into each order item at creation time, the order record is immutable and historically accurate.

**Why server-side Razorpay signature verification?**->
Without this step, anyone could call `/api/payment/verify` with a fake payload and mark orders as paid without actually paying. The HMAC SHA256 signature computed using the secret key (never exposed to the frontend) proves that Razorpay genuinely processed the payment.

**Why MongoDB aggregation for admin stats?**->
Aggregation pipelines run the computation on the database server rather than pulling all records into Node.js and computing in JavaScript. For a store with thousands of orders, this is dramatically more efficient.

---

<!-- ## 🚢 Deployment

See the [Deployment Guide](#-deployment-guide) below for full step-by-step instructions.

**Quick summary:**
- Frontend → [Vercel](https://vercel.com) (root directory: `client`)
- Backend → [Render](https://render.com) (root directory: `server`)
- Database → [MongoDB Atlas](https://cloud.mongodb.com) (free M0 cluster)
- Images → [Cloudinary](https://cloudinary.com) (free tier)

> **Note:** Render free tier services sleep after 15 minutes of inactivity. The first request after sleep takes 30–50 seconds to respond. This is a free tier limitation — upgrading to a paid instance ($7/month) removes this.

---

## 📦 Deployment Guide

### Backend (Render)

1. Push all code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Configure:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Add all environment variables from `server/.env` (use production values)
6. Set `NODE_ENV=production`
7. Set `GOOGLE_CALLBACK_URL=https://your-app.onrender.com/api/auth/google/callback`
8. Set `CLIENT_URL=https://your-app.vercel.app`

### Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) → Add New Project
2. Import your GitHub repo
3. Configure:
   - **Root Directory:** `client`
   - **Framework:** Vite (auto-detected)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add environment variables:
   ```
   VITE_API_URL=https://your-app.onrender.com/api
   VITE_RAZORPAY_KEY_ID=rzp_live_xxxx (or test key)
   ``` -->
<!-- 5. Deploy

### Post-Deployment Checklist

- [ ] Update CORS `allowedOrigins` in `server.js` with your actual Vercel URL
- [ ] Update Google Cloud Console OAuth redirect URIs with production callback URL
- [ ] Test register, login, Google OAuth on the live site
- [ ] Test a full payment flow with Razorpay test card
- [ ] Verify admin panel loads and charts render
- [ ] Check MongoDB Atlas — confirm network access allows `0.0.0.0/0`
- [ ] Add live screenshots to `/screenshots` folder and update this README

---

## 🤝 Contributing

This is a portfolio project but contributions are welcome.

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

--- -->


## 👤 Author

**Aditya Yadav**

- GitHub: [@Aditya-yadav-dev](https://github.com/Aditya-yadav-dev/Shopwave.git)
- LinkedIn: [linkedin.com/in/Aditya-yadav](https://www.linkedin.com/in/aditya-yadav-b525652b0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app)
<!-- - Portfolio: [your-portfolio.vercel.app](https://your-portfolio.vercel.app) -->

---

<div align="center">
  <p>If this project helped you, consider giving it a ⭐ on GitHub!</p>
</div>