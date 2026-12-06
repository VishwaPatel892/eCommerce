"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "@/types";

interface AddItemOptions {
  quantity?: number;
  metal?: string;
  size?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, options?: AddItemOptions) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

// Zustand store for Shopping Cart persisted in localStorage.
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Add a product to the cart, or increase its quantity if already added
      addItem: (product, options) => {
        const currentItems = get().items;
        const addQty = options?.quantity ?? 1;
        const chosenMetal = options?.metal ?? product.metal ?? "Gold";
        const chosenSize = options?.size ?? "M";

        const existingItem = currentItems.find(
          (item) => item.productId === product._id
        );

        if (existingItem) {
          const updatedItems = currentItems.map((item) => {
            if (item.productId === product._id) {
              return {
                ...item,
                quantity: item.quantity + addQty,
                metal: chosenMetal,
                size: chosenSize,
              };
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
            quantity: addQty,
            metal: chosenMetal,
            size: chosenSize,
          };
          set({ items: [...currentItems, newItem] });
        }
      },

      removeItem: (productId) => {
        set({
          items: get().items.filter((item) => item.productId !== productId),
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set({
          items: get().items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: "shopease-cart",
    }
  )
);
