import { NextResponse } from "next/server";

import { AUTH_COOKIE_NAME, ensureDefaultAdmin, loginUser } from "@/lib/server/auth";

export async function POST(request: Request) {
  await ensureDefaultAdmin();
  const body = await request.json();
  const result = await loginUser({
    email: String(body?.email ?? ""),
    password: String(body?.password ?? ""),
  });

  if (!result.ok) {
    return NextResponse.json({ message: result.message }, { status: 401 });
  }

  const response = NextResponse.json({ user: result.user });
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: result.sessionId,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
