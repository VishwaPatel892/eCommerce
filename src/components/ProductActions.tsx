"use client";

import { useState } from "react";
import { Product } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductActionsProps {
  product: Product;
}

// Client Component for Add to Cart and Wishlist buttons on the Product Details page.
export default function ProductActions({ product }: ProductActionsProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistItems = useWishlistStore((state) => state.items);

  const [addedMessage, setAddedMessage] = useState("");

  const isInStock = product.stock > 0;
  const isSaved = wishlistItems.some((item) => item._id === product._id);

  function handleAddToCart() {
    addItem(product);
    setAddedMessage("Added to cart!");
    setTimeout(() => setAddedMessage(""), 2000);
  }

  function handleToggleWishlist() {
    toggleWishlist(product);
  }

  return (
    <div className="mt-auto pt-8">
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!isInStock}
          className="flex-1 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {isInStock ? "Add to Cart" : "Out of Stock"}
        </button>

        <button
          type="button"
          onClick={handleToggleWishlist}
          suppressHydrationWarning
          className={
            isSaved
              ? "rounded-lg border border-red-300 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
              : "rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100"
          }
        >
          {isSaved ? "Saved in Wishlist" : "Add to Wishlist"}
        </button>
      </div>

      {addedMessage && (
        <p className="mt-3 text-sm font-medium text-green-600">
          {addedMessage}
        </p>
      )}
    </div>
  );
}
