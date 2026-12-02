import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Detailed architecture and engineering case studies by Engr. Maquee Reinhart P. Visitacion.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>

      <div className="mt-6 max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Case Studies
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Engineering Systems & QA Platforms
        </h1>
        <p className="mt-3 text-base text-muted">
          Deep dives into system architecture, problem-solving, and measurable engineering
          outcomes.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm transition hover:border-primary/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary">
                  <Layers className="h-3.5 w-3.5" />
                  {project.role}
                </span>
                <span className="font-mono text-xs text-muted">{project.period}</span>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-foreground">{project.title}</h2>
              <p className="text-sm font-medium text-cyan-500">{project.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Read Full Case Study
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
