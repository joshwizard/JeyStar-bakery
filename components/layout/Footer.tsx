import Link from "next/link";

import { siteConfig } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--foreground)/0.1)] bg-[hsl(var(--secondary))]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="font-serif text-xl text-[hsl(var(--foreground))]">
            Jey Star Bakery
          </h3>
          <p className="mt-3 text-sm leading-6 text-[hsl(var(--foreground)/0.8)]">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide text-[hsl(var(--primary))] uppercase">
            Quick Links
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-[hsl(var(--foreground))]">
            <li>
              <Link
                href="/cakes"
                className="transition hover:text-[hsl(var(--primary))]"
              >
                Shop Cakes
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="transition hover:text-[hsl(var(--primary))]"
              >
                Cart
              </Link>
            </li>
            <li>
              <Link
                href="/checkout"
                className="transition hover:text-[hsl(var(--primary))]"
              >
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide text-[hsl(var(--primary))] uppercase">
            Contact
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-[hsl(var(--foreground))]">
            <li>{siteConfig.phone}</li>
            <li>{siteConfig.email}</li>
            <li>Mon - Sat: 8:00 AM - 8:00 PM</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
