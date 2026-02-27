import type { Metadata } from "next";
import Link from "next/link";

import { SectionContainer } from "@/components/ui/SectionContainer";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact SugarBliss Nairobi",
  description:
    "Contact SugarBliss Bakery Nairobi for custom cakes and celebration orders.",
};

export default function ContactPage() {
  return (
    <SectionContainer className="space-y-8">
      <div>
        <h1 className="font-serif text-4xl text-[hsl(var(--foreground))]">
          Contact Us
        </h1>
        <p className="mt-2 max-w-2xl text-[hsl(var(--foreground)/0.8)]">
          Planning a special event? Share your cake idea and our team will get
          back to you.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <form className="space-y-4 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-5">
          <label className="flex flex-col gap-2 text-sm">
            <span>Name</span>
            <input
              required
              className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-[hsl(var(--secondary))] px-4 py-3 outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.3)]"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span>Email</span>
            <input
              type="email"
              required
              className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-[hsl(var(--secondary))] px-4 py-3 outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.3)]"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span>Message</span>
            <textarea
              rows={4}
              required
              className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-[hsl(var(--secondary))] px-4 py-3 outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.3)]"
            />
          </label>
          <button
            type="submit"
            className="glow-button rounded-2xl bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--foreground))]"
          >
            Send Message
          </button>
        </form>

        <div className="space-y-4 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-5">
          <h2 className="font-serif text-2xl text-[hsl(var(--foreground))]">
            Reach us directly
          </h2>
          <p className="text-sm text-[hsl(var(--foreground)/0.8)]">
            Phone: {siteConfig.phone}
          </p>
          <p className="text-sm text-[hsl(var(--foreground)/0.8)]">
            Email: {siteConfig.email}
          </p>
          <Link
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            className="glow-button inline-flex rounded-2xl bg-[hsl(var(--primary))] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
          >
            Chat on WhatsApp
          </Link>
          <div className="flex h-52 items-center justify-center rounded-2xl border border-dashed border-[hsl(var(--foreground)/0.3)] bg-[hsl(var(--secondary))] text-sm text-[hsl(var(--foreground))]">
            Google Maps embed placeholder
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
