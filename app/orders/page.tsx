import type { Metadata } from "next";

import { MyOrdersView } from "@/components/orders/MyOrdersView";
import { SectionContainer } from "@/components/ui/SectionContainer";

export const metadata: Metadata = {
  title: "My Orders",
  description: "View your cake orders and delivery details.",
};

export default function OrdersPage() {
  return (
    <SectionContainer>
      <MyOrdersView />
    </SectionContainer>
  );
}
