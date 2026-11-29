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

3. Optionally create `frontend/.env` for local development:

   ```env
   REACT_APP_API_URL=http://localhost:5000
   ```

   The frontend uses this value as its API base URL. If it is unset, it defaults to `http://localhost:5000`.

4. Start the frontend and backend from the repository root:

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

## Deploying to Render

Deploy the backend and frontend as separate Render services.

### Backend web service

- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:** `MONGO_URI`, `JWT_SECRET`, `ADMIN_SIGNUP_CODE`

After creating the frontend Static Site, set `CLIENT_URL` on the backend to the Static Site URL and redeploy the backend.

### Frontend Static Site

- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `build`
- **Environment Variable:** `REACT_APP_API_URL` set to the backend service URL (for example, `https://shopnest-api.onrender.com`)

The frontend API URL is read at build time, so redeploy the Static Site after changing `REACT_APP_API_URL`.

## Notes

- Do not use demo checkout as a real payment system.
- Configure strong, unique secrets and restrict admin signup appropriately before any public deployment.
