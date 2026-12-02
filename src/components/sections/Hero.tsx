"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Activity,
  Cpu,
  Database,
  Container,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { VisitCounter } from "@/components/shared/VisitCounter";

function useTypedRole(roles: string[]) {
  const [index, setIndex] = React.useState(0);
  const [subIndex, setSubIndex] = React.useState(0);
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    const current = roles[index % roles.length];

    if (!deleting && subIndex === current.length) {
      const pause = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(pause);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 30 : 55
    );
    return () => clearTimeout(timeout);
  }, [roles, index, subIndex, deleting]);

  return roles[index % roles.length].slice(0, subIndex);
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const typedText = useTypedRole(SITE_CONFIG.typedRoles);

  return (
    <section className="relative overflow-hidden border-b border-border bg-grid-pattern">
      {/* Ambient radial gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <VisitCounter page="/" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary">
              <Cpu className="h-3.5 w-3.5" />
              Available for Systems, Cloud & Full-Stack Roles
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.name}
            </h1>

            <div className="mt-4 flex min-h-[2rem] items-center font-mono text-base font-medium text-primary sm:text-lg">
              <span className="mr-2 text-accent">&gt;</span>
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-primary"
              />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                View My Work
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={SITE_CONFIG.resumePath}
                download="Engr-Maquee-Visitacion-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-surface"
              >
                <Download className="h-4 w-4 text-primary" />
                Download Resume
              </a>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-muted transition hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </Link>
            </div>
          </motion.div>

          {/* Right column: Telemetry / Engineering Profile Console */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-surface-elevated/90 p-5 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-muted">
                    telemetry://visitacion.node
                  </span>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-500">
                  ONLINE
                </span>
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface p-3">
                  <span className="flex items-center gap-2 text-muted">
                    <Activity className="h-4 w-4 text-cyan-500" />
                    Observability Stack
                  </span>
                  <span className="font-semibold text-foreground">Prometheus · Grafana</span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface p-3">
                  <span className="flex items-center gap-2 text-muted">
                    <Database className="h-4 w-4 text-blue-500" />
                    Core Backend & Data
                  </span>
                  <span className="font-semibold text-foreground">Python · Node · PostgreSQL</span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface p-3">
                  <span className="flex items-center gap-2 text-muted">
                    <Container className="h-4 w-4 text-indigo-400" />
                    Cloud & Containers
                  </span>
                  <span className="font-semibold text-foreground">Docker · Oracle Cloud</span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface p-3">
                  <span className="flex items-center gap-2 text-muted">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    QA & Verification
                  </span>
                  <span className="font-semibold text-foreground">Postman · Selenium · SQL</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-border pt-4">
                <div className="rounded-xl bg-surface p-3">
                  <p className="text-[11px] text-muted">Education</p>
                  <p className="mt-0.5 text-sm font-bold text-foreground">BS Computer Eng.</p>
                  <p className="text-[11px] text-primary">Bulacan State Univ.</p>
                </div>
                <div className="rounded-xl bg-surface p-3">
                  <p className="text-[11px] text-muted">Credentials</p>
                  <p className="mt-0.5 text-sm font-bold text-foreground">5 Huawei Certs</p>
                  <p className="text-[11px] text-cyan-500">Cloud & AI Certified</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
