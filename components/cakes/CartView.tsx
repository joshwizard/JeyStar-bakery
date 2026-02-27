"use client";

import Image from "next/image";
import Link from "next/link";

import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { PriceTag } from "@/components/ui/PriceTag";
import { formatCurrency } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";

const deliveryFee = 500;

export function CartView() {
  const { items, removeItem, updateQuantity } = useCartStore((state) => state);

  const subtotal = items.reduce(
    (total, item) => total + item.size.price * item.quantity,
    0,
  );
  const total = subtotal + (items.length > 0 ? deliveryFee : 0);

  if (!items.length) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-dashed border-[hsl(var(--foreground)/0.3)] bg-[hsl(var(--secondary))] p-10 text-center">
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Your cart is empty
        </h1>
        <p className="text-[hsl(var(--foreground)/0.7)]">
          Pick your favorite cake and start your sweet order.
        </p>
        <Link
          href="/cakes"
          className="glow-button inline-flex rounded-2xl bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--foreground))]"
        >
          Browse Cakes
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <section className="space-y-4">
        {items.map((item) => (
          <article
            key={item.key}
            className="grid gap-4 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-4 sm:grid-cols-[120px_1fr]"
          >
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="140px"
                className="object-cover"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl text-[hsl(var(--foreground))]">
                    {item.name}
                  </h2>
                  <p className="text-sm text-[hsl(var(--foreground)/0.7)]">
                    {item.flavor} • {item.size.label}
                  </p>
                </div>
                <PriceTag price={item.size.price * item.quantity} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <QuantitySelector
                  quantity={item.quantity}
                  onChange={(nextQuantity) =>
                    updateQuantity(item.key, nextQuantity)
                  }
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.key)}
                  className="text-sm font-semibold text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <aside className="h-fit rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-5 shadow-sm">
        <h2 className="font-serif text-2xl text-[hsl(var(--foreground))]">
          Order Summary
        </h2>
        <div className="mt-5 space-y-3 text-sm text-[hsl(var(--foreground))]">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Delivery fee</span>
            <span>{formatCurrency(deliveryFee)}</span>
          </div>
          <div className="h-px bg-[hsl(var(--foreground)/0.1)]" />
          <div className="flex items-center justify-between text-base font-semibold text-[hsl(var(--primary))]">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
        <Link
          href="/checkout"
          className="glow-button mt-6 inline-flex w-full justify-center rounded-2xl bg-[hsl(var(--primary))] px-5 py-3 text-sm font-semibold text-[hsl(var(--foreground))]"
        >
          Proceed to Checkout
        </Link>
      </aside>
    </div>
  );
}
