"use client";

import { useState } from "react";
import { Product } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductActionsProps {
  product: Product;
}

const metalOptions = ["Gold", "Rose Gold", "Platinum"];
const sizeOptions = ["XS", "S", "M", "L", "XL"];

export default function ProductActions({ product }: ProductActionsProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistItems = useWishlistStore((state) => state.items);

  const [selectedMetal, setSelectedMetal] = useState(product.metal || "Gold");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");

  const isInStock = product.stock > 0;
  const isSaved = wishlistItems.some((item) => item._id === product._id);

  function handleAddToBag() {
    addItem(product, {
      quantity,
      metal: selectedMetal,
      size: selectedSize,
    });
    setAddedMessage("Added to your bag!");
    setTimeout(() => setAddedMessage(""), 2500);
  }

  return (
    <div className="mt-5 space-y-5">
      {/* Metal Selector */}
      <div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#2C221E]">Metal</span>
          <span className="text-[#7A6A5E]">18K Hallmarked</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {metalOptions.map((metal) => (
            <button
              key={metal}
              type="button"
              onClick={() => setSelectedMetal(metal)}
              className={
                selectedMetal === metal
                  ? "rounded-lg border border-[#6E4E37] bg-[#6E4E37] px-3.5 py-1.5 text-xs font-semibold text-white"
                  : "rounded-lg border border-[#D8CBB8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4A3B32] hover:bg-[#EFE6DA]"
              }
            >
              {metal}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div>
        <span className="block text-xs font-semibold text-[#2C221E]">
          Ring / Fit Size
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {sizeOptions.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={
                selectedSize === size
                  ? "h-9 w-10 rounded-full border border-[#6E4E37] bg-[#6E4E37] text-xs font-semibold text-white"
                  : "h-9 w-10 rounded-full border border-[#D8CBB8] bg-white text-xs font-medium text-[#4A3B32] hover:bg-[#EFE6DA]"
              }
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <span className="block text-xs font-semibold text-[#2C221E]">
          Quantity
        </span>
        <div className="mt-2 inline-flex items-center gap-4 rounded-lg border border-[#D8CBB8] bg-white px-3 py-1.5">
          <button
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="text-base font-semibold text-[#4A3B32] hover:text-[#6E4E37]"
          >
            -
          </button>
          <span className="w-5 text-center text-sm font-semibold text-[#2C221E]">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            className="text-base font-semibold text-[#4A3B32] hover:text-[#6E4E37]"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Bag + Add to Wishlist */}
      <div className="space-y-2.5 pt-2">
        <button
          type="button"
          onClick={handleAddToBag}
          disabled={!isInStock}
          className="w-full rounded-xl bg-[#6E4E37] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#593D2A] disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {isInStock ? "Add to Bag" : "Out of Stock"}
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          suppressHydrationWarning
          className="w-full rounded-xl border border-[#D8CBB8] bg-white px-5 py-3 text-sm font-semibold text-[#2C221E] transition-colors hover:bg-[#EFE6DA]"
        >
          {isSaved ? "♥ Saved in Wishlist" : "♡ Add to Wishlist"}
        </button>
      </div>

      {addedMessage && (
        <p className="text-sm font-medium text-green-700">{addedMessage}</p>
      )}
    </div>
  );
}
