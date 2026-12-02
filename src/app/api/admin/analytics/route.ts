import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAnalyticsSnapshot } from "@/lib/analytics-store";

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const snapshot = await getAnalyticsSnapshot();
  return NextResponse.json(snapshot, { status: 200 });
}
