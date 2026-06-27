# IronPulse — Fitness & Gym Management Platform

Welcome to **IronPulse**, a full-stack web application designed for fitness enthusiasts, gym trainers, and platform administrators. Users can explore high-intensity workout classes, book sessions securely via Stripe integration, save favorite routines, participate in interactive community forums, and track their fitness journey through dedicated role-based dashboards.

---

## 🚀 Key Features

### 🌟 Public & Authentication Features
- **Modern Responsive Design**: Aesthetic UI built with custom Tailwind CSS glassmorphism, HSL color tokens, and smooth Framer Motion animations.
- **Role-Based Access Control (RBAC)**: Support for three distinct user roles: `User` (Standard Member), `Trainer`, and `Admin`.
- **JWT & HTTPOnly Security**: Secure cookie-based authentication with protected route verification.
- **Google OAuth Simulation**: Instant test login integration alongside credential-based registration and login.
- **Password Security Rules**: Registration enforces password complexity rules (Minimum 6 characters, at least 1 uppercase and 1 lowercase letter).
- **Interactive Health Tools**: Embedded real-time BMI and body calorie metric calculator.

### 🏋️ Class Management & Booking System
- **Class Search & Filtering**: Instant title search leveraging MongoDB `$regex` and multi-category filtering utilizing MongoDB `$in`.
- **Stripe Checkout Integration**: Seamless payment processing for class bookings with automated double-booking validation.
- **Saved Favorites**: Toggle favorite classes into a personal collection with instant feedback toasts.

### 💬 Community Forum & Interaction
- **Certified Articles**: Blog posts published by Trainers and Admins.
- **Voting System**: Interactive Like and Dislike buttons with duplicate vote prevention.
- **Nested Commenting**: Authenticated members can leave, reply to, edit, or delete comments.

### 📊 Role-Based Dashboards
- **User Dashboard**: Overview stats, booked classes table, trainer application tracker with admin feedback, and favorite classes manager.
- **Trainer Dashboard**: Created classes management with update modals and student attendee rosters, class creation form, and forum post publishing.
- **Admin Dashboard**: Real-time telemetry overview with Recharts analytics, user soft-block/unblock and role promotion, trainer application review modal, class approval workflow, and transaction audit logs.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Recharts, Lucide React, React Hot Toast, Axios.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens (JWT), bcryptjs, Stripe SDK.
- **Deployment Ready**: Standard Vercel / Render configuration (`vercel.json` included).

---

## 🔑 Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@ironpulse.com` | `Password123` |
| **Trainer** | `alex@ironpulse.com` | `Password123` |
| **Member** | `john@gmail.com` | `Password123` |

---

## ⚙️ Environment Setup

### Server `.env`
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/ironpulse?retryWrites=true&w=majority
JWT_SECRET=ironpulse_jwt_secret_key_2026
STRIPE_SECRET_KEY=sk_test_mock_key
CLIENT_URL=http://localhost:5173
```

### Installation & Local Execution
```bash
# Install server dependencies & seed database
cd server
npm install
node seed.js
npm run dev

# In a separate terminal, install client dependencies & run dev server
cd client
npm install
npm run dev
```
