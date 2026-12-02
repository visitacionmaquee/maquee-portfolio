import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "@/app/api/contact/route";

describe("/api/contact", () => {
  it("validates and stores a valid contact message", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Alex Rivera",
        email: "alex@example.com",
        subject: "Backend Engineer Opportunity",
        message: "We would love to invite you for a technical interview next week.",
      }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(201);
    expect(data.ok).toBe(true);
    expect(data.id).toBeTruthy();
  });

  it("returns 400 on invalid contact fields", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "A",
        email: "not-an-email",
        subject: "Hi",
        message: "short",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
