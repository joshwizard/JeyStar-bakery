"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { getApiUrl } from "@/lib/api-client";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { siteConfig } from "@/lib/constants";
import { useAuthStore } from "@/store/auth-store";

const deliveryFee = 500;

export function CheckoutForm() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const currentUser = useAuthStore((state) => state.currentUser);
  const token = useAuthStore((state) => state.token);
  const [feedback, setFeedback] = useState<string | null>(null);
  const subtotal = useMemo(
    () =>
      items.reduce((total, item) => total + item.size.price * item.quantity, 0),
    [items],
  );
  const total = subtotal + (items.length ? deliveryFee : 0);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!currentUser) {
      return;
    }

    if (!items.length) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const deliveryDate = String(formData.get("deliveryDate") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const instructions = String(formData.get("instructions") || "").trim();

    if (!firstName || !lastName || !phone || !deliveryDate || !location) {
      return;
    }

    const response = await fetch(getApiUrl("/orders"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        customerName: `${firstName} ${lastName}`.trim(),
        phone,
        deliveryDate,
        location,
        instructions,
        items,
        subtotal,
        deliveryFee: items.length ? deliveryFee : 0,
        total,
      }),
    });

    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setFeedback(data.message ?? "Failed to place order.");
      return;
    }

    setFeedback("Order placed successfully.");
    clearCart();
    event.currentTarget.reset();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <form
        className="space-y-5 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-5"
        onSubmit={handleSubmit}
      >
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Checkout
        </h1>
        {!currentUser ? (
          <div className="rounded-xl border border-[hsl(var(--accent)/0.5)] bg-[hsl(var(--blush))] p-3 text-sm text-[hsl(var(--foreground))]">
            Please{" "}
            <Link href="/login" className="font-semibold underline">
              login with your email
            </Link>{" "}
            to place an order.
          </div>
        ) : null}
        {feedback ? (
          <p className="rounded-xl border border-[hsl(var(--foreground)/0.2)] bg-white px-3 py-2 text-sm text-[hsl(var(--foreground)/0.8)]">
            {feedback}
          </p>
        ) : null}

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
            value={currentUser?.email ?? ""}
            readOnly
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
              value="M-Pesa"
              defaultChecked
              className="accent-[hsl(var(--primary))]"
            />
            M-Pesa (placeholder)
          </label>
        </fieldset>

        <button
          type="submit"
          disabled={!currentUser || items.length === 0}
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
