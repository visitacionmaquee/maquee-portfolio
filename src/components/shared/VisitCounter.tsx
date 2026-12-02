"use client";

import * as React from "react";
import { Eye, Radio } from "lucide-react";
import { useVisitCounter } from "@/hooks/useVisitCounter";
import { formatCount } from "@/lib/utils";

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (value <= 0) {
      setDisplay(0);
      return;
    }
    const duration = 500;
    const start = performance.now();
    const initial = display;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(initial + (value - initial) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span>{formatCount(display)}</span>;
}

export function VisitCounter({ page = "/" }: { page?: string }) {
  const { stats, loading } = useVisitCounter(page);

  return (
    <div
      className="inline-flex flex-wrap items-center gap-3 rounded-full border border-border bg-surface-elevated/90 px-3.5 py-1.5 text-xs shadow-sm backdrop-blur-md"
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <Radio className="h-3.5 w-3.5 text-emerald-500" />
        <span>
          {loading ? "..." : stats.activeNow} viewing now
        </span>
      </span>

      <span className="h-3 w-px bg-border" aria-hidden="true" />

      <span className="inline-flex items-center gap-1.5 font-mono text-muted">
        <Eye className="h-3.5 w-3.5 text-primary" />
        <span>
          <strong className="font-semibold text-foreground">
            {loading ? "—" : <AnimatedNumber value={stats.totalVisits} />}
          </strong>{" "}
          total visits
        </span>
      </span>
    </div>
  );
}
