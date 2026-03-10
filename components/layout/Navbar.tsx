"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { useCartStore } from "@/store/cart-store";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useAuthStore } from "@/store/auth-store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cakes", label: "Cakes" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const currentUser = useAuthStore((state) => state.currentUser);
  const logout = useAuthStore((state) => state.logout);
  const itemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );
  const links = useMemo(
    () =>
      navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="relative text-sm font-medium text-[hsl(var(--foreground))] transition hover:text-[hsl(var(--primary))]"
          onClick={() => setMenuOpen(false)}
        >
          <span>{link.label}</span>
          <span className="pointer-events-none absolute inset-x-0 -bottom-1 mx-auto h-0.5 w-0 rounded-full bg-[hsl(var(--primary))] transition-all duration-300 group-hover:w-full" />
        </Link>
      )),
    [],
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--foreground)/0.06)] bg-[hsl(var(--background)/0.92)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link
          href="/"
          className="font-serif text-xl font-semibold text-[hsl(var(--foreground))]"
        >
          Jey Star Bakery
        </Link>

        <nav className="hidden items-center gap-6 md:flex [&>*]:group">
          {links}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--foreground)/0.2)] bg-white text-xs font-semibold text-[hsl(var(--foreground))] shadow-sm transition hover:bg-[hsl(var(--secondary))]"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <Link
            href="/cart"
            aria-label="Open cart"
            className="relative rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition hover:bg-[hsl(var(--secondary))]"
          >
            Cart
            <span className="ml-2 rounded-full bg-[hsl(var(--primary))] px-2 py-0.5 text-xs text-[hsl(var(--foreground))]">
              {itemCount}
            </span>
          </Link>
          {currentUser ? (
            <>
              {currentUser.role === "admin" ? (
                <Link
                  href="/admin"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-3 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
                >
                  Admin
                </Link>
              ) : (
                <Link
                  href="/orders"
                  className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-3 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
                >
                  My Orders
                </Link>
              )}
              <button
                type="button"
                onClick={() => void logout()}
                className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-3 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-white px-3 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
            >
              Login
            </Link>
          )}

          <button
            type="button"
            className="rounded-xl border border-[hsl(var(--foreground)/0.2)] bg-white px-3 py-2 text-sm text-[hsl(var(--foreground))] md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="flex flex-col gap-3 border-t border-[hsl(var(--foreground)/0.1)] bg-[hsl(var(--background))] px-4 py-4 md:hidden">
          {links}
          <Link
            href="/checkout"
            className="text-sm font-medium text-[hsl(var(--foreground))]"
            onClick={() => setMenuOpen(false)}
          >
            Checkout
          </Link>
          <Link
            href={currentUser?.role === "admin" ? "/admin" : "/login"}
            className="text-sm font-medium text-[hsl(var(--foreground))]"
            onClick={() => setMenuOpen(false)}
          >
            {currentUser ? (currentUser.role === "admin" ? "Admin" : "Account") : "Login"}
          </Link>
          {currentUser && currentUser.role !== "admin" ? (
            <Link
              href="/orders"
              className="text-sm font-medium text-[hsl(var(--foreground))]"
              onClick={() => setMenuOpen(false)}
            >
              My Orders
            </Link>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
