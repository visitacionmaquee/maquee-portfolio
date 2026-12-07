import { Download, Code2, Cpu, Database, Container, ShieldCheck, Activity } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Reveal } from "@/components/shared/MotionPrimitives";

const HUB_NODES = [
  { label: "Python / FastAPI", icon: Code2, color: "text-blue-400 border-blue-500/30" },
  { label: "PostgreSQL / Redis", icon: Database, color: "text-cyan-400 border-cyan-500/30" },
  { label: "Docker / Nginx", icon: Container, color: "text-indigo-400 border-indigo-500/30" },
  { label: "Prometheus / Grafana", icon: Activity, color: "text-emerald-400 border-emerald-500/30" },
  { label: "QA & Pytest / CI", icon: ShieldCheck, color: "text-amber-400 border-amber-500/30" },
];

export function About() {
  return (
    <section id="about" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Pill + Bold Heading + Bio + Download CV */}
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              About Me
            </span>

            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
              Everything About Maquee
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                I&apos;m <strong className="text-foreground">{SITE_CONFIG.name}</strong>, a
                Bachelor of Science in Computer Engineering graduate from{" "}
                <strong className="text-foreground">Bulacan State University</strong>. I design
                resilient software systems that bridge hardware telemetry, distributed backend
                APIs, and clean user interfaces.
              </p>
              <p>
                From building <strong className="text-foreground">JobRadar AI</strong> (FastAPI,
                Celery, Redis, Docker, Nginx) and{" "}
                <strong className="text-foreground">Velocity Engine</strong> to leading API &amp;
                PostgreSQL QA automation, I bring analytical rigor, clear documentation, and
                production-ready cloud execution.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SITE_CONFIG.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-surface-elevated p-3 text-center"
                >
                  <p className="font-mono text-xl font-extrabold text-primary">{stat.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-wider text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <a
                href={SITE_CONFIG.resumePath}
                download="Engr-Maquee-Visitacion-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-glow transition hover:opacity-95"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
            </div>
          </Reveal>

          {/* Right Column: Connected Engineering Hub Diagram (mirrors reference visual) */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-elevated/80 p-6 shadow-xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl"
              />

              <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
                {/* Central Core Hub */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-primary/40 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 shadow-glow">
                    <Cpu className="h-9 w-9 text-cyan-400" />
                    <span className="absolute -bottom-2 rounded-full border border-primary/40 bg-background px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
                      &lt;/CORE&gt;
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[11px] text-muted">
                    Pulilan, Bulacan · PH
                  </p>
                </div>

                {/* Connector SVG lines on sm+ */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 80 200"
                  className="hidden h-44 w-16 shrink-0 text-primary/40 sm:block"
                  fill="none"
                >
                  <path d="M0 100 C 40 100, 35 18, 80 18" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M0 100 C 40 100, 35 59, 80 59" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M0 100 L 80 100" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M0 100 C 40 100, 35 141, 80 141" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M0 100 C 40 100, 35 182, 80 182" stroke="currentColor" strokeWidth="1.5" />
                </svg>

                {/* Branching Tech Nodes */}
                <div className="relative z-10 flex w-full flex-col gap-2.5 sm:w-64">
                  {HUB_NODES.map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.label}
                        className={`flex items-center gap-3 rounded-xl border bg-surface/90 px-3.5 py-2.5 text-xs font-semibold text-foreground transition hover:translate-x-1 ${node.color}`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="font-mono">{node.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
