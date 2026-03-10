"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/Input";
import { useAuthStore } from "@/store/auth-store";

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const currentUser = useAuthStore((state) => state.currentUser);
  const login = useAuthStore((state) => state.login);
  const registerCustomer = useAuthStore((state) => state.registerCustomer);
  const logout = useAuthStore((state) => state.logout);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = await (
      mode === "login"
        ? login({ email, password })
        : registerCustomer({ name, email, password })
    );

    setFeedback(result.message);
    if (!result.success) {
      return;
    }

    const loggedInUser = useAuthStore.getState().currentUser;
    if (mode === "login" && loggedInUser?.role === "admin") {
      router.push("/admin");
      return;
    }

    router.push("/checkout");
  };

  if (currentUser) {
    return (
      <div className="space-y-4 rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Welcome back
        </h1>
        <p className="text-sm text-[hsl(var(--foreground)/0.8)]">
          Logged in as <strong>{currentUser.email}</strong> ({currentUser.role})
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={currentUser.role === "admin" ? "/admin" : "/checkout"}
            className="glow-button rounded-2xl bg-[hsl(var(--primary))] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
          >
            Continue
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="rounded-2xl border border-[hsl(var(--foreground)/0.2)] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))]"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-[hsl(var(--foreground)/0.15)] bg-[hsl(var(--secondary))] p-6">
      <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
        {mode === "login" ? "Login to place your order" : "Create your account"}
      </h1>
      <p className="mt-2 text-sm text-[hsl(var(--foreground)/0.8)]">
        Customers can login with their email. Admin access demo:{" "}
        <code>admin@jeystarbakery.com / admin123</code>
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {mode === "register" ? (
          <Input
            id="name"
            label="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        ) : null}
        <Input
          id="email"
          type="email"
          label="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Input
          id="password"
          type="password"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button
          type="submit"
          className="glow-button w-full rounded-2xl bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--foreground))]"
        >
          {mode === "login" ? "Login" : "Create account"}
        </button>
      </form>

      {feedback ? (
        <p className="mt-3 text-sm text-[hsl(var(--foreground)/0.75)]">
          {feedback}
        </p>
      ) : null}

      <button
        type="button"
        onClick={() => {
          setMode((previous) => (previous === "login" ? "register" : "login"));
          setFeedback(null);
        }}
        className="mt-4 text-sm font-semibold text-[hsl(var(--primary))]"
      >
        {mode === "login"
          ? "Need an account? Register"
          : "Already have an account? Login"}
      </button>
    </div>
  );
}
