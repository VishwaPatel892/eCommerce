"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

// WishlistPage displays products saved by the user in localStorage via Zustand.
export default function WishlistPage() {
  const wishlistItems = useWishlistStore((state) => state.items);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const addItemToCart = useCartStore((state) => state.addItem);

  function handleMoveToCart(productId: string) {
    const product = wishlistItems.find((item) => item._id === productId);
    if (!product) return;

    addItemToCart(product);
    removeFromWishlist(productId);
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
      <p className="mt-1 text-sm text-gray-600">
        Products you saved for later.
      </p>

      {wishlistItems.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-xs">
          <p className="text-gray-600">Your wishlist is empty.</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistItems.map((product) => (
            <div
              key={product._id}
              className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs"
            >
              <Link href={`/products/${product._id}`} className="bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="h-44 w-full object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <Link
                  href={`/products/${product._id}`}
                  className="font-semibold text-gray-900 hover:text-blue-600"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-lg font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </p>

                <div className="mt-auto flex gap-2 pt-4">
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => handleMoveToCart(product._id)}
                    className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:bg-gray-300"
                  >
                    {product.stock > 0 ? "Move to Cart" : "Out of Stock"}
                  </button>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product._id)}
                    className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100"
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
