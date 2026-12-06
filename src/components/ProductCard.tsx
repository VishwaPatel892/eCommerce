"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatINR } from "@/lib/formatPrice";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductCardProps {
  product: Product;
}

// Reusable luxury jewellery card with wishlist heart and quick Add to Cart.
export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistItems = useWishlistStore((state) => state.items);

  const [justAdded, setJustAdded] = useState(false);

  const isSaved = wishlistItems.some((item) => item._id === product._id);
  const isInStock = product.stock > 0;

  function handleQuickAdd() {
    if (!isInStock) return;
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Badge */}
      {product.badge && (
        <span className="absolute top-3 left-3 z-10 rounded-sm bg-[#30251F]/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F8F3ED] uppercase">
          {product.badge}
        </span>
      )}

      {/* Wishlist Heart Button */}
      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        aria-label="Toggle wishlist"
        suppressHydrationWarning
        className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#E7DDD2] bg-[#FFFCF8]/95 text-[#30251F] shadow-xs transition-colors hover:bg-[#E9D8C5]"
      >
        <svg
          className="h-4 w-4"
          fill={isSaved ? "#B89565" : "none"}
          stroke={isSaved ? "#B89565" : "#30251F"}
          strokeWidth={1.7}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 20.5s-7-4.5-9-8.5C1.5 9 3.5 5.5 7 5.5c2 0 3.5 1 5 2.8 1.5-1.8 3-2.8 5-2.8 3.5 0 5.5 3.5 4 6.5-2 4-9 8.5-9 8.5z"
          />
        </svg>
      </button>

      {/* Large Individual Product Photograph */}
      <Link
        href={`/products/${product._id}`}
        className="relative block aspect-square overflow-hidden bg-[#E9D8C5]/40"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-medium tracking-wider text-[#B89565] uppercase">
          {product.category}
        </span>

        <Link
          href={`/products/${product._id}`}
          className="font-serif-luxury mt-1 text-lg font-semibold text-[#30251F] transition-colors hover:text-[#B89565]"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-bold text-[#30251F]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-[#8D7C6E] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={!isInStock}
          className="mt-4 w-full rounded-lg border border-[#30251F] bg-[#30251F] px-3 py-2 text-xs font-semibold tracking-wide text-[#F8F3ED] transition-colors hover:border-[#B89565] hover:bg-[#B89565] disabled:cursor-not-allowed disabled:border-[#E7DDD2] disabled:bg-[#E7DDD2] disabled:text-[#8D7C6E]"
        >
          {!isInStock
            ? "Out of Stock"
            : justAdded
              ? "Added to Cart ✓"
              : "Quick Add to Cart"}
        </button>
      </div>
    </div>
  );
}
