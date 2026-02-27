import type { Metadata } from "next";

import { CakesCatalog } from "@/components/cakes/CakesCatalog";

export const metadata: Metadata = {
  title: "Cake Shop Nairobi",
  description:
    "Browse birthday, wedding, graduation, cupcakes, anniversary, and custom cakes in Nairobi.",
};

export default function CakesPage() {
  return <CakesCatalog />;
}
