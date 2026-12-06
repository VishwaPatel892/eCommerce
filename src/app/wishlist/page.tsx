"use client";

import Image from "next/image";
import Link from "next/link";
import { formatINR } from "@/lib/formatPrice";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export default function WishlistPage() {
  const wishlistItems = useWishlistStore((state) => state.items);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const addItemToCart = useCartStore((state) => state.addItem);

  function handleMoveToBag(productId: string) {
    const product = wishlistItems.find((item) => item._id === productId);
    if (!product) return;

    addItemToCart(product);
    removeFromWishlist(productId);
  }

  function handleClearAll() {
    wishlistItems.forEach((item) => removeFromWishlist(item._id));
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
            My Wishlist
          </h1>
          <p className="mt-1 text-sm text-[#6B5B50]">
            Your curated collection of saved jewels.
          </p>
        </div>

        {wishlistItems.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="text-sm font-medium text-[#6E4E37] hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] p-12 text-center shadow-xs">
          <p className="text-[#6B5B50]">Your wishlist is currently empty.</p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-full bg-[#6E4E37] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistItems.map((product) => (
            <div
              key={product._id}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] shadow-xs"
            >
              <button
                type="button"
                onClick={() => removeFromWishlist(product._id)}
                aria-label="Remove from wishlist"
                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#6E4E37] shadow-xs"
              >
                ♥
              </button>

              <Link
                href={`/products/${product._id}`}
                className="relative aspect-square bg-[#F2E9DD]"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <Link
                  href={`/products/${product._id}`}
                  className="font-serif-luxury text-lg font-semibold text-[#2C221E] hover:text-[#6E4E37]"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-base font-bold text-[#2C221E]">
                  {formatINR(product.price)}
                </p>

                <div className="mt-auto flex gap-2 pt-4">
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => handleMoveToBag(product._id)}
                    className="flex-1 rounded-xl bg-[#6E4E37] px-3 py-2 text-xs font-semibold text-white hover:bg-[#593D2A] disabled:bg-gray-300"
                  >
                    {product.stock > 0 ? "Move to Bag" : "Out of Stock"}
                  </button>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product._id)}
                    className="rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-xs font-medium text-[#4A3B32] hover:bg-[#EFE6DA]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
