"use client";

import { useEffect, useState } from "react";

import { cakes as defaultCakes } from "@/data/cakes";
import { getApiUrl } from "@/lib/api-client";
import type { Cake } from "@/types/cake";

export function useCakes() {
  const [cakes, setCakes] = useState<Cake[]>(defaultCakes);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(getApiUrl("/cakes"));
        const data = (await response.json()) as { cakes?: Cake[] };
        if (response.ok) {
          setCakes([...defaultCakes, ...(data.cakes ?? [])]);
        }
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  return { cakes, loading };
}
