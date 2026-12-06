import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import ProductActions from "@/components/ProductActions";
import ProductReviews from "@/components/ProductReviews";
import { getProductById } from "@/lib/products";

interface ProductDetailsPageProps {
  params: Promise<{ id: string }>;
}

// Helper Server Component that reads params inside a Suspense boundary
async function ProductDetailsContent({ params }: ProductDetailsPageProps) {
  await connection();
  const { id } = await params;

  // Find the matching product by its _id from MongoDB (or fallback)
  const product = await getProductById(id);

  // Show the built-in Next.js 404 page if the product does not exist
  if (!product) {
    notFound();
  }

  const isInStock = product.stock > 0;

  return (
    <>
      <div className="mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs md:grid-cols-2 md:p-8">
      {/* Product Image */}
      <div className="overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={400}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col">
        <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {product.category}
        </span>

        <h1 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
          {product.name}
        </h1>

        <p className="mt-2 text-2xl font-bold text-blue-600">
          ${product.price.toFixed(2)}
        </p>

        <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
          <span>
            Rating: {product.rating ?? 0} / 5 ({product.numReviews ?? 0} reviews)
          </span>
          <span
            className={
              isInStock
                ? "font-medium text-green-600"
                : "font-medium text-red-600"
            }
          >
            {isInStock ? `In Stock (${product.stock} left)` : "Out of Stock"}
          </span>
        </div>

        <p className="mt-5 leading-relaxed text-gray-700">
          {product.description}
        </p>

        {/* Action Buttons connected to Zustand Cart & Wishlist stores */}
        <ProductActions product={product} />
      </div>
    </div>

    {/* Customer Reviews Section */}
    <ProductReviews productId={product._id} />
    </>
  );
}

// Dynamic Route: /products/[id]
// Next.js passes the URL segment [id] inside params.
export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        href="/products"
        className="inline-block text-sm font-medium text-blue-600 hover:underline"
      >
        &larr; Back to Products
      </Link>

      <Suspense
        fallback={
          <p className="mt-6 text-gray-500">Loading product details...</p>
        }
      >
        <ProductDetailsContent params={params} />
      </Suspense>
    </section>
  );
}
