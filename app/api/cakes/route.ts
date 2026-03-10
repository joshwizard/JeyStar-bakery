import { NextResponse } from "next/server";

import { getAllCakes } from "@/lib/server/db";

export async function GET() {
  const cakes = await getAllCakes();
  return NextResponse.json({ cakes });
}
