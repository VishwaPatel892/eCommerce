"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "@/types";

interface CartStore {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

// Zustand store for Shopping Cart.
// persist() automatically saves and loads the cart from browser localStorage.
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Add a product to the cart, or increase its quantity if already added
      addItem: (product) => {
        const currentItems = get().items;
        const existingItem = currentItems.find(
          (item) => item.productId === product._id
        );

        if (existingItem) {
          const updatedItems = currentItems.map((item) => {
            if (item.productId === product._id) {
              return { ...item, quantity: item.quantity + 1 };
            }
            return item;
          });
          set({ items: updatedItems });
        } else {
          const newItem: CartItem = {
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          };
          set({ items: [...currentItems, newItem] });
        }
      },

      // Remove a product completely from the cart
      removeItem: (productId) => {
        const updatedItems = get().items.filter(
          (item) => item.productId !== productId
        );
        set({ items: updatedItems });
      },

      // Update the quantity of a product (removes it if quantity becomes 0 or less)
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const updatedItems = get().items.map((item) => {
          if (item.productId === productId) {
            return { ...item, quantity };
          }
          return item;
        });

        set({ items: updatedItems });
      },

      // Empty the entire cart (used after checkout or when clicking Clear Cart)
      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: "shopease-cart",
    }
  )
);
