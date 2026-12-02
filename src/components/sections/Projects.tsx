import Link from "next/link";
import { ArrowUpRight, Layers, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function Projects() {
  return (
    <section id="projects" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="03 // Selected Work"
            title="Engineering Projects & Case Studies"
            description="Production-minded systems covering live hardware observability, RESTful streaming, Docker deployments, and SQL-backed QA automation."
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            All Case Studies
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary">
                      <Layers className="h-3.5 w-3.5" />
                      {project.role}
                    </span>
                    <span className="font-mono text-xs text-muted">{project.period}</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-foreground">{project.title}</h3>
                  <p className="text-sm font-medium text-cyan-500">{project.subtitle}</p>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

                  {/* Key Metrics Row */}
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

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm">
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
                      View Architecture & Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
