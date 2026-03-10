import { NextResponse } from "next/server";

import { ensureDefaultAdmin, getUserFromRequest } from "@/lib/server/auth";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  await ensureDefaultAdmin();
  const user = await getUserFromRequest(request);
  return NextResponse.json({ user });
}
