import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Reveal } from "@/components/shared/MotionPrimitives";

function ProjectPreviewHeader({ slug }: { slug: string }) {
  if (slug === "jobradar-ai") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-slate-900 via-blue-950/60 to-slate-900 p-4">
        <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400">
          <span>FASTAPI // CELERY + REDIS</span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-400">
            24 PYTEST PASS
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-blue-500/30 bg-background/60 p-2">
            <p className="font-mono text-[9px] text-muted">SCRAPED</p>
            <p className="mt-0.5 font-mono text-xs font-bold text-foreground">Multi-Board</p>
          </div>
          <div className="rounded-lg border border-cyan-500/30 bg-background/60 p-2">
            <p className="font-mono text-[9px] text-muted">PIPELINE</p>
            <p className="mt-0.5 font-mono text-xs font-bold text-cyan-400">Kanban AI</p>
          </div>
          <div className="rounded-lg border border-indigo-500/30 bg-background/60 p-2">
            <p className="font-mono text-[9px] text-muted">PROXY</p>
            <p className="mt-0.5 font-mono text-xs font-bold text-foreground">Nginx SSL</p>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "velocity-engine") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-slate-900 via-cyan-950/40 to-slate-900 p-4">
        <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400">
          <span>PROMETHEUS // GRAFANA</span>
          <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-cyan-300">LIVE STREAM</span>
        </div>
        <div className="mt-3 flex h-12 items-end gap-1.5">
          {[42, 68, 55, 84, 72, 94, 65, 88, 76, 91].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-400 opacity-85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-slate-900 via-emerald-950/35 to-slate-900 p-4">
      <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
        <span>POSTMAN // SELENIUM // SQL</span>
        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-300">QA VERIFIED</span>
      </div>
      <div className="mt-3 space-y-1.5 font-mono text-[10px]">
        <div className="flex items-center justify-between rounded bg-background/60 px-2.5 py-1 text-foreground">
          <span>API Payload Assertions</span>
          <span className="text-emerald-400">200 OK</span>
        </div>
        <div className="flex items-center justify-between rounded bg-background/60 px-2.5 py-1 text-foreground">
          <span>PostgreSQL Integrity Check</span>
          <span className="text-emerald-400">PASSED</span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
            Featured Projects
          </span>
          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
            Systems Built For Reliability
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Multi-tenant SaaS backends, hardware observability pipelines, and SQL-backed QA
            automation suites.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.slug}
              delay={idx * 0.06}
              className={idx === 0 ? "lg:col-span-2" : ""}
            >
              <article className="flex h-full flex-col justify-between rounded-3xl border border-border bg-surface-elevated p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow sm:p-7">
                <div>
                  <ProjectPreviewHeader slug={project.slug} />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary">
                      <Layers className="h-3.5 w-3.5" />
                      {project.role}
                    </span>
                    <span className="font-mono text-xs text-muted">{project.period}</span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-extrabold text-foreground">{project.title}</h3>
                      <p className="text-sm font-medium text-cyan-400">{project.subtitle}</p>
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open ${project.title} case study`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-primary hover:text-primary"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

                  <div className="mt-5 grid grid-cols-3 gap-2.5">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-border/80 bg-surface p-3"
                      >
                        <p className="text-[10px] uppercase tracking-wider text-muted">
                          {metric.label}
                        </p>
                        <p className="mt-0.5 font-mono text-xs font-bold text-foreground sm:text-sm">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:gap-2"
                    >
                      View Architecture &amp; Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition hover:border-primary hover:text-primary"
          >
            Load All Case Studies
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
