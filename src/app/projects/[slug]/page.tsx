import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Layers, Cpu } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>

      <header className="mt-6 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary">
            <Layers className="h-3.5 w-3.5" />
            {project.role}
          </span>
          <span className="font-mono text-xs text-muted">{project.period}</span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg font-medium text-cyan-500">{project.subtitle}</p>
        <p className="mt-4 text-base leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Problem & Solution */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-400">
            01 // The Challenge
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-500">
            02 // Engineering Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.solution}</p>
        </div>
      </section>

      {/* Architecture Pipeline */}
      <section className="mt-10 rounded-2xl border border-border bg-surface/60 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Cpu className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">System Architecture Pipeline</h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.architecture.steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-xl border border-border bg-surface-elevated p-4"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Stage 0{index + 1} · {step.layer}
              </span>
              <h3 className="mt-1 text-base font-bold text-foreground">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact & Highlights */}
      <section className="mt-10 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground">Key Outcomes & Deliverables</h2>
        <ul className="mt-4 space-y-3">
          {project.impact.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
