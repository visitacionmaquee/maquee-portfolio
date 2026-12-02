"use client";

import * as React from "react";
import { VisitStatsSummary } from "@/types";
import { getSupabaseBrowserClient } from "@/lib/supabase";

const DEFAULT_STATS: VisitStatsSummary = {
  totalVisits: 0,
  uniqueVisitors: 0,
  todayVisits: 0,
  activeNow: 1,
  source: "local",
};

export function useVisitCounter(page = "/") {
  const [stats, setStats] = React.useState<VisitStatsSummary>(DEFAULT_STATS);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;

    async function trackAndFetch() {
      try {
        const res = await fetch("/api/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            page,
            referrer: typeof document !== "undefined" ? document.referrer : "",
          }),
        });
        if (!res.ok) return;
        const data: VisitStatsSummary = await res.json();
        if (active) setStats(data);
      } catch {
        // Keep graceful fallback
      } finally {
        if (active) setLoading(false);
      }
    }

    trackAndFetch();

    // Optional Supabase Realtime subscription for live multi-visitor counter updates
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      return () => {
        active = false;
      };
    }

    const channel = supabase
      .channel("portfolio-visits-live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "visits" },
        () => {
          if (!active) return;
          setStats((prev) => ({
            ...prev,
            totalVisits: prev.totalVisits + 1,
            todayVisits: prev.todayVisits + 1,
          }));
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [page]);

  return { stats, loading };
}
