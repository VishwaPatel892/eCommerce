import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ProductList from "@/components/ProductList";
import { getAllProducts } from "@/lib/products";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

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

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Collections Hero Banner */}
      <div className="mb-6 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E8DDD0] bg-[#E8D8C6] md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-8 sm:px-10">
          <h1 className="font-serif-luxury text-3xl font-semibold text-[#2C221E] sm:text-4xl">
            Our Collections
          </h1>
          <p className="mt-2 text-sm text-[#6B5B50]">
            Discover pieces that speak elegance.
          </p>
        </div>

        <div className="relative min-h-[160px]">
          <Image
            src="/images/jewellery/ring-box-banner.jpg"
            alt="AURELLE Ring Box"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Breadcrumb */}
      <p className="mb-6 text-xs text-[#7A6A5E]">
        <Link href="/" className="hover:text-[#6E4E37]">
          Home
        </Link>{" "}
        &gt; <span className="font-medium text-[#2C221E]">Shop</span>
      </p>

      <Suspense
        fallback={<p className="text-sm text-[#7A6A5E]">Loading jewels...</p>}
      >
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
