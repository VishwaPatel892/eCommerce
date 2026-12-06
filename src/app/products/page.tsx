import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import ProductList from "@/components/ProductList";
import { getAllProducts } from "@/lib/products";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; collection?: string }>;
}

async function ProductsContent({ searchParams }: ProductsPageProps) {
  await connection();
  const params = await searchParams;
  const initialCategory = params.category || "All Jewellery";
  const initialCollection = params.collection || "";
  const products = await getAllProducts();

  return (
    <>
      {/* Editorial Shop Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E7DDD2] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-[#7A6A5E]">
            <Link href="/" className="hover:text-[#B89565]">
              Home
            </Link>{" "}
            / <span className="font-medium text-[#30251F]">Shop</span>
          </p>
          <h1 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#30251F] sm:text-5xl">
            Discover Our Jewellery
          </h1>
          <p className="mt-2 text-sm text-[#6B5B50]">
            Timeless designs, crafted to become part of your story.
          </p>
        </div>

        <span className="w-fit rounded-full border border-[#E7DDD2] bg-[#FFFCF8] px-4 py-1.5 text-xs font-semibold text-[#30251F]">
          {products.length} Pieces Available
        </span>
      </div>

      <ProductList
        products={products}
        initialCategory={initialCategory}
        initialCollection={initialCollection}
      />
    </>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <p className="text-sm text-[#7A6A5E]">Loading jewellery catalog...</p>
        }
      >
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
