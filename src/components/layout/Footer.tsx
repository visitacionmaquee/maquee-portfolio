import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Editorial Footer Header matching reference */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 font-mono text-lg font-black text-white shadow-glow">
              {SITE_CONFIG.initials}
            </span>
            <div>
              <p className="text-base font-bold text-foreground">{SITE_CONFIG.name}</p>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>

          <div className="max-w-md md:text-right">
            <p className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
              Is there a fascinating <span className="italic text-cyan-400">project</span> brewing
              in your mind?
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 md:justify-end">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5 font-mono text-xs text-foreground transition hover:border-primary hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5 text-primary" />
                {SITE_CONFIG.email}
              </a>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-500">
                <ShieldCheck className="h-3.5 w-3.5" />
                CI/CD Ready
              </div>
            </div>
          </div>
        </div>

        {/* Bottom links & socials */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-muted">
            <Link href="/projects" className="hover:text-primary transition">
              Projects
            </Link>
            <Link href="/#about" className="hover:text-primary transition">
              About Me
            </Link>
            <Link href="/#skills" className="hover:text-primary transition">
              Skills
            </Link>
            <Link href="/#contact" className="hover:text-primary transition">
              Contact
            </Link>
            <Link href="/admin" className="hover:text-primary transition">
              Admin Console
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition hover:border-primary hover:text-primary"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition hover:border-primary hover:text-primary"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-6 text-xs text-muted sm:flex-row">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="font-mono">Next.js 14 · TypeScript · Supabase · GitHub Actions</p>
        </div>
      </div>
    </footer>
  );
}
