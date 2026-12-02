import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function Experience() {
  return (
    <section id="experience" className="border-b border-border bg-surface/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 // Journey"
          title="Experience & Education Timeline"
          description="Industry internship experience paired with a Computer Engineering degree focused on practical systems delivery."
        />

        <div className="relative mt-12 space-y-8 pl-6 before:absolute before:bottom-2 before:left-2.5 before:top-2 before:w-0.5 before:bg-border sm:pl-10 sm:before:left-4">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const isWork = item.type === "work";

            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <div className="relative rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm transition hover:border-primary/40">
                  <span
                    className={`absolute -left-[2.15rem] top-6 flex h-8 w-8 items-center justify-center rounded-full border-4 border-background shadow-sm sm:-left-[2.55rem] ${
                      isWork ? "bg-primary text-white" : "bg-cyan-500 text-slate-950"
                    }`}
                  >
                    {isWork ? (
                      <Briefcase className="h-3.5 w-3.5" />
                    ) : (
                      <GraduationCap className="h-3.5 w-3.5" />
                    )}
                  </span>

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase ${
                          isWork
                            ? "bg-primary/10 text-primary"
                            : "bg-cyan-500/15 text-cyan-500"
                        }`}
                      >
                        {isWork ? "Work Experience" : "Tertiary Education"}
                      </span>
                      <h3 className="mt-2 text-xl font-bold text-foreground">{item.title}</h3>
                      <p className="text-sm font-semibold text-primary">{item.organization}</p>
                    </div>

                    <div className="flex flex-col items-start gap-1 text-xs text-muted sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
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
