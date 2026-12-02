"use client";

import * as React from "react";
import Link from "next/link";
import {
  BarChart3,
  Mail,
  Lock,
  LogOut,
  Activity,
  Users,
  Eye,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Monitor,
  Globe,
  Database,
} from "lucide-react";
import type { AnalyticsSnapshot } from "@/lib/analytics-store";
import type { ContactMessageRecord } from "@/types";
import { cn, formatCount } from "@/lib/utils";

type AdminTab = "overview" | "analytics" | "messages";

interface AdminClientViewProps {
  initialAuthenticated: boolean;
  supabaseConfigured: boolean;
  defaultTab?: AdminTab;
}

export function AdminClientView({
  initialAuthenticated,
  supabaseConfigured,
  defaultTab = "overview",
}: AdminClientViewProps) {
  const [authenticated, setAuthenticated] = React.useState(initialAuthenticated);
  const [tab, setTab] = React.useState<AdminTab>(defaultTab);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [authError, setAuthError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const [analytics, setAnalytics] = React.useState<AnalyticsSnapshot | null>(null);
  const [messages, setMessages] = React.useState<ContactMessageRecord[]>([]);
  const [loadingData, setLoadingData] = React.useState(false);

  const loadDashboardData = React.useCallback(async () => {
    setLoadingData(true);
    try {
      const [analyticsRes, messagesRes] = await Promise.all([
        fetch("/api/admin/analytics"),
        fetch("/api/admin/messages"),
      ]);
      if (analyticsRes.status === 401 || messagesRes.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (analyticsRes.ok) {
        setAnalytics(await analyticsRes.json());
      }
      if (messagesRes.ok) {
        const msgJson = await messagesRes.json();
        setMessages(msgJson.messages || []);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  React.useEffect(() => {
    if (authenticated) {
      loadDashboardData();
    }
  }, [authenticated, loadDashboardData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Sign in failed");
        return;
      }
      setAuthenticated(true);
    } catch {
      setAuthError("Unable to authenticate right now.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setPassword("");
  }

  async function handleToggleRead(msg: ContactMessageRecord) {
    const nextRead = !msg.is_read;
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, is_read: nextRead } : m))
    );
    await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: msg.id, is_read: nextRead }),
    });
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-xl sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-foreground">SaaS Admin Console</h1>
          <p className="mt-1 text-sm text-muted">
            Sign in to view real-time visit telemetry, inbox messages, and CI/CD health.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {supabaseConfigured && (
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Admin Email (Supabase Auth)
                </label>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="visitacionmaquee@gmail.com"
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                {supabaseConfigured ? "Password or Admin Passcode" : "Admin Passcode"}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin passcode"
                className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-500">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60"
            >
              {submitting ? "Verifying..." : "Unlock Console"}
            </button>
          </form>

          {!supabaseConfigured && (
            <div className="mt-5 rounded-xl border border-border bg-surface p-3 text-xs text-muted">
              <strong className="text-foreground">Local Preview Mode:</strong> Default passcode is{" "}
              <code className="whitespace-nowrap rounded bg-background px-1.5 py-0.5 font-mono text-primary">
                maquee-admin-2026
              </code>{" "}
              (configurable via <code className="font-mono">ADMIN_DEMO_PASSCODE</code>).
            </div>
          )}
        </div>
      </div>
    );
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;
  const maxDaily = Math.max(
    1,
    ...(analytics?.dailySeries.map((d) => d.visits) || [1])
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-500">
            <Database className="h-3.5 w-3.5" />
            Storage: {analytics?.summary.source === "supabase" ? "Supabase PostgreSQL" : "Local Telemetry Store"}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground">
            Portfolio SaaS Console
          </h1>
          <p className="mt-1 text-sm text-muted">
            Monitor live traffic, visitor devices, contact inbox, and deployment health.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadDashboardData}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-foreground transition hover:border-primary/40"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loadingData && "animate-spin")} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-muted transition hover:text-rose-500"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("overview")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition",
            tab === "overview"
              ? "bg-primary text-white"
              : "border border-border bg-surface-elevated text-muted hover:text-foreground"
          )}
        >
          <Activity className="h-4 w-4" />
          Overview
        </button>
        <button
          type="button"
          onClick={() => setTab("analytics")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition",
            tab === "analytics"
              ? "bg-primary text-white"
              : "border border-border bg-surface-elevated text-muted hover:text-foreground"
          )}
        >
          <BarChart3 className="h-4 w-4" />
          Visit Analytics
        </button>
        <button
          type="button"
          onClick={() => setTab("messages")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition",
            tab === "messages"
              ? "bg-primary text-white"
              : "border border-border bg-surface-elevated text-muted hover:text-foreground"
          )}
        >
          <Mail className="h-4 w-4" />
          Messages
          {unreadCount > 0 && (
            <span className="rounded-full bg-cyan-400 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-950">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-surface-elevated p-5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Total Visits</span>
            <Eye className="h-4 w-4 text-primary" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-foreground">
            {analytics ? formatCount(analytics.summary.totalVisits) : "—"}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface-elevated p-5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Unique Visitors</span>
            <Users className="h-4 w-4 text-cyan-500" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-foreground">
            {analytics ? formatCount(analytics.summary.uniqueVisitors) : "—"}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface-elevated p-5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Visits Today</span>
            <Activity className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-foreground">
            {analytics ? formatCount(analytics.summary.todayVisits) : "—"}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface-elevated p-5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Unread Messages</span>
            <Mail className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-foreground">
            {unreadCount}
          </p>
        </div>
      </div>

      {(tab === "overview" || tab === "analytics") && analytics && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* 7-Day Traffic Chart */}
          <div className="rounded-2xl border border-border bg-surface-elevated p-6 lg:col-span-7">
            <h2 className="text-base font-bold text-foreground">7-Day Visit Trend</h2>
            <p className="text-xs text-muted">Daily recorded visits across portfolio routes</p>

            <div className="mt-6 flex h-48 items-end gap-3">
              {analytics.dailySeries.map((day) => {
                const heightPct = Math.max(8, Math.round((day.visits / maxDaily) * 100));
                return (
                  <div key={day.date} className="flex flex-1 flex-col items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-foreground">
                      {day.visits}
                    </span>
                    <div className="flex h-36 w-full items-end rounded-lg bg-surface p-1">
                      <div
                        className="w-full rounded-md bg-gradient-to-t from-blue-600 to-cyan-400 transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-muted">
                      {day.date.slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Device & Country Breakdown */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface-elevated p-6">
              <div className="flex items-center gap-2">
                <Monitor className="h-4 w-4 text-primary" />
                <h2 className="text-base font-bold text-foreground">Device Breakdown</h2>
              </div>
              <div className="mt-4 space-y-2.5">
                {analytics.deviceBreakdown.map((item) => (
                  <div key={item.device} className="flex items-center justify-between text-sm">
                    <span className="text-muted">{item.device}</span>
                    <span className="font-mono font-semibold text-foreground">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface-elevated p-6">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-cyan-500" />
                <h2 className="text-base font-bold text-foreground">Top Pages & Regions</h2>
              </div>
              <div className="mt-4 space-y-2.5">
                {analytics.topPages.map((p) => (
                  <div key={p.page} className="flex items-center justify-between text-xs">
                    <span className="truncate font-mono text-muted">{p.page}</span>
                    <span className="font-mono font-semibold text-foreground">{p.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "overview" && (
        <div className="mt-8 rounded-2xl border border-border bg-surface-elevated p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-foreground">System Health & CI/CD Status</h2>
                <p className="text-xs text-muted">
                  GitHub Actions pipeline: Lint → TypeCheck → Vitest → Next Build → Lighthouse → Vercel
                </p>
              </div>
            </div>
            <Link
              href="/api/health"
              target="_blank"
              className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-primary hover:border-primary/40"
            >
              GET /api/health
            </Link>
          </div>
        </div>
      )}

      {(tab === "overview" || tab === "messages") && (
        <div className="mt-8 rounded-2xl border border-border bg-surface-elevated p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">Contact Message Inbox</h2>
              <p className="text-xs text-muted">
                Submissions from the portfolio contact form
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {messages.length === 0 ? (
              <p className="rounded-xl border border-border bg-surface p-6 text-center text-sm text-muted">
                No messages received yet.
              </p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "rounded-xl border p-4 transition",
                    msg.is_read
                      ? "border-border bg-surface/50"
                      : "border-primary/40 bg-primary/5"
                  )}
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">{msg.name}</span>
                        <span className="font-mono text-xs text-primary">{msg.email}</span>
                        {!msg.is_read && (
                          <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                            New
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-foreground">{msg.subject}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleRead(msg)}
                      className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-muted transition hover:text-foreground"
                    >
                      <CheckCircle2
                        className={cn(
                          "h-3.5 w-3.5",
                          msg.is_read ? "text-emerald-500" : "text-muted"
                        )}
                      />
                      {msg.is_read ? "Mark Unread" : "Mark Read"}
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{msg.message}</p>
                  <p className="mt-2 font-mono text-[11px] text-muted">
                    {new Date(msg.created_at).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
