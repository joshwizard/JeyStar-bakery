"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { getApiUrl } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import { useAuthStore } from "@/store/auth-store";
import type { Order } from "@/types/order";

export function MyOrdersView() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const token = useAuthStore((state) => state.token);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser || !token) {
      setOrders([]);
      setLoading(false);
      return;
    }

    const loadOrders = async () => {
      try {
        const response = await fetch(getApiUrl("/orders"), {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = (await response.json()) as { orders?: Order[] };
        if (response.ok) {
          setOrders(data.orders ?? []);
        }
      } finally {
        setLoading(false);
      }
    };

    void loadOrders();
  }, [currentUser, token]);

  if (!currentUser) {
    return (
      <div className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          My orders
        </h1>
        <p className="mt-2 text-sm text-[hsl(var(--foreground)/0.8)]">
          Please login to view your orders.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-flex rounded-2xl bg-[hsl(var(--primary))] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
        >
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          My orders
        </h1>
        <p className="mt-2 text-sm text-[hsl(var(--foreground)/0.8)]">
          Viewing orders for {currentUser.email}
        </p>
      </header>

      {loading ? (
        <div className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6 text-sm text-[hsl(var(--foreground)/0.8)]">
          Loading orders...
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6 text-sm text-[hsl(var(--foreground)/0.8)]">
          You have no orders yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold text-[hsl(var(--foreground))]">
                  Order #{order.id}
                </h2>
                <p className="text-xs text-[hsl(var(--foreground)/0.7)]">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <p className="mt-2 text-sm text-[hsl(var(--foreground)/0.8)]">
                Delivery: {order.deliveryDate} - {order.location}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[hsl(var(--foreground)/0.85)]">
                {order.items.map((item) => (
                  <li key={item.key}>
                    {item.name} ({item.size.label}) x {item.quantity}
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-semibold text-[hsl(var(--primary))]">
                Total: {formatCurrency(order.total)}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
