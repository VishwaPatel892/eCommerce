import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";

const categories = [
  { name: "Electronics", description: "Headphones, keyboards, and gadgets" },
  { name: "Clothing", description: "Everyday shirts, jackets, and apparel" },
  { name: "Accessories", description: "Backpacks, bottles, and essentials" },
  { name: "Home", description: "Desk lamps, mugs, and home gear" },
];

// Async Server Component that loads featured products from MongoDB (or fallback)
async function FeaturedProducts() {
  await connection();
  const products = await getAllProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {featuredProducts.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

// HomePage is a Server Component that renders the hero section,
// category links, and featured products.
export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-14 text-center text-white shadow-sm sm:px-12">
        <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide uppercase">
          New Collection 2026
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          Everything You Need, All in One Place
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-blue-100">
          Explore quality electronics, clothing, accessories, and home essentials
          at student-friendly prices.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/products"
            className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-600 shadow-xs transition-colors hover:bg-blue-50"
          >
            Shop All Products
          </Link>
          <Link
            href="/cart"
            className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            View Cart
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/products?category=${category.name}`}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {category.name}
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                {category.description}
              </p>
              <span className="mt-3 inline-block text-xs font-semibold text-blue-600">
                Browse &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            View All &rarr;
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="mt-6 text-gray-500">Loading featured products...</p>
          }
        >
          <FeaturedProducts />
        </Suspense>
      </section>
    </div>
  );
}
