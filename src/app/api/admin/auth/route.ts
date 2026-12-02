import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getExpectedAdminPasscode,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json({
    authenticated: isAdminAuthenticated(),
    supabaseConfigured: isSupabaseConfigured(),
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  let verified = false;
  let sessionEmail = email || "admin@visitacion.dev";

  // 1. Try Supabase Auth if email + password provided and Supabase is configured
  const supabase = getSupabaseAdminClient();
  if (supabase && email && password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (!error && data.user) {
      verified = true;
      sessionEmail = data.user.email || sessionEmail;
    }
  }

  // 2. Allow passcode verification for local / single-owner SaaS console
  if (!verified && password && password === getExpectedAdminPasscode()) {
    verified = true;
  }

  if (!verified) {
    return NextResponse.json(
      { error: "Invalid credentials or admin passcode." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken(sessionEmail);
  const response = NextResponse.json({ ok: true, email: sessionEmail });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
