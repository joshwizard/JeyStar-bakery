import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/LoginForm";
import { SectionContainer } from "@/components/ui/SectionContainer";

export const metadata: Metadata = {
  title: "Login",
  description: "Login with email to place cake orders or access admin tools.",
};

export default function LoginPage() {
  return (
    <SectionContainer>
      <LoginForm />
    </SectionContainer>
  );
}
