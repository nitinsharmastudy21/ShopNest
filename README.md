# ShopNest

ShopNest is a demo e-commerce application built with the MERN stack: MongoDB, Express, React, and Node.js.

## Features

- Customer registration, login, and profile editing
- Product catalogue and product details
- Shopping cart and demo checkout
- Customer order history
- Admin product, customer, and order management
- Admin dashboard with basic store statistics

> Checkout is for demonstration only. It does not charge a payment method. Order confirmation email is not enabled.

## Requirements

- Node.js and npm
- MongoDB connection string (local MongoDB or MongoDB Atlas)

## Setup

1. Install the project dependencies from the repository root:

   ```bash
   npm install
   ```

2. Create `backend/.env` and set your own values:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_long_random_secret
   ADMIN_SIGNUP_CODE=your_private_admin_signup_code
   ```

   Keep this file private. Do not commit credentials or share them publicly. `ADMIN_SIGNUP_CODE` is required to register an admin account.

3. Start the frontend and backend from the repository root:

   ```bash
   npm run dev
   ```

   - Frontend: <http://localhost:3000>
   - Backend: <http://localhost:5000>

## Other commands

Run the frontend production build:

```bash
npm run build
```

Start only the backend:

```bash
npm run dev:server
```

Start only the frontend:

```bash
npm run dev:client
```

## API routes

- `/api/auth` — customer/admin registration, login, profile, and customer listing
- `/api/products` — product catalogue and admin product management
- `/api/orders` — checkout, customer order history, and admin order management
- `/api/analytics` — admin dashboard statistics

## Notes

- The frontend currently calls the backend at `http://localhost:5000`.
- Do not use demo checkout as a real payment system.
- Configure strong, unique secrets and restrict admin signup appropriately before any public deployment.
