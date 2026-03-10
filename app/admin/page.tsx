import type { Metadata } from "next";

import { AdminPanel } from "@/components/admin/AdminPanel";
import { SectionContainer } from "@/components/ui/SectionContainer";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Manage cakes and review client orders.",
};

export default function AdminPage() {
  return (
    <SectionContainer>
      <AdminPanel />
    </SectionContainer>
  );
}
