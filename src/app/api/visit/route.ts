import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getVisitStats,
  hashVisitorIdentity,
  recordVisit,
} from "@/lib/analytics-store";
import { detectDeviceType } from "@/lib/utils";

const visitPayloadSchema = z.object({
  page: z.string().min(1).max(255).default("/"),
  referrer: z.string().max(1000).optional().default(""),
});

export async function GET() {
  const stats = await getVisitStats();
  return NextResponse.json(stats, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const parsed = visitPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid visit payload" }, { status: 400 });
    }

    const userAgent = request.headers.get("user-agent") || "unknown";
    const forwardedFor = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const ip = forwardedFor.split(",")[0].trim();
    const country = request.headers.get("x-vercel-ip-country") || "PH";
    const city = request.headers.get("x-vercel-ip-city") || "Bulacan";

    const stats = await recordVisit({
      page: parsed.data.page,
      visitorHash: hashVisitorIdentity(ip, userAgent),
      userAgent,
      referrer: parsed.data.referrer,
      country,
      city,
      deviceType: detectDeviceType(userAgent),
    });

    return NextResponse.json(stats, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to record visit" }, { status: 500 });
  }
}
