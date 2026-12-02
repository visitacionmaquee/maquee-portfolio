export interface SkillItem {
  name: string;
  level: number;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  accent: string;
  summary: string;
  skills: SkillItem[];
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  architecture: {
    steps: { title: string; detail: string; layer: string }[];
  };
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  type: "work" | "education";
  title: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: "Cloud" | "AI" | "ICT";
  date: string;
  description: string;
  badgeCode: string;
}

export interface VisitStatsSummary {
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
  activeNow: number;
  source: "supabase" | "local";
}

export interface VisitRecord {
  id: string;
  page: string;
  visitor_hash: string | null;
  device_type: string | null;
  country: string | null;
  referrer: string | null;
  created_at: string;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
