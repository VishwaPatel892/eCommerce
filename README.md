# ShopEase — Full-Stack E-Commerce Store (Next.js)

A beginner-friendly full-stack E-Commerce web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **MongoDB (Mongoose)**, **Auth.js**, **Zustand**, **React Hook Form**, and **Zod**.

## Features Completed (Phases 1–10)

1. **Project Setup & Folder Structure** — Clean `src/` organization (`app/`, `components/`, `lib/`, `models/`, `store/`, `types/`).
2. **Navbar, Footer & Layouts** — Responsive Navbar with mobile menu, active route highlight, and shared Root Layout.
3. **Home, Products & Product Details** — Hero banner, category filter, live search, and dynamic `/products/[id]` pages.
4. **MongoDB & Product APIs** — Cached Mongoose connection, `Product` schema, `/api/products` CRUD, and `/api/products/seed`.
5. **Authentication (Auth.js + bcrypt)** — Login (`/login`), Registration (`/register`), `USER` & `ADMIN` roles, and protected `/profile`.
6. **Cart & Wishlist (Zustand)** — Persistent `localStorage` stores for `/cart` and `/wishlist`.
7. **Checkout & Orders** — Protected `/checkout` form, server-side total calculation, `Order` model, and `/orders` history.
8. **Admin Dashboard** — Protected `/admin` page for `ADMIN` users to add, edit, and delete products.
9. **Reviews & Order Management** — Customer product reviews (`/api/reviews`) and Admin order status updates (`/api/admin/orders`).
10. **Testing & Deployment** — Unit tests (`npm test`), ESLint, production build verification, and Vercel deployment guide.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` from `.env.example`:
   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/ecommerce_next
   AUTH_SECRET=your_random_secret_string
   AUTH_URL=http://localhost:3000
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Seed sample products (optional, once MongoDB is connected):
   ```bash
   curl -X POST http://localhost:3000/api/products/seed
   ```

## Testing

Run all checks locally:
```bash
npm run lint
npm test
npm run build
```

## Deploying to Vercel

1. Push your repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Add the Environment Variables in Vercel Project Settings:
   - `MONGODB_URI` (from MongoDB Atlas)
   - `AUTH_SECRET` (generate with `openssl rand -base64 32`)
   - `AUTH_URL` (your Vercel deployment URL, e.g. `https://your-app.vercel.app`)
4. Click **Deploy**.
