import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { GET, POST } from "@/app/api/visit/route";

describe("/api/visit", () => {
  it("records a visit and increments total visits", async () => {
    const initialRes = await GET();
    const initialData = await initialRes.json();
    expect(initialRes.status).toBe(200);
    expect(typeof initialData.totalVisits).toBe("number");

    const req = new NextRequest("http://localhost:3000/api/visit", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
      body: JSON.stringify({ page: "/projects/velocity-engine", referrer: "github.com" }),
    });

    const postRes = await POST(req);
    const postData = await postRes.json();

    expect(postRes.status).toBe(201);
    expect(postData.totalVisits).toBe(initialData.totalVisits + 1);
    expect(postData.activeNow).toBeGreaterThanOrEqual(1);
  });

  it("rejects invalid payloads", async () => {
    const req = new NextRequest("http://localhost:3000/api/visit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ page: "" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
