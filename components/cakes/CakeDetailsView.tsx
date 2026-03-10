"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { Cake, CakeSize } from "@/types/cake";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { PriceTag } from "@/components/ui/PriceTag";
import { RatingStars } from "@/components/ui/RatingStars";
import { useCartStore } from "@/store/cart-store";
import { CakeCard } from "@/components/cakes/CakeCard";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useCakes } from "@/hooks/use-cakes";

type CakeDetailsViewProps = {
  cake: Cake;
};

export function CakeDetailsView({ cake }: CakeDetailsViewProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { cakes } = useCakes();

  const [activeImage, setActiveImage] = useState(cake.gallery[0] ?? cake.image);
  const [selectedFlavor, setSelectedFlavor] = useState(cake.flavors[0]);
  const [selectedSize, setSelectedSize] = useState<CakeSize>(cake.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const totalPrice = useMemo(
    () => selectedSize.price * quantity,
    [selectedSize.price, quantity],
  );
  const related = cakes.filter(
    (item) => item.category === cake.category && item.id !== cake.id,
  );

  return (
    <SectionContainer className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[hsl(var(--secondary))]">
            <Image
              src={activeImage}
              alt={`${cake.name} main preview`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {cake.gallery.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(image)}
                className={`relative aspect-square overflow-hidden rounded-xl border ${
                  activeImage === image
                    ? "border-[hsl(var(--primary))]"
                    : "border-[hsl(var(--foreground)/0.2)]"
                }`}
              >
                <Image
                  src={image}
                  alt={`${cake.name} gallery ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-sm tracking-wide text-[hsl(var(--primary))] uppercase">
            {cake.category}
          </p>
          <h1 className="font-serif text-4xl text-[hsl(var(--foreground))]">
            {cake.name}
          </h1>
          <p className="text-[hsl(var(--foreground)/0.8)]">
            {cake.description}
          </p>
          <div className="flex items-center gap-2">
            <RatingStars rating={cake.rating} size="md" />
            <span className="text-xs text-[hsl(var(--foreground)/0.7)]">
              {cake.rating.toFixed(1)} / 5
            </span>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-[hsl(var(--primary))] uppercase">
              Flavor
            </h2>
            <div className="flex flex-wrap gap-2">
              {cake.flavors.map((flavor) => (
                <button
                  key={flavor}
                  type="button"
                  onClick={() => setSelectedFlavor(flavor)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    selectedFlavor === flavor
                      ? "bg-[hsl(var(--blush))] text-[hsl(var(--foreground))]"
                      : "bg-white text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))]"
                  }`}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-[hsl(var(--primary))] uppercase">
              Size
            </h2>
            <div className="grid gap-3">
              {cake.sizes.map((size) => (
                <button
                  key={size.label}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                    selectedSize.label === size.label
                      ? "border-[hsl(var(--primary))] bg-[hsl(var(--secondary))]"
                      : "border-[hsl(var(--foreground)/0.2)] bg-white"
                  }`}
                >
                  <span className="text-sm text-[hsl(var(--foreground))]">
                    {size.label} ({size.servings} servings)
                  </span>
                  <PriceTag price={size.price} />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
            <PriceTag price={totalPrice} className="text-base" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              onClick={() =>
                addItem({
                  cakeId: cake.id,
                  name: cake.name,
                  image: cake.image,
                  flavor: selectedFlavor,
                  size: selectedSize,
                  quantity,
                })
              }
            >
              Add to Cart
            </Button>
            <Button href="/checkout" variant="outline">
              Order Now
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-3xl text-[hsl(var(--foreground))]">
            Related Cakes
          </h2>
          <Link
            href="/cakes"
            className="text-sm font-semibold text-[hsl(var(--primary))]"
          >
            View all cakes
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.slice(0, 3).map((item) => (
            <CakeCard key={item.id} cake={item} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
