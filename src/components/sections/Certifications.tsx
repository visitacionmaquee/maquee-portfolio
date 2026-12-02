"use client";

import * as React from "react";
import { Award, Cloud, BrainCircuit, Calendar } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Cloud", "AI"] as const;

export function Certifications() {
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All");

  const visible = CERTIFICATIONS.filter((cert) =>
    filter === "All" ? true : cert.category === filter
  );

  return (
    <section id="certifications" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="05 // Credentials"
            title="Verified Certifications"
            description="Continuous cloud engineering and artificial intelligence training with Huawei ICT Academy & Huawei Talent."
          />

          <div
            className="inline-flex self-start rounded-xl border border-border bg-surface p-1"
            role="tablist"
            aria-label="Filter certifications"
          >
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition",
                  filter === item
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted hover:text-foreground"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cert, idx) => {
            const isAI = cert.category === "AI";

            return (
              <Reveal key={cert.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/40">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold",
                          isAI
                            ? "bg-indigo-500/15 text-indigo-400"
                            : "bg-cyan-500/15 text-cyan-500"
                        )}
                      >
                        {isAI ? (
                          <BrainCircuit className="h-3.5 w-3.5" />
                        ) : (
                          <Cloud className="h-3.5 w-3.5" />
                        )}
                        {cert.badgeCode}
                      </span>

                      <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                        <Calendar className="h-3 w-3" />
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold leading-snug text-foreground group-hover:text-primary transition">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-primary">{cert.issuer}</p>
                    <p className="mt-3 text-xs leading-relaxed text-muted">{cert.description}</p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-border pt-3 text-xs font-medium text-muted">
                    <Award className="h-4 w-4 text-amber-400" />
                    <span>{cert.category} Track Credential</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
