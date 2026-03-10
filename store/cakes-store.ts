"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Cake } from "@/types/cake";

type CakesState = {
  customCakes: Cake[];
  addCake: (cake: Omit<Cake, "id"> & { id?: string }) => string;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

export const useCakesStore = create<CakesState>()(
  persist(
    (set, get) => ({
      customCakes: [],
      addCake: (cake) => {
        const baseId = cake.id?.trim() || slugify(cake.name);
        let id = baseId || `cake-${Date.now()}`;
        const existingIds = new Set(get().customCakes.map((item) => item.id));
        let counter = 1;
        while (existingIds.has(id)) {
          id = `${baseId}-${counter}`;
          counter += 1;
        }

        set((state) => ({
          customCakes: [...state.customCakes, { ...cake, id }],
        }));

        return id;
      },
    }),
    {
      name: "sugarbliss-custom-cakes",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
