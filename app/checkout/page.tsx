import type { Metadata } from "next";

import { CheckoutForm } from "@/components/cakes/CheckoutForm";
import { SectionContainer } from "@/components/ui/SectionContainer";

export const metadata: Metadata = {
  title: "Checkout Cakes in Nairobi",
  description:
    "Checkout your cake order with delivery details and M-Pesa payment placeholder.",
};

export default function CheckoutPage() {
  return (
    <SectionContainer>
      <CheckoutForm />
    </SectionContainer>
  );
}
