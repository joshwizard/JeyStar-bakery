"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { cakeCategories } from "@/data/cakes";
import { getApiUrl } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import { useAuthStore } from "@/store/auth-store";
import type { CakeCategory } from "@/types/cake";
import type { Order } from "@/types/order";

const parseCommaValues = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export function AdminPanel() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"add-cake" | "orders">("add-cake");
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalCakesSold: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalOrders: 0,
    uniqueCustomers: 0,
  });
  const [loadingStats, setLoadingStats] = useState(true);

  const isAdmin = currentUser?.role === "admin";

  useEffect(() => {
    if (!isAdmin || !token) {
      setLoadingStats(false);
      return;
    }

    const loadDashboard = async () => {
      setLoadingStats(true);
      try {
        const [statsResponse, ordersResponse] = await Promise.all([
          fetch(getApiUrl("/admin/stats"), {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(getApiUrl("/orders"), {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        const statsData = (await statsResponse.json()) as typeof stats;
        const ordersData = (await ordersResponse.json()) as { orders?: Order[] };

        if (statsResponse.ok) {
          setStats((previous) => ({ ...previous, ...statsData }));
        }
        if (ordersResponse.ok) {
          setOrders(ordersData.orders ?? []);
        }
      } finally {
        setLoadingStats(false);
      }
    };

    void loadDashboard();
  }, [isAdmin, token]);

  if (!isAdmin) {
    return (
      <div className="space-y-4 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Admin panel
        </h1>
        <p className="text-sm text-[hsl(var(--foreground)/0.8)]">
          Admin access is required. Login with an admin account to manage cakes
          and view client orders.
        </p>
        <Link
          href="/login"
          className="inline-flex rounded-2xl bg-[hsl(var(--primary))] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
        >
          Go to login
        </Link>
      </div>
    );
  }

  const handleAddCake = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const category = String(formData.get("category") || "").trim() as CakeCategory;
    const imageUrl = String(formData.get("imageUrl") || "").trim();
    const imageFile = formData.get("imageFile");
    const galleryInput = String(formData.get("gallery") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const flavorsInput = String(formData.get("flavors") || "").trim();
    const sizeLabel = String(formData.get("sizeLabel") || "").trim();
    const servings = String(formData.get("servings") || "").trim();
    const price = Number(formData.get("price"));
    const rating = Number(formData.get("rating"));

    if (
      !name ||
      !category ||
      !description ||
      !flavorsInput ||
      !sizeLabel ||
      !servings ||
      Number.isNaN(price) ||
      price <= 0
    ) {
      setFeedback("Please complete all required fields with valid values.");
      return;
    }

    if (!imageUrl && !(imageFile instanceof File && imageFile.size > 0)) {
      setFeedback("Provide either an image URL or upload an image file.");
      return;
    }

    const payload = new FormData();
    payload.set("name", name);
    payload.set("category", category);
    payload.set("description", description);
    payload.set("flavors", parseCommaValues(flavorsInput).join(", "));
    payload.set("gallery", parseCommaValues(galleryInput).join(", "));
    payload.set("sizeLabel", sizeLabel);
    payload.set("servings", servings);
    payload.set("price", String(Math.floor(price)));
    payload.set(
      "rating",
      String(Number.isNaN(rating) ? 4.5 : Math.min(5, Math.max(1, rating))),
    );
    payload.set("imageUrl", imageUrl);
    if (imageFile instanceof File && imageFile.size > 0) {
      payload.set("imageFile", imageFile);
    }

    const response = await fetch(getApiUrl("/admin/cakes"), {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: payload,
    });
    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setFeedback(data.message ?? "Failed to add cake.");
      return;
    }

    event.currentTarget.reset();
    setFeedback("Cake added successfully.");
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
              Business dashboard
            </h1>
            <p className="text-sm text-[hsl(var(--foreground)/0.8)]">
              Logged in as {currentUser.email}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
          >
            Logout
          </button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-xl border border-[hsl(var(--foreground)/0.14)] bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-[hsl(var(--foreground)/0.65)]">
              Cakes sold
            </p>
            <p className="mt-2 text-2xl font-semibold text-[hsl(var(--foreground))]">
              {loadingStats ? "..." : stats.totalCakesSold}
            </p>
          </article>
          <article className="rounded-xl border border-[hsl(var(--foreground)/0.14)] bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-[hsl(var(--foreground)/0.65)]">
              Pending orders
            </p>
            <p className="mt-2 text-2xl font-semibold text-[hsl(var(--foreground))]">
              {loadingStats ? "..." : stats.pendingOrders}
            </p>
          </article>
          <article className="rounded-xl border border-[hsl(var(--foreground)/0.14)] bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-[hsl(var(--foreground)/0.65)]">
              Total revenue
            </p>
            <p className="mt-2 text-2xl font-semibold text-[hsl(var(--foreground))]">
              {loadingStats ? "..." : formatCurrency(stats.totalRevenue)}
            </p>
          </article>
          <article className="rounded-xl border border-[hsl(var(--foreground)/0.14)] bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-[hsl(var(--foreground)/0.65)]">
              Unique customers
            </p>
            <p className="mt-2 text-2xl font-semibold text-[hsl(var(--foreground))]">
              {loadingStats ? "..." : stats.uniqueCustomers}
            </p>
          </article>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-3">
          <nav className="space-y-2">
            <button
              type="button"
              onClick={() => setActiveTab("add-cake")}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeTab === "add-cake"
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
                  : "bg-white text-[hsl(var(--foreground))]"
              }`}
            >
              Add New Cake
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeTab === "orders"
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
                  : "bg-white text-[hsl(var(--foreground))]"
              }`}
            >
              Orders
            </button>
          </nav>
        </aside>

        {activeTab === "add-cake" ? (
          <div className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
            <h2 className="font-serif text-2xl text-[hsl(var(--foreground))]">
              Add new cake
            </h2>
            <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={handleAddCake}>
              <label className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Cake name</span>
                <input
                  name="name"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Category</span>
                <select
                  name="category"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                  required
                >
                  {cakeCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                <span className="font-medium">Primary image URL (optional)</span>
                <input
                  name="imageUrl"
                  type="url"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                <span className="font-medium">Or upload image file</span>
                <input
                  name="imageFile"
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                <span className="font-medium">Gallery URLs (comma separated)</span>
                <input
                  name="gallery"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                <span className="font-medium">Description</span>
                <textarea
                  name="description"
                  rows={3}
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                <span className="font-medium">Flavors (comma separated)</span>
                <input
                  name="flavors"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                  placeholder="Vanilla, Chocolate"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Size label</span>
                <input
                  name="sizeLabel"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                  placeholder="1 Kg"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Servings</span>
                <input
                  name="servings"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                  placeholder="8-10"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Price (KES)</span>
                <input
                  name="price"
                  type="number"
                  min={1}
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Rating (1 to 5)</span>
                <input
                  name="rating"
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  defaultValue={4.5}
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-3"
                />
              </label>

              <button
                type="submit"
                className="glow-button md:col-span-2 rounded-2xl bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--foreground))]"
              >
                Add cake
              </button>
            </form>
            {feedback ? (
              <p className="mt-3 text-sm text-[hsl(var(--foreground)/0.75)]">{feedback}</p>
            ) : null}
          </div>
        ) : (
          <div className="rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
            <h2 className="font-serif text-2xl text-[hsl(var(--foreground))]">
              Client orders
            </h2>
            {orders.length === 0 ? (
              <p className="mt-3 text-sm text-[hsl(var(--foreground)/0.8)]">
                No orders yet.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {orders.map((order) => (
                  <article
                    key={order.id}
                    className="rounded-xl border border-[hsl(var(--foreground)/0.12)] bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <p className="font-semibold">
                        {order.customerName} - {order.customerEmail}
                      </p>
                      <p className="text-[hsl(var(--foreground)/0.75)]">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-[hsl(var(--foreground)/0.8)]">
                      Phone: {order.phone} | Delivery: {order.deliveryDate} |{" "}
                      {order.location}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[hsl(var(--foreground)/0.85)]">
                      {order.items.map((item) => (
                        <li key={item.key}>
                          {item.name} ({item.size.label}) x {item.quantity}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm font-semibold text-[hsl(var(--primary))]">
                      Total: {formatCurrency(order.total)}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
