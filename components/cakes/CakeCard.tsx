"use client";

import Image from "next/image";
import Link from "next/link";

import type { Cake } from "@/types/cake";
import { PriceTag } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { RatingStars } from "@/components/ui/RatingStars";
import { useCartStore } from "@/store/cart-store";

type CakeCardProps = {
  cake: Cake;
};

export function CakeCard({ cake }: CakeCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const minimumPrice = cake.sizes[0]?.price ?? 0;

  return (
    <article className="overflow-hidden rounded-2xl border border-[hsl(var(--foreground)/0.1)] bg-[hsl(var(--secondary))] shadow-[0_18px_40px_hsl(var(--foreground)/0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_hsl(var(--foreground)/0.26)]">
      <Link href={`/cakes/${cake.id}`} className="block">
        <div className="relative aspect-[4/3]">
          <Image
            src={cake.image}
            alt={cake.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      </Link>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center rounded-full bg-[hsl(var(--blush))] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-[hsl(var(--foreground))]">
              {cake.category}
            </p>
            <h3 className="mt-1 font-serif text-xl text-[hsl(var(--foreground))]">
              {cake.name}
            </h3>
          </div>
          <PriceTag price={minimumPrice} />
        </div>

        <p className="line-clamp-2 text-sm text-[hsl(var(--foreground)/0.8)]">
          {cake.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RatingStars rating={cake.rating} size="sm" />
            <span className="text-xs text-[hsl(var(--foreground)/0.6)]">
              {cake.rating.toFixed(1)}
            </span>
          </div>
          <Button
            type="button"
            onClick={() =>
              addItem({
                cakeId: cake.id,
                name: cake.name,
                image: cake.image,
                flavor: cake.flavors[0],
                size: cake.sizes[0],
                quantity: 1,
              })
            }
            className="px-4 py-2 text-xs"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
