import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { getUserFromRequest } from "@/lib/server/auth";
import { readDb, updateDb } from "@/lib/server/db";

export async function GET(request: NextRequest) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const db = await readDb();
  const orders =
    user.role === "admin"
      ? db.orders
      : db.orders.filter((order) => order.userId === user.id);

  return NextResponse.json({ orders });
}

export async function POST(request: NextRequest) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const requiredFields = ["customerName", "phone", "deliveryDate", "location", "items"];
  const missingField = requiredFields.find((field) => !body?.[field]);
  if (missingField) {
    return NextResponse.json({ message: `Missing field: ${missingField}` }, { status: 400 });
  }

  const order = {
    id: `ord-${randomUUID().slice(0, 8)}`,
    userId: user.id,
    customerName: String(body.customerName).trim(),
    customerEmail: user.email,
    phone: String(body.phone).trim(),
    deliveryDate: String(body.deliveryDate).trim(),
    location: String(body.location).trim(),
    instructions: String(body.instructions ?? "").trim(),
    paymentMethod: "M-Pesa" as const,
    items: Array.isArray(body.items) ? body.items : [],
    subtotal: Number(body.subtotal ?? 0),
    deliveryFee: Number(body.deliveryFee ?? 0),
    total: Number(body.total ?? 0),
    status: "pending" as const,
    createdAt: new Date().toISOString(),
  };

  await updateDb((current) => ({
    ...current,
    orders: [order, ...current.orders],
  }));

  return NextResponse.json({ orderId: order.id });
}
