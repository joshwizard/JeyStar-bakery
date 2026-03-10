"use client";

import { useMemo, useState } from "react";

import { cakeCategories } from "@/data/cakes";
import { CakeCard } from "@/components/cakes/CakeCard";
import { Input } from "@/components/ui/Input";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useCakes } from "@/hooks/use-cakes";

type SortOption = "low-high" | "high-low";

export function CakesCatalog() {
  const { cakes } = useCakes();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("low-high");

  const availableCategories = useMemo(() => {
    const categories = new Set<string>(cakeCategories);
    cakes.forEach((cake) => categories.add(cake.category));
    return ["All", ...categories];
  }, [cakes]);

  const filteredCakes = useMemo(() => {
    const queryValue = query.toLowerCase().trim();

    const result = cakes
      .filter((cake) =>
        activeCategory === "All" ? true : cake.category === activeCategory,
      )
      .filter((cake) =>
        queryValue.length
          ? cake.name.toLowerCase().includes(queryValue) ||
            cake.description.toLowerCase().includes(queryValue)
          : true,
      )
      .sort((a, b) => {
        const aPrice = a.sizes[0].price;
        const bPrice = b.sizes[0].price;
        return sortBy === "low-high" ? aPrice - bPrice : bPrice - aPrice;
      });

    return result;
  }, [activeCategory, cakes, query, sortBy]);

  return (
    <SectionContainer className="space-y-8">
      <div className="space-y-3">
        <span className="inline-flex rounded-full bg-[hsl(var(--blush))] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[hsl(var(--foreground))]">
          Our cake collection
        </span>
        <h1 className="font-serif text-4xl text-[hsl(var(--foreground))]">
          Shop cakes in Nairobi
        </h1>
        <p className="max-w-3xl text-sm text-[hsl(var(--foreground)/0.8)] sm:text-base">
          Explore handcrafted celebration cakes with premium finishes for birthdays, weddings,
          graduations, and all your sweetest moments.
        </p>
      </div>

      <div className="grid gap-4 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-4 md:grid-cols-[2fr_1fr]">
        <Input
          id="cake-search"
          label="Search cakes"
          placeholder="Search by cake name or style"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <label className="flex flex-col gap-2 text-sm text-[hsl(var(--foreground))]">
          <span className="font-medium">Sort by</span>
          <select
            className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-[hsl(var(--secondary))] px-4 py-3 outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.3)]"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortOption)}
          >
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {availableCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              activeCategory === category
                ? "bg-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
                : "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground)/0.9)] hover:bg-[hsl(var(--blush))]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCakes.map((cake) => (
          <CakeCard key={cake.id} cake={cake} />
        ))}
      </div>
    </SectionContainer>
  );
}
