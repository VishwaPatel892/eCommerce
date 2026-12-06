import { Suspense } from "react";
import { connection } from "next/server";
import ProductList from "@/components/ProductList";
import { getAllProducts } from "@/lib/products";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

// Helper Server Component to read URL searchParams and fetch products inside Suspense
async function ProductsContent({ searchParams }: ProductsPageProps) {
  await connection();
  const params = await searchParams;
  const initialCategory = params.category || "All";
  const products = await getAllProducts();

  return (
    <ProductList
      products={products}
      initialCategory={initialCategory}
    />
  );
}

// ProductsPage displays all products with search and category filtering.
export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="mt-1 text-gray-600">
          Browse our collection or filter by category and name.
        </p>
      </div>

      <Suspense fallback={<p className="text-gray-500">Loading products...</p>}>
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
