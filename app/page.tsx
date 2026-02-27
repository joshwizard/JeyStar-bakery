import type { Metadata } from "next";
import Image from "next/image";

import { CakeCard } from "@/components/cakes/CakeCard";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { cakes, featuredCakeIds } from "@/data/cakes";
import { siteConfig } from "@/lib/constants";

const testimonials = [
  {
    name: "Achieng",
    quote: "The wedding cake looked magical and tasted incredible.",
  },
  {
    name: "Wambui",
    quote: "Best birthday cake in Nairobi, soft and beautifully finished.",
  },
  {
    name: "Njeri",
    quote: "Fast delivery to Westlands and very premium packaging.",
  },
];

export const metadata: Metadata = {
  title: "Premium Cakes Delivery in Nairobi",
  description:
    "Order birthday, wedding, anniversary, and custom cakes in Nairobi with elegant design and same-day support.",
};

export default function Home() {
  const featuredCakes = cakes.filter((cake) =>
    featuredCakeIds.includes(cake.id),
  );

  return (
    <div className="bg-[hsl(var(--background))]">
      <div className="bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)) 0,hsl(var(--primary)) 30%,hsl(var(--background)) 75%)]">
        <SectionContainer className="py-16">
          <div className="mx-auto grid max-w-6xl items-stretch gap-10 rounded-[32px] bg-[hsl(var(--secondary))] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.08)] lg:grid-cols-[1.15fr_1fr] lg:p-12">
            <FadeIn className="flex flex-col justify-center gap-6">
              <span className="inline-flex max-w-max items-center gap-2 rounded-full bg-[hsl(var(--blush))] px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[hsl(var(--foreground))]">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--accent))]" />
                Premium Nairobi bakery
              </span>
              <div className="space-y-2">
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-[hsl(var(--foreground)/0.6)]">
                  Every one loves
                </p>
                <h1 className="font-serif text-4xl leading-tight text-[hsl(var(--foreground))] sm:text-5xl md:text-6xl">
                  <span className="block text-gradient">Natural &amp; healthy</span>
                  <span className="block">cakes in Nairobi.</span>
                </h1>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-[hsl(var(--foreground)/0.8)] sm:text-base">
                From fluffy strawberry layers to indulgent chocolate drips, we bake
                feminine, modern celebration cakes with same-day support across
                Nairobi.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/cakes" className="glow-button px-8 py-3 text-sm">
                  Order now
                </Button>
                <Button
                  href="/cakes"
                  variant="outline"
                  className="border-2 px-8 py-3 text-sm"
                >
                  Explore menu
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="relative flex items-center justify-center">
              <div className="relative h-72 w-72 rounded-full bg-[hsl(var(--secondary))] shadow-[0_18px_45px_rgba(0,0,0,0.16)] sm:h-80 sm:w-80">
                <div className="absolute inset-4 overflow-hidden rounded-full border-[6px] border-[hsl(var(--primary))]">
                  <Image
                    src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1400&q=80"
                    alt="Layered strawberry cake with cream and flowers"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 70vw, 360px"
                    priority
                  />
                </div>
                <div className="absolute -right-4 top-10 rounded-full bg-[hsl(var(--primary))] px-4 py-2 text-xs font-semibold text-[hsl(var(--foreground))] shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
                  Sweet Cakes
                </div>
              </div>
            </FadeIn>
          </div>
        </SectionContainer>
      </div>
      <SectionContainer className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl text-[hsl(var(--foreground))]">
              Featured Cakes
            </h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--accent))] bg-[hsl(var(--secondary))] px-3 py-1 text-xs font-semibold text-[hsl(var(--accent))]">
              <span>★</span>
              Top-rated picks this week
            </span>
          </div>
          <Button href="/cakes" variant="secondary">
            Explore Menu
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCakes.map((cake, index) => (
            <FadeIn key={cake.id} delay={index * 0.06}>
              <CakeCard cake={cake} />
            </FadeIn>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="space-y-6">
        <h2 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Loved by Nairobi families
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-2xl border border-[hsl(var(--foreground)/0.12)] bg-[hsl(var(--secondary))] p-5 shadow-sm"
            >
              <p className="text-sm text-[hsl(var(--foreground)/0.8)]">
                “{testimonial.quote}”
              </p>
              <p className="mt-3 text-sm font-semibold text-[hsl(var(--accent))]">
                {testimonial.name}
              </p>
            </article>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="space-y-6">
        <h2 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Instagram Preview
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {cakes.slice(0, 4).map((cake) => (
            <div
              key={cake.id}
              className="relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={cake.image}
                alt={`Instagram cake inspiration ${cake.name}`}
                fill
                loading="lazy"
                className="object-cover transition duration-500 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="space-y-4">
        <h2 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Delivery Coverage
        </h2>
        <p className="text-[hsl(var(--foreground)/0.8)]">
          We deliver across {siteConfig.deliveryAreas.join(", ")} and nearby
          Nairobi areas.
        </p>
      </SectionContainer>

      <SectionContainer className="py-20">
        <div className="gradient-rose rounded-2xl p-8 text-center shadow-[0_16px_35px_hsl(var(--foreground)/0.14)] md:p-12">
          <h2 className="font-serif text-4xl text-[hsl(var(--foreground))]">
            Ready to order your dream cake?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[hsl(var(--foreground)/0.85)]">
            Place your order today and we will craft a premium cake experience
            for your special day.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button href="/cakes">Start Shopping</Button>
            <Button href="/checkout" variant="outline">
              Quick Checkout
            </Button>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
