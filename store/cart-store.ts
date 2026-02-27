"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { CartState } from "@/types/cart";

const createItemKey = (cakeId: string, flavor: string, sizeLabel: string) =>
  `${cakeId}-${flavor}-${sizeLabel}`;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const key = createItemKey(item.cakeId, item.flavor, item.size.label);
          const existing = state.items.find((cartItem) => cartItem.key === key);

          if (existing) {
            return {
              items: state.items.map((cartItem) =>
                cartItem.key === key
                  ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                  : cartItem,
              ),
            };
          }

          return {
            items: [...state.items, { ...item, key }],
          };
        }),
      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        })),
      updateQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.max(1, Math.floor(quantity)) }
              : item,
          ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "sugarbliss-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
