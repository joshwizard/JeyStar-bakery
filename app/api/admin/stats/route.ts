import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { getUserFromRequest } from "@/lib/server/auth";
import { readDb } from "@/lib/server/db";

export async function GET(request: NextRequest) {
  const user = await getUserFromRequest(request);
  if (!user || user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const db = await readDb();
  const totalRevenue = db.orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + order.total, 0);
  const totalCakesSold = db.orders
    .flatMap((order) => order.items)
    .reduce((sum, item) => sum + item.quantity, 0);
  const pendingOrders = db.orders.filter((order) => order.status === "pending").length;
  const completedOrders = db.orders.filter((order) => order.status === "completed").length;
  const uniqueCustomers = new Set(db.orders.map((order) => order.customerEmail.toLowerCase())).size;

  return NextResponse.json({
    totalRevenue,
    totalCakesSold,
    pendingOrders,
    completedOrders,
    totalOrders: db.orders.length,
    uniqueCustomers,
  });
}
