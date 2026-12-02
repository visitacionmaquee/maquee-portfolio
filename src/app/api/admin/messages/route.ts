import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listContactMessages, updateMessageReadStatus } from "@/lib/analytics-store";

const patchSchema = z.object({
  id: z.string().min(1),
  is_read: z.boolean(),
});

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const messages = await listContactMessages();
  return NextResponse.json({ messages }, { status: 200 });
}

export async function PATCH(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const updated = await updateMessageReadStatus(parsed.data.id, parsed.data.is_read);
  if (!updated) {
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true }, { status: 200 });
}
