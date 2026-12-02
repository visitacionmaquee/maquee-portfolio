"use client";

import * as React from "react";
import { Activity, Database, Cloud, ShieldCheck } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/MotionPrimitives";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  Database,
  Cloud,
  ShieldCheck,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-border bg-surface/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 // Capabilities"
          title="Skills & Engineering Expertise"
          description="Hands-on fluency across hardware telemetry, backend programming, containerized cloud infrastructure, and quality engineering."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Activity;

            return (
              <Reveal key={category.id} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm transition hover:border-primary/40 hover:shadow-glow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-sm`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                        <p className="text-xs text-muted">{category.summary}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="group/item">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-foreground">{skill.name}</span>
                          <span className="font-mono text-xs font-semibold text-primary">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${category.accent} transition-all duration-700`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                        <p className="mt-1 text-xs text-muted">{skill.description}</p>
                      </div>
                    ))}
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
