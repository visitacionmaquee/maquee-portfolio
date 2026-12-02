import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/sections/Hero";
import { SITE_CONFIG } from "@/lib/constants";

describe("Hero section", () => {
  beforeEach(() => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        totalVisits: 42,
        uniqueVisitors: 18,
        todayVisits: 5,
        activeNow: 2,
        source: "local",
      }),
    }) as unknown as typeof fetch;
  });

  it("renders the engineer name, CTAs, and telemetry console", async () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { name: SITE_CONFIG.name })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view my work/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download resume/i })).toBeInTheDocument();
    expect(screen.getByText(/Prometheus · Grafana/i)).toBeInTheDocument();
    expect(await screen.findByText(/2 viewing now/i)).toBeInTheDocument();
  });
});
