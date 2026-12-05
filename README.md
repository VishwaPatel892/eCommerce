# ShopEase — E-Commerce Store (Next.js)

A beginner-friendly full-stack E-Commerce web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **MongoDB (Mongoose)**, **Auth.js**, and **Zustand**.

## Project Folder Structure

```text
src/
├── app/                # Next.js App Router pages, layouts, and API routes
│   ├── api/            # Backend API Route Handlers (e.g. /api/health)
│   ├── globals.css     # Global Tailwind CSS styles
│   ├── layout.tsx      # Root layout wrapping all pages
│   └── page.tsx        # Home page (/)
├── components/         # Reusable UI components (Navbar, Footer, ProductCard)
├── lib/                # Helper functions (MongoDB connection, auth config)
├── models/             # Mongoose schemas and database models
├── store/              # Zustand state management (Cart and Wishlist)
└── types/              # Shared TypeScript interfaces
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your values when needed (starting in Phase 4).

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.
