"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { OrderState } from "@/types/order";

const createOrderId = () =>
  `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => {
        const id = createOrderId();
        set((state) => ({
          orders: [
            {
              ...order,
              id,
              createdAt: new Date().toISOString(),
            },
            ...state.orders,
          ],
        }));
        return id;
      },
    }),
    {
      name: "sugarbliss-orders",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
