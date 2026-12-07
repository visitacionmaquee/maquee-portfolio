"use client";

import * as React from "react";
import { Activity, Database, Cloud, ShieldCheck } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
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
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
            Skills &amp; Expertise
          </span>
          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
            My Tech Toolbox
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Hands-on engineering across hardware telemetry, distributed APIs, containerized cloud
            infrastructure, and automated QA pipelines.
          </p>
        </Reveal>

        {/* Bento Grid Layout */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Activity;

            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface-elevated p-6 shadow-sm transition hover:border-primary/40 hover:shadow-glow sm:p-7">
                  <div>
                    <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} text-white shadow-sm`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="mt-3 sm:ml-4 sm:mt-0">
                        <h3 className="text-lg font-extrabold uppercase tracking-tight text-foreground">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {category.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3.5">
                      {category.skills.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex items-center justify-between text-xs sm:text-sm">
                            <span className="font-semibold text-foreground">{skill.name}</span>
                            <span className="font-mono text-xs font-bold text-primary">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${category.accent} transition-all duration-700`}
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                          <p className="mt-1 text-[11px] text-muted">{skill.description}</p>
                        </div>
                      ))}
                    </div>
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
