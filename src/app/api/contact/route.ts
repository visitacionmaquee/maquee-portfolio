import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { saveContactMessage } from "@/lib/analytics-store";
import { SITE_CONFIG } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().min(2).max(255),
  email: z.string().email().max(255),
  subject: z.string().min(3).max(500),
  message: z.string().min(10).max(5000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please fill out all fields accurately.", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const saved = await saveContactMessage(parsed.data);

    let deliveredViaEmail = false;
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && !resendKey.includes("your_api_key")) {
      const resend = new Resend(resendKey);
      const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
      const { error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [toEmail],
        replyTo: parsed.data.email,
        subject: `[Portfolio] ${parsed.data.subject}`,
        text: `From: ${parsed.data.name} (${parsed.data.email})\n\n${parsed.data.message}`,
      });
      if (!error) {
        deliveredViaEmail = true;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        storage: saved.source,
        deliveredViaEmail,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Unable to process contact message" }, { status: 500 });
  }
}
