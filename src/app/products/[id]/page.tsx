import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";
import ProductReviews from "@/components/ProductReviews";
import { formatINR } from "@/lib/formatPrice";
import { getProductById } from "@/lib/products";

interface ProductDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function ProductDetailsContent({ params }: ProductDetailsPageProps) {
  await connection();
  const { id } = await params;

  const product = await getProductById(id);
  if (!product) {
    notFound();
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  return (
    <>
      {/* Breadcrumb */}
      <p className="text-xs text-[#7A6A5E]">
        <Link href="/" className="hover:text-[#6E4E37]">
          Home
        </Link>{" "}
        &gt;{" "}
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-[#6E4E37]"
        >
          {product.category}
        </Link>{" "}
        &gt; <span className="font-medium text-[#2C221E]">{product.name}</span>
      </p>

      {/* Main Product Layout */}
      <div className="mt-6 grid grid-cols-1 gap-10 rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs md:grid-cols-2 md:p-8">
        <ProductGallery
          images={product.images || [product.image]}
          name={product.name}
        />

        <div className="flex flex-col">
          <h1 className="font-serif-luxury text-3xl font-semibold text-[#2C221E] sm:text-4xl">
            {product.name}
          </h1>

          {/* Price + Discount */}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-[#2C221E]">
              {formatINR(product.price)}
            </span>

            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-[#9B8B7E] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}

            {discountPercent > 0 && (
              <span className="rounded-full bg-[#EFE5D8] px-2.5 py-0.5 text-xs font-semibold text-[#6E4E37]">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          <p className="mt-2 text-xs text-[#6B5B50]">
            <span className="text-amber-600">★</span>{" "}
            <strong className="text-[#2C221E]">
              {(product.rating ?? 4.8).toFixed(1)}
            </strong>{" "}
            ({product.numReviews ?? 0} reviews) &bull;{" "}
            {product.stock > 0 ? (
              <span className="font-medium text-green-700">
                In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="font-medium text-red-600">Out of Stock</span>
            )}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#5A4B42]">
            {product.description}
          </p>

          <ProductActions product={product} />

          {/* Trust Badges */}
          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#E8DDD0] pt-4 text-center text-[11px] text-[#6B5B50]">
            <div className="rounded-lg bg-[#FAF5EF] p-2">
              Free Shipping Above ₹999
            </div>
            <div className="rounded-lg bg-[#FAF5EF] p-2">
              Lifetime Warranty
            </div>
            <div className="rounded-lg bg-[#FAF5EF] p-2">
              Easy 7-Day Returns
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Summary */}
      <div className="mt-8 rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-6">
        <div className="flex gap-6 border-b border-[#E8DDD0] pb-3 text-sm font-semibold text-[#2C221E]">
          <span>Description</span>
          <span className="text-[#7A6A5E]">Metal: {product.metal || "Gold"}</span>
          <span className="text-[#7A6A5E]">Stone: {product.stone || "Diamond"}</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#5A4B42]">
          {product.description} Crafted with certified materials and delivered in
          AURELLE&apos;s signature keepsake box.
        </p>
      </div>

      {/* Customer Reviews */}
      <ProductReviews productId={product._id} />
    </>
  );
}

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <p className="mt-6 text-sm text-[#7A6A5E]">
            Loading jewel details...
          </p>
        }
      >
        <ProductDetailsContent params={params} />
      </Suspense>
    </section>
  );
}
