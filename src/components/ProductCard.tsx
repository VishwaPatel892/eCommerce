"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatINR } from "@/lib/formatPrice";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductCardProps {
  product: Product;
}

// Reusable luxury jewellery card with wishlist heart toggle.
export default function ProductCard({ product }: ProductCardProps) {
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistItems = useWishlistStore((state) => state.items);
  const isSaved = wishlistItems.some((item) => item._id === product._id);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md">
      {/* Wishlist Heart Button */}
      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        aria-label="Toggle wishlist"
        suppressHydrationWarning
        className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#6E4E37] shadow-xs transition-colors hover:bg-white"
      >
        <svg
          className="h-4 w-4"
          fill={isSaved ? "#6E4E37" : "none"}
          stroke="#6E4E37"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 20.5s-7-4.5-9-8.5C1.5 9 3.5 5.5 7 5.5c2 0 3.5 1 5 2.8 1.5-1.8 3-2.8 5-2.8 3.5 0 5.5 3.5 4 6.5-2 4-9 8.5-9 8.5z"
          />
        </svg>
      </button>

      {/* Product Image */}
      <Link
        href={`/products/${product._id}`}
        className="relative block aspect-square overflow-hidden bg-[#F2E9DD]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/products/${product._id}`}
          className="font-serif-luxury text-lg font-semibold text-[#2C221E] hover:text-[#6E4E37]"
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-bold text-[#2C221E]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-[#9B8B7E] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-[#7A6A5E]">
          <span>
            <span className="text-amber-600">★</span>{" "}
            {(product.rating ?? 4.8).toFixed(1)} ({product.numReviews ?? 0})
          </span>
          <span>{product.metal || "Gold"}</span>
        </div>
      </div>
    </div>
  );
}
