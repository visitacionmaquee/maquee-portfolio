"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Code2, Cpu, Database, Container, ShieldCheck } from "lucide-react";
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
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden border-b border-border bg-grid-pattern">
      {/* Ambient dark-mode glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600/25 via-cyan-500/20 to-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-6 sm:px-6 lg:py-8">
        {/* Top centered live telemetry pill */}
        <div className="flex justify-center">
          <VisitCounter page="/" />
        </div>

        {/* 3-Column Editorial Hero centered vertically to fill viewport cleanly */}
        <div className="my-auto grid items-center gap-8 py-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Bold Display Name + Intro + CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:col-span-4 lg:text-left"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              I AM
            </p>
            <h1 className="mt-1.5 text-4xl font-black uppercase leading-[1.03] tracking-tight text-foreground sm:text-5xl xl:text-[3.25rem]">
              {SITE_CONFIG.name}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="rounded-lg border border-border bg-surface-elevated/80 px-2.5 py-1 font-mono text-[11px] text-muted">
                BSCpE · BulSU
              </span>
              <span className="rounded-lg border border-border bg-surface-elevated/80 px-2.5 py-1 font-mono text-[11px] text-muted">
                5 Huawei Certs
              </span>
              <span className="rounded-lg border border-border bg-surface-elevated/80 px-2.5 py-1 font-mono text-[11px] text-muted">
                Pulilan, Bulacan
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-glow transition hover:opacity-95"
              >
                View My Work
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={SITE_CONFIG.resumePath}
                download="Engr-Maquee-Visitacion-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-5 py-3 text-xs font-semibold text-foreground transition hover:border-primary/50"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Center: Tall Portrait Photo */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex justify-center lg:col-span-4"
          >
            <div className="relative h-[380px] w-[280px] overflow-hidden rounded-[2rem] border border-border/80 bg-surface-elevated shadow-2xl sm:h-[440px] sm:w-[330px] lg:h-[500px] lg:w-[360px]">
              <Image
                src="/images/profile.jpg"
                alt={SITE_CONFIG.name}
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 330px, 360px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/60 to-transparent"
              />
            </div>
          </motion.div>

          {/* Right: Bold Role Statement + Telemetry & Stack Highlights */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:col-span-4 lg:text-right"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              <Code2 className="h-4 w-4" />
              <span>Systems &amp; Cloud</span>
            </div>

            <p className="mt-2 text-3xl font-black uppercase leading-tight tracking-tight text-foreground sm:text-4xl xl:text-[2.65rem]">
              A FULL-STACK
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                &amp; CLOUD ENGINEER
              </span>
            </p>

            <div className="mt-3 flex min-h-[1.75rem] items-center justify-center font-mono text-xs font-medium text-primary lg:justify-end">
              <span className="mr-1.5 text-accent">&gt;</span>
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-primary"
              />
            </div>

            <div className="mt-5 space-y-2.5 text-left font-mono text-xs">
              <div className="flex items-center justify-between rounded-xl border border-border bg-surface-elevated/85 px-3.5 py-2.5 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-muted">
                  <Cpu className="h-4 w-4 text-cyan-400" />
                  Observability
                </span>
                <span className="font-semibold text-foreground">Prometheus · Grafana</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border bg-surface-elevated/85 px-3.5 py-2.5 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-muted">
                  <Database className="h-4 w-4 text-blue-400" />
                  Backend &amp; Queues
                </span>
                <span className="font-semibold text-foreground">FastAPI · Celery · PostgreSQL</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border bg-surface-elevated/85 px-3.5 py-2.5 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-muted">
                  <Container className="h-4 w-4 text-indigo-400" />
                  Infra &amp; Proxy
                </span>
                <span className="font-semibold text-foreground">Docker · Nginx · Oracle Cloud</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border bg-surface-elevated/85 px-3.5 py-2.5 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-muted">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  QA &amp; CI/CD
                </span>
                <span className="font-semibold text-foreground">Pytest · Postman · Actions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom scroll indicator */}
      <div className="relative z-10 flex justify-center border-t border-border/40 bg-background/60 py-2.5 backdrop-blur-sm">
        <Link
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition hover:text-primary"
        >
          <span>Scroll to explore</span>
          <span aria-hidden="true" className="animate-bounce text-primary">↓</span>
        </Link>
      </div>
    </section>
  );
}
