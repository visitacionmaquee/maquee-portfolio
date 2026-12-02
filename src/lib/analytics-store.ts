import crypto from "crypto";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { ContactMessageRecord, VisitRecord, VisitStatsSummary } from "@/types";

interface LocalStore {
  visits: VisitRecord[];
  messages: ContactMessageRecord[];
  activeSessions: Map<string, number>;
}

const globalForStore = globalThis as unknown as { __portfolioStore?: LocalStore };

function getLocalStore(): LocalStore {
  if (!globalForStore.__portfolioStore) {
    const now = Date.now();
    globalForStore.__portfolioStore = {
      visits: [
        {
          id: "seed-1",
          page: "/",
          visitor_hash: "seed-visitor-1",
          device_type: "Desktop",
          country: "PH",
          referrer: "direct",
          created_at: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(),
        },
        {
          id: "seed-2",
          page: "/projects/velocity-engine",
          visitor_hash: "seed-visitor-2",
          device_type: "Mobile",
          country: "PH",
          referrer: "linkedin.com",
          created_at: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
        },
        {
          id: "seed-3",
          page: "/",
          visitor_hash: "seed-visitor-3",
          device_type: "Desktop",
          country: "SG",
          referrer: "github.com",
          created_at: new Date(now - 1000 * 60 * 45).toISOString(),
        },
      ],
      messages: [
        {
          id: "msg-seed-1",
          name: "Tech Recruiter (Sample)",
          email: "talent@example.com",
          subject: "Systems & Cloud Engineer Interview",
          message:
            "Hi Engr. Visitacion, we reviewed your Velocity Engine telemetry platform and Huawei cloud certifications. Would love to connect!",
          is_read: false,
          created_at: new Date(now - 1000 * 60 * 60 * 4).toISOString(),
        },
      ],
      activeSessions: new Map<string, number>(),
    };
  }
  return globalForStore.__portfolioStore;
}

export function hashVisitorIdentity(ip: string, userAgent: string): string {
  return crypto.createHash("sha256").update(`${ip}:${userAgent}`).digest("hex").slice(0, 16);
}

function pruneActiveSessions(map: Map<string, number>): number {
  const cutoff = Date.now() - 5 * 60 * 1000;
  Array.from(map.entries()).forEach(([key, ts]) => {
    if (ts < cutoff) map.delete(key);
  });
  return Math.max(1, map.size);
}

export async function recordVisit(input: {
  page: string;
  visitorHash: string;
  userAgent: string;
  referrer: string;
  country: string;
  city: string;
  deviceType: string;
}): Promise<VisitStatsSummary> {
  const store = getLocalStore();
  store.activeSessions.set(input.visitorHash, Date.now());
  const activeNow = pruneActiveSessions(store.activeSessions);

  const supabase = getSupabaseAdminClient();
  if (supabase) {
    await supabase.from("visits").insert({
      page: input.page,
      visitor_hash: input.visitorHash,
      user_agent: input.userAgent,
      referrer: input.referrer || "direct",
      country: input.country || "Unknown",
      city: input.city || "Unknown",
      device_type: input.deviceType,
    });

    return getVisitStats(activeNow);
  }

  store.visits.unshift({
    id: crypto.randomUUID(),
    page: input.page,
    visitor_hash: input.visitorHash,
    device_type: input.deviceType,
    country: input.country || "Unknown",
    referrer: input.referrer || "direct",
    created_at: new Date().toISOString(),
  });

  return getVisitStats(activeNow);
}

export async function getVisitStats(activeOverride?: number): Promise<VisitStatsSummary> {
  const store = getLocalStore();
  const activeNow = activeOverride ?? pruneActiveSessions(store.activeSessions);
  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);

  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { data, count } = await supabase
      .from("visits")
      .select("visitor_hash, created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(1000);

    const rows = data || [];
    const unique = new Set(rows.map((r) => r.visitor_hash).filter(Boolean)).size;
    const today = rows.filter((r) => new Date(r.created_at) >= startOfToday).length;

    return {
      totalVisits: count ?? rows.length,
      uniqueVisitors: unique,
      todayVisits: today,
      activeNow,
      source: "supabase",
    };
  }

  const unique = new Set(store.visits.map((v) => v.visitor_hash).filter(Boolean)).size;
  const today = store.visits.filter((v) => new Date(v.created_at) >= startOfToday).length;

  return {
    totalVisits: store.visits.length,
    uniqueVisitors: unique,
    todayVisits: today,
    activeNow,
    source: "local",
  };
}

export interface AnalyticsSnapshot {
  summary: VisitStatsSummary;
  dailySeries: { date: string; visits: number }[];
  topPages: { page: string; count: number }[];
  deviceBreakdown: { device: string; count: number }[];
  countryBreakdown: { country: string; count: number }[];
  recentVisits: VisitRecord[];
}

export async function getAnalyticsSnapshot(): Promise<AnalyticsSnapshot> {
  const summary = await getVisitStats();
  const supabase = getSupabaseAdminClient();

  let records: VisitRecord[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("visits")
      .select("id, page, visitor_hash, device_type, country, referrer, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    records = (data as VisitRecord[]) || [];
  } else {
    records = getLocalStore().visits.slice(0, 200);
  }

  const pageMap = new Map<string, number>();
  const deviceMap = new Map<string, number>();
  const countryMap = new Map<string, number>();
  const dayMap = new Map<string, number>();

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    dayMap.set(d, 0);
  }

  for (const row of records) {
    pageMap.set(row.page, (pageMap.get(row.page) || 0) + 1);
    const dev = row.device_type || "Desktop";
    deviceMap.set(dev, (deviceMap.get(dev) || 0) + 1);
    const country = row.country || "Unknown";
    countryMap.set(country, (countryMap.get(country) || 0) + 1);
    const dayKey = row.created_at.slice(0, 10);
    if (dayMap.has(dayKey)) {
      dayMap.set(dayKey, (dayMap.get(dayKey) || 0) + 1);
    }
  }

  return {
    summary,
    dailySeries: Array.from(dayMap.entries()).map(([date, visits]) => ({ date, visits })),
    topPages: Array.from(pageMap.entries())
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6),
    deviceBreakdown: Array.from(deviceMap.entries())
      .map(([device, count]) => ({ device, count }))
      .sort((a, b) => b.count - a.count),
    countryBreakdown: Array.from(countryMap.entries())
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6),
    recentVisits: records.slice(0, 12),
  };
}

export async function saveContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ id: string; source: "supabase" | "local" }> {
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("messages")
      .insert({
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
      })
      .select("id")
      .single();

    if (!error && data) {
      return { id: data.id, source: "supabase" };
    }
  }

  const record: ContactMessageRecord = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    is_read: false,
    created_at: new Date().toISOString(),
  };
  getLocalStore().messages.unshift(record);
  return { id: record.id, source: "local" };
}

export async function listContactMessages(): Promise<ContactMessageRecord[]> {
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { data } = await supabase
      .from("messages")
      .select("id, name, email, subject, message, is_read, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    return (data as ContactMessageRecord[]) || [];
  }
  return getLocalStore().messages;
}

export async function updateMessageReadStatus(
  id: string,
  isRead: boolean
): Promise<boolean> {
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { error } = await supabase
      .from("messages")
      .update({ is_read: isRead })
      .eq("id", id);
    return !error;
  }

  const target = getLocalStore().messages.find((m) => m.id === id);
  if (!target) return false;
  target.is_read = isRead;
  return true;
}
