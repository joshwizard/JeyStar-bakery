import { NextResponse } from "next/server";

import { AUTH_COOKIE_NAME, createCustomer, ensureDefaultAdmin, loginUser } from "@/lib/server/auth";

export async function POST(request: Request) {
  await ensureDefaultAdmin();
  const body = await request.json();
  const result = await createCustomer({
    name: String(body?.name ?? ""),
    email: String(body?.email ?? ""),
    password: String(body?.password ?? ""),
  });

  if (!result.ok) {
    return NextResponse.json({ message: result.message }, { status: 400 });
  }

  const login = await loginUser({
    email: result.user.email,
    password: String(body?.password ?? ""),
  });

  if (!login.ok) {
    return NextResponse.json({ message: "Account created, but login failed." }, { status: 500 });
  }

  const response = NextResponse.json({ user: login.user });
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: login.sessionId,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
