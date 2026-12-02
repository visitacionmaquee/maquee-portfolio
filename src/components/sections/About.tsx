import { Download, MapPin, GraduationCap, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function About() {
  return (
    <section id="about" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 // Profile"
          title="Bridging Hardware Telemetry, Cloud Systems & Verified Software"
          description="An analytical, fast-paced Computer Engineering graduate focused on building observable systems and shipping dependable user experiences."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-7">
            <p className="text-base leading-relaxed text-muted">
              I&apos;m <strong className="text-foreground">{SITE_CONFIG.name}</strong>, a Bachelor
              of Science in Computer Engineering graduate from{" "}
              <strong className="text-foreground">Bulacan State University</strong>. My work sits
              at the intersection of hardware telemetry, cloud-native backend services, and rigorous
              quality assurance.
            </p>
            <p className="text-base leading-relaxed text-muted">
              From designing modular Python and Node.js metric pipelines for{" "}
              <strong className="text-foreground">Velocity Engine</strong> to leading API and
              PostgreSQL data-integrity testing for e-commerce releases, I approach engineering with
              clear technical specifications, measurable observability, and strong collaboration
              with both technical teams and business stakeholders.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                Pulilan, Bulacan
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground">
                <GraduationCap className="h-3.5 w-3.5 text-primary" />
                BSCpE (2021 – 2026)
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground">
                <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                Analytical & Fast-Paced
              </div>
            </div>

            <div className="pt-3">
              <a
                href={SITE_CONFIG.resumePath}
                download="Engr-Maquee-Visitacion-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download Full Resume (PDF)
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-4 lg:col-span-5">
            {SITE_CONFIG.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm transition hover:border-primary/40"
              >
                <span className="font-mono text-3xl font-extrabold text-primary">
                  {stat.value}
                </span>
                <span className="mt-3 text-xs font-medium uppercase tracking-wider text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
