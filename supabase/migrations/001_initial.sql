-- Portfolio SaaS Database Schema
-- Run this in Supabase SQL Editor or via Supabase CLI

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Individual page visit events
CREATE TABLE IF NOT EXISTS public.visits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  page VARCHAR(255) NOT NULL,
  visitor_hash VARCHAR(64),
  user_agent TEXT,
  referrer TEXT,
  country VARCHAR(100) DEFAULT 'Unknown',
  city VARCHAR(100) DEFAULT 'Unknown',
  device_type VARCHAR(50) DEFAULT 'Desktop',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_visits_created_at ON public.visits (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_visits_page ON public.visits (page);
CREATE INDEX IF NOT EXISTS idx_visits_visitor_hash ON public.visits (visitor_hash);

-- 2. Aggregated daily visit stats
CREATE TABLE IF NOT EXISTS public.visit_stats_daily (
  date DATE PRIMARY KEY,
  total_visits INT DEFAULT 0 NOT NULL,
  unique_visitors INT DEFAULT 0 NOT NULL,
  top_pages JSONB DEFAULT '{}'::jsonb,
  top_countries JSONB DEFAULT '{}'::jsonb
);

-- 3. Contact form inbox
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_messages_created_at ON public.messages (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_is_read ON public.messages (is_read);

-- Enable Row Level Security
ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visit_stats_daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Policies: public can read aggregate stats via API (service role) or authenticated admin
CREATE POLICY "Authenticated users can read visits"
  ON public.visits FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can read daily stats"
  ON public.visit_stats_daily FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage messages"
  ON public.messages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Enable Realtime on visits so the live counter updates across connected clients
ALTER PUBLICATION supabase_realtime ADD TABLE public.visits;
