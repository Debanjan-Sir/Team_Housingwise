# Resell NITRR

**Resell NITRR** is a campus‑only marketplace for students of National Institute of Technology Raipur. It enables students to buy, sell, and discover second‑hand or new products within the NIT community.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Setup & Development](#setup--development)
  - [Prerequisites](#prerequisites)
  - [Backend](#backend)
  - [Frontend](#frontend)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- Student‑only registration with NITRR‑issued email verification (OTP)
- Full CRUD for product listings with image uploads (Cloudinary)
- Search, filter, and sort listings
- Wishlist functionality
- In‑app chat starter and optional WhatsApp contact link
- Seller dashboard to manage listings (available, reserved, sold)
- Admin dashboard for moderation and statistics
- Role‑based access control (user / admin)
- Responsive UI built with React, Tailwind CSS, and Lucide icons

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React (Vite), React Router DOM, Tailwind CSS, Lucide React, Axios, Context API |
| **Backend** | Node.js, Express.js, MongoDB (Mongoose) |
| **Auth** | JWT, bcrypt |
| **File Storage** | Multer → Cloudinary |
| **Dev Tools** | ESLint, Prettier, Jest (unit), React Testing Library |

---

## Folder Structure

```
Resell-NITRR/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   ├── ProductCard/
│   │   │   ├── SearchBar/
│   │   │   ├── Filters/
│   │   │   ├── CategoryCard/
│   │   │   └── ProtectedRoute/
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Marketplace/
│   │   │   ├── ProductDetails/
│   │   │   ├── SellProduct/
│   │   │   ├── MyListings/
│   │   │   ├── Wishlist/
│   │   │   ├── Login/
│   │   │   ├── Register/
│   │   │   ├── Profile/
│   │   │   └── Admin/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── uploads/          # temporary Multer storage (not committed)
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json   # optional monorepo scripts
```

---

## Setup & Development

### Prerequisites

- **Node.js** ≥ 18 (LTS)
- **npm** (comes with Node) or **pnpm** if you prefer it
- **MongoDB** instance (local or Atlas)
- **Cloudinary** account for image storage
- **Git**

### Backend

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   # or pnpm install
   ```
3. Create a `.env` file based on `.env.example` and fill in the values (MongoDB URI, JWT secret, Cloudinary credentials, email OTP service, etc.).
4. Run the development server:
   ```bash
   npm run dev   # script uses nodemon
   ```
   The API will be available at `http://localhost:5000/api`.

### Frontend

1. Open another terminal and go to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   # or pnpm install
   ```
3. Copy `.env.example` to `.env` and set the `VITE_API_BASE_URL` (e.g., `http://localhost:5000/api`).
4. Start the dev server:
   ```bash
   npm run dev
   ```
   The app will be served at `http://localhost:5173`.

---

## Environment Variables

### Backend (`backend/.env.example`)

```
# MongoDB
MONGODB_URI=mongodb://localhost:27017/resell_nitrr

# JWT
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d

# Bcrypt
BCRYPT_SALT_ROUNDS=10

# Cloudinary (replace with your own)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email OTP (example using SendGrid)
EMAIL_FROM=no-reply@resellnitrr.com
SENDGRID_API_KEY=your_sendgrid_key
OTP_EXPIRY_MINUTES=10
```

### Frontend (`frontend/.env.example`)

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

---

## Running the Application

1. Start MongoDB (if running locally).
2. Start the backend (`npm run dev` in `backend`).
3. Start the frontend (`npm run dev` in `frontend`).
4. Open `http://localhost:5173` in your browser.

---

## Testing

- Backend tests live under `backend/tests/` and can be run with `npm test`.
- Frontend uses Jest + React Testing Library (`npm test`).

---

## Deployment

- **Backend**: Deploy to any Node.js‑compatible platform (Render, Railway, Vercel Serverless, etc.). Ensure the environment variables are set securely.
- **Frontend**: Build with `npm run build` (Vite outputs to `dist/`). Host on Netlify, Vercel, or any static‑site CDN.
- **Database**: Use MongoDB Atlas for production.
- **Cloudinary**: Keep the upload preset unsigned for the public client; secure the account with proper CORS settings.

---

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/awesome-feature`).
3. Commit your changes with clear messages.
4. Open a Pull Request targeting `main`.
5. Ensure linting passes (`npm run lint`).

---

## License

MIT © 2026 Resell NITRR team.

