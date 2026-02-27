import type { Metadata } from "next";

import { CartView } from "@/components/cakes/CartView";
import { SectionContainer } from "@/components/ui/SectionContainer";

export const metadata: Metadata = {
  title: "Your Cart",
  description:
    "Review your selected cakes, update quantities, and continue to checkout.",
};

export default function CartPage() {
  return (
    <SectionContainer>
      <CartView />
    </SectionContainer>
  );
}
