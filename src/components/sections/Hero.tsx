"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Code2 } from "lucide-react";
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
        className="pointer-events-none absolute left-1/2 top-16 h-[460px] w-[660px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-600/25 via-cyan-500/20 to-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 pb-0 pt-8 sm:px-6 sm:pt-12">
        {/* Top centered live telemetry pill */}
        <div className="flex justify-center">
          <VisitCounter page="/" />
        </div>

        {/* 3-Column Editorial Hero anchored cleanly to fill the initial viewport */}
        <div className="mt-8 grid items-end gap-8 lg:mt-auto lg:grid-cols-12">
          {/* Left: Bold Display Name + Intro + CTA */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pb-6 text-center lg:col-span-4 lg:pb-16 lg:text-left"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              I AM
            </p>
            <h1 className="mt-1 text-4xl font-black uppercase tracking-tight text-foreground sm:text-5xl">
              {SITE_CONFIG.name}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-glow transition hover:opacity-95"
              >
                View My Work
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={SITE_CONFIG.resumePath}
                download="Engr-Maquee-Visitacion-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-foreground transition hover:border-primary/50"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Center: Portrait Photo with soft dark vignette */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex justify-center lg:col-span-4"
          >
            <div className="relative h-[360px] w-[280px] overflow-hidden rounded-t-[2.25rem] border border-b-0 border-border/80 bg-surface-elevated shadow-2xl sm:h-[420px] sm:w-[320px]">
              <Image
                src="/images/profile.jpg"
                alt={SITE_CONFIG.name}
                fill
                priority
                sizes="(max-width: 640px) 280px, 320px"
                className="object-cover object-top"
              />
              {/* Bottom fade into dark canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/70 to-transparent"
              />
            </div>
          </motion.div>

          {/* Right: Bold Role Statement + Live Stack */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="pb-10 text-center lg:col-span-4 lg:pb-16 lg:text-right"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              <Code2 className="h-4 w-4" />
              <span>Systems &amp; Cloud</span>
            </div>

            <p className="mt-2 text-3xl font-black uppercase leading-tight tracking-tight text-foreground sm:text-4xl">
              A FULL-STACK
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                &amp; CLOUD ENGINEER
              </span>
            </p>

            <div className="mt-4 flex min-h-[1.75rem] items-center justify-center font-mono text-xs font-medium text-primary lg:justify-end">
              <span className="mr-1.5 text-accent">&gt;</span>
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-primary"
              />
            </div>

            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated/80 px-3.5 py-2 font-mono text-[11px] text-muted backdrop-blur-sm lg:justify-end">
              <span className="whitespace-nowrap">Prometheus · Grafana</span>
              <span className="text-border" aria-hidden="true">·</span>
              <span className="whitespace-nowrap">FastAPI · Next.js · Docker</span>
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
