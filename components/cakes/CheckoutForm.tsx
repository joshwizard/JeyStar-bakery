"use client";

import { useMemo } from "react";

import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { siteConfig } from "@/lib/constants";

const deliveryFee = 500;

export function CheckoutForm() {
  const items = useCartStore((state) => state.items);
  const subtotal = useMemo(
    () =>
      items.reduce((total, item) => total + item.size.price * item.quantity, 0),
    [items],
  );
  const total = subtotal + (items.length ? deliveryFee : 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <form className="space-y-5 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-5">
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Checkout
        </h1>

        <div className="grid gap-4 md:grid-cols-2">
          <Input id="firstName" label="First name" name="firstName" required />
          <Input id="lastName" label="Last name" name="lastName" required />
          <Input
            id="phone"
            label="Phone Number"
            name="phone"
            placeholder="+254..."
            required
          />
          <Input
            id="email"
            label="Email Address"
            name="email"
            type="email"
            required
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            id="deliveryDate"
            label="Delivery date"
            name="deliveryDate"
            type="date"
            required
          />
          <label className="flex flex-col gap-2 text-sm text-[hsl(var(--foreground))]">
            <span className="font-medium">Delivery location (Nairobi)</span>
            <select
              name="location"
              className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-[hsl(var(--secondary))] px-4 py-3 outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.3)]"
              required
            >
              <option value="">Select area</option>
              {siteConfig.deliveryAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-2 text-sm text-[hsl(var(--foreground))]">
          <span className="font-medium">Special instructions</span>
          <textarea
            name="instructions"
            rows={4}
            placeholder="Message on cake, color preferences, allergens..."
            className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-[hsl(var(--secondary))] px-4 py-3 outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.3)]"
          />
        </label>

        <fieldset className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-4">
          <legend className="px-2 text-sm font-semibold text-[hsl(var(--primary))]">
            Payment Method
          </legend>
          <label className="flex items-center gap-2 text-sm text-[hsl(var(--foreground))]">
            <input
              type="radio"
              name="payment"
              defaultChecked
              className="accent-[hsl(var(--primary))]"
            />
            M-Pesa (placeholder)
          </label>
        </fieldset>

        <button
          type="submit"
          className="glow-button w-full rounded-2xl bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--foreground))] transition hover:brightness-105"
        >
          Place Order
        </button>
      </form>

      <aside className="h-fit rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-5">
        <h2 className="font-serif text-2xl text-[hsl(var(--foreground))]">
          Order Summary
        </h2>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li
              key={item.key}
              className="flex items-start justify-between gap-3 text-sm"
            >
              <span className="text-[hsl(var(--foreground))]">
                {item.name} ({item.size.label}) x {item.quantity}
              </span>
              <span className="font-semibold text-[hsl(var(--primary))]">
                {formatCurrency(item.size.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>{formatCurrency(items.length ? deliveryFee : 0)}</span>
          </div>
          <div className="flex justify-between border-t border-[hsl(var(--foreground)/0.1)] pt-2 font-semibold text-[hsl(var(--primary))]">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
