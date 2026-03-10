import { randomUUID, scryptSync, timingSafeEqual } from "node:crypto";

import type { NextRequest } from "next/server";

import { readDb, updateDb } from "@/lib/server/db";

const PASSWORD_SALT = "jey-star-bakery-salt";
export const AUTH_COOKIE_NAME = "sb_session";

const hashPassword = (password: string) =>
  scryptSync(password, PASSWORD_SALT, 64).toString("hex");

export function verifyPassword(password: string, passwordHash: string) {
  const provided = Buffer.from(hashPassword(password), "hex");
  const saved = Buffer.from(passwordHash, "hex");
  if (provided.length !== saved.length) {
    return false;
  }
  return timingSafeEqual(provided, saved);
}

export async function ensureDefaultAdmin() {
  const db = await readDb();
  const existing = db.users.find(
    (user) => user.email.toLowerCase() === "admin@jeystarbakery.com",
  );
  if (existing) {
    return;
  }

  await updateDb((current) => ({
    ...current,
    users: [
      ...current.users,
      {
        id: randomUUID(),
        name: "Admin",
        email: "admin@jeystarbakery.com",
        passwordHash: hashPassword("admin123"),
        role: "admin",
        createdAt: new Date().toISOString(),
      },
    ],
  }));
}

export async function createCustomer(input: {
  name: string;
  email: string;
  password: string;
}) {
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();
  const password = input.password.trim();
  if (!email || !name || !password) {
    return { ok: false as const, message: "All fields are required." };
  }

  const db = await readDb();
  const exists = db.users.some((user) => user.email.toLowerCase() === email);
  if (exists) {
    return {
      ok: false as const,
      message: "This email is already registered.",
    };
  }

  const user = {
    id: randomUUID(),
    name,
    email,
    passwordHash: hashPassword(password),
    role: "customer" as const,
    createdAt: new Date().toISOString(),
  };

  await updateDb((current) => ({
    ...current,
    users: [...current.users, user],
  }));

  return {
    ok: true as const,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

export async function loginUser(input: { email: string; password: string }) {
  const email = input.email.trim().toLowerCase();
  const password = input.password.trim();
  const db = await readDb();
  const user = db.users.find((item) => item.email.toLowerCase() === email);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { ok: false as const, message: "Invalid email or password." };
  }

  const sessionId = randomUUID();
  await updateDb((current) => ({
    ...current,
    sessions: [
      ...current.sessions,
      { id: sessionId, userId: user.id, createdAt: new Date().toISOString() },
    ],
  }));

  return {
    ok: true as const,
    sessionId,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

export async function getUserFromRequest(request: NextRequest) {
  const sessionId = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!sessionId) {
    return null;
  }
  const db = await readDb();
  const session = db.sessions.find((item) => item.id === sessionId);
  if (!session) {
    return null;
  }
  const user = db.users.find((item) => item.id === session.userId);
  if (!user) {
    return null;
  }
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function deleteSession(sessionId: string) {
  await updateDb((current) => ({
    ...current,
    sessions: current.sessions.filter((item) => item.id !== sessionId),
  }));
}
