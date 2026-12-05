"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types";

interface WishlistStore {
  items: Product[];
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

// Zustand store for Wishlist.
// persist() saves the wishlist in localStorage so it survives page refreshes.
export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Add the product if missing, or remove it if already in the wishlist
      toggleWishlist: (product) => {
        const currentItems = get().items;
        const exists = currentItems.some((item) => item._id === product._id);

        if (exists) {
          set({
            items: currentItems.filter((item) => item._id !== product._id),
          });
        } else {
          set({ items: [...currentItems, product] });
        }
      },

      // Remove a product from the wishlist
      removeFromWishlist: (productId) => {
        set({
          items: get().items.filter((item) => item._id !== productId),
        });
      },

      // Check whether a product is currently saved in the wishlist
      isInWishlist: (productId) => {
        return get().items.some((item) => item._id === productId);
      },
    }),
    {
      name: "shopease-wishlist",
    }
  )
);
