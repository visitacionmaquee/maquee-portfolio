# Engr. Maquee Reinhart P. Visitacion — Portfolio & SaaS Platform

A production-ready, SaaS-enabled developer portfolio and interactive resume built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Supabase (PostgreSQL + Realtime + Auth)**, and automated **GitHub Actions CI/CD** deploying to **Vercel**.

---

## Table of Contents

- [Overview & Highlights](#overview--highlights)
- [Tech Stack](#tech-stack)
- [Architecture & SaaS Features](#architecture--saas-features)
- [Project Structure](#project-structure)
- [Getting Started Locally](#getting-started-locally)
- [Environment Variables](#environment-variables)
- [Supabase Database & Realtime Setup](#supabase-database--realtime-setup)
- [Email Forwarding (Resend)](#email-forwarding-resend)
- [Admin Console Guide](#admin-console-guide)
- [CI/CD Pipeline & Vercel Deployment](#cicd-pipeline--vercel-deployment)
- [Testing & Quality Checks](#testing--quality-checks)
- [Contact](#contact)

---

## Overview & Highlights

- **Interactive Engineering Portfolio**: Tailored to showcase hardware telemetry, cloud infrastructure, full-stack engineering, and QA automation experience.
- **Live SaaS Visit Counter**: Tracks total visits, unique visitors (via SHA-256 anonymized visitor hashes), daily counts, and active viewers in real time.
- **Dedicated Project Case Studies**: Deep-dive architecture pages under `/projects` and `/projects/[slug]` covering **Velocity Engine** and **E-Commerce QA Suite**.
- **Auth-Protected Admin Console (`/admin`)**: Monitor 7-day visit trends, device & page breakdowns, system health, and contact form messages with read/unread state management.
- **Dual-Mode Persistence**: Connects seamlessly to **Supabase PostgreSQL** in production and automatically falls back to an in-memory telemetry store for zero-config local previews and CI testing.
- **Automated CI/CD**: Three GitHub Actions workflows handle quality gates, PR preview deployments, Lighthouse CI audits, and production Vercel deployments.

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | SSR/SSG, API routes, metadata & sitemap generation |
| **Language** | TypeScript 5 | End-to-end strict type safety |
| **Styling & UI** | Tailwind CSS + `next-themes` | Responsive design system with Dark / Light mode toggle |
| **Motion** | Framer Motion | Scroll reveals & telemetry micro-interactions (respects `prefers-reduced-motion`) |
| **Icons** | Lucide React | Crisp UI & telemetry icons |
| **Forms & Validation** | React Hook Form + Zod | Client and server schema validation |
| **Database & Realtime** | Supabase (PostgreSQL) | Visit analytics, message inbox, live counter updates, admin auth |
| **Email Delivery** | Resend | Forwards contact form submissions directly to Gmail |
| **Testing** | Vitest + Testing Library | Unit, API route, and component tests |
| **CI/CD & Hosting** | GitHub Actions + Vercel + Lighthouse CI | Automated checks, PR previews, and production deployment |

---

## Architecture & SaaS Features

### 1. Portfolio Sections (`/`)
- **Hero (`Hero.tsx`)**: Animated specialty role ticker, live visit counter pill, resume PDF download (`/resume.pdf`), and an engineering telemetry status panel.
- **About (`About.tsx`)**: Computer Engineering background (Bulacan State University), working style, and key metrics.
- **Skills (`Skills.tsx`)**: Four core domains — *IoT & Monitoring Systems*, *Programming & Databases*, *Networking & Cloud*, and *Testing, Docs & Compliance*.
- **Projects (`Projects.tsx`)**: Summary cards linking to full architectural case studies (`/projects/velocity-engine` and `/projects/ecommerce-qa-suite`).
- **Experience (`Experience.tsx`)**: Animated vertical timeline featuring internship experience at *Milky Way Control and Power Services* and *BSCpE* education.
- **Certifications (`Certifications.tsx`)**: Filterable (`All`, `Cloud`, `AI`) badge grid of 5 Huawei ICT Academy / Huawei Talent certifications.
- **Contact (`Contact.tsx`)**: Validated contact form saving messages to `/api/contact` with optional Resend email delivery.

### 2. Visit Counter & Analytics Pipeline
1. Client loads page → [`useVisitCounter`](src/hooks/useVisitCounter.ts) calls `POST /api/visit`.
2. [`visit/route.ts`](src/app/api/visit/route.ts) derives an anonymized `visitor_hash`, detects device type, reads Vercel geo headers (`x-vercel-ip-country`, `x-vercel-ip-city`), and records the event via [`analytics-store.ts`](src/lib/analytics-store.ts).
3. When Supabase is configured, [`VisitCounter.tsx`](src/components/shared/VisitCounter.tsx) subscribes to `postgres_changes` on `public.visits` for live increments across active tabs.

### 3. API Routes
| Endpoint | Method | Auth | Description |
|---|---|---|---|
| `/api/health` | `GET` | Public | Health check & Supabase configuration status |
| `/api/visit` | `GET` | Public | Returns aggregated visit summary (`totalVisits`, `uniqueVisitors`, `todayVisits`, `activeNow`) |
| `/api/visit` | `POST` | Public | Records a page visit and returns updated stats |
| `/api/contact` | `POST` | Public | Validates and persists a contact message (+ sends email if Resend is configured) |
| `/api/admin/auth` | `GET`, `POST`, `DELETE` | Cookie | Admin login/logout/session status using HMAC-signed HTTP-only cookies |
| `/api/admin/analytics` | `GET` | Admin | 7-day trend, top pages, device & country breakdown, recent visits |
| `/api/admin/messages` | `GET`, `PATCH` | Admin | Lists contact inbox messages and toggles read/unread status |

---

## Project Structure

```text
maquee-portfolio/
├── .github/
│   └── workflows/
│       ├── ci.yml                  # Lint, type-check, Vitest, build, Lighthouse CI
│       ├── preview.yml             # Vercel PR preview deployment + PR comment
│       └── deploy.yml              # Production deployment on main + /api/health check
├── public/
│   └── resume.pdf                  # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── admin/                  # Admin console routes (/admin, /analytics, /messages)
│   │   ├── api/                    # Serverless API route handlers
│   │   ├── projects/               # Case studies index & [slug] dynamic routes
│   │   ├── globals.css             # Theme tokens & grid backdrop
│   │   ├── layout.tsx              # Root layout, metadata, ThemeProvider, Navbar, Footer
│   │   ├── page.tsx                # Main portfolio landing page
│   │   ├── robots.ts               # Search crawler rules
│   │   └── sitemap.ts              # Dynamic XML sitemap
│   ├── components/
│   │   ├── admin/                  # AdminClientView dashboard
│   │   ├── layout/                 # Navbar, Footer, ThemeProvider, ThemeToggle
│   │   ├── sections/               # Hero, About, Skills, Projects, Experience, Certifications, Contact
│   │   └── shared/                 # MotionPrimitives, SectionHeading, VisitCounter
│   ├── data/                       # Typed resume content (skills, projects, experience, certifications)
│   ├── hooks/                      # useVisitCounter hook
│   ├── lib/                        # analytics-store, admin-auth, supabase, constants, utils
│   └── types/                      # TypeScript domain interfaces
├── supabase/
│   └── migrations/
│       └── 001_initial.sql         # Tables, indexes, RLS policies, Realtime publication
├── tests/
│   ├── api/                        # API route integration tests
│   ├── components/                 # Component unit tests
│   └── setup.ts                    # Vitest + jsdom setup
├── .env.example                    # Environment variable template
├── lighthouserc.json               # Lighthouse CI thresholds
├── next.config.mjs
├── tailwind.config.ts
└── vitest.config.ts
```

---

## Getting Started Locally

### Prerequisites
- **Node.js** `>= 18` (tested on Node `v24.5.0`)
- **npm** `>= 9`
- **Git**

### Installation

```bash
git clone https://github.com/visitacionmaquee/maquee-portfolio.git
cd maquee-portfolio
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** Without `.env.local` configured, the portfolio automatically runs in **Local Telemetry Store** mode so the visit counter, contact form, and Admin Console work immediately.

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure as needed:

```env
# Supabase (PostgreSQL + Auth + Realtime)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Email Forwarding (Resend)
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=visitacionmaquee@gmail.com

# Admin Passcode (used for single-owner / local fallback login)
ADMIN_DEMO_PASSCODE=maquee-admin-2026

# Canonical Site URL (used for OpenGraph, sitemap.xml, robots.txt)
NEXT_PUBLIC_SITE_URL=https://visitacion.dev
```

---

## Supabase Database & Realtime Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run [`supabase/migrations/001_initial.sql`](supabase/migrations/001_initial.sql). This creates:
   - `public.visits` — Page visit telemetry with indexes on `created_at`, `page`, and `visitor_hash`.
   - `public.visit_stats_daily` — Daily aggregate statistics table.
   - `public.messages` — Contact form submissions with `is_read` status.
   - Row Level Security (RLS) policies and Realtime publication on `public.visits`.
3. (Optional) Create an admin user in **Authentication → Users** if you want to sign in to `/admin` with Supabase email & password.
4. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` and Vercel environment variables.

---

## Email Forwarding (Resend)

1. Create a free API key at [resend.com](https://resend.com).
2. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `.env.local` and Vercel.
3. Contact form submissions will both save to the `messages` table and forward to your inbox.

---

## Admin Console Guide

Navigate to `/admin` (or `/admin/analytics`, `/admin/messages`):
- **Local / Passcode Unlock**: Enter `ADMIN_DEMO_PASSCODE` (default: `maquee-admin-2026`).
- **Supabase Auth Unlock**: When Supabase is configured, enter your Supabase Auth email and password.
- **Capabilities**:
  - View **Total Visits**, **Unique Visitors**, **Visits Today**, and **Unread Messages**.
  - Inspect the **7-Day Visit Trend** bar chart, **Device Breakdown**, and **Top Pages**.
  - Read contact inquiries and toggle **Mark Read / Mark Unread**.
  - Check live storage mode (`Supabase PostgreSQL` vs `Local Telemetry Store`) and `/api/health`.

---

## CI/CD Pipeline & Vercel Deployment

### Workflows Included
1. **`ci.yml`** (runs on push to `main`, `develop`, `feature/**`, and PRs to `main`):
   - `npm run lint` (ESLint)
   - `npm run type-check` (`tsc --noEmit`)
   - `npm test` (Vitest)
   - `npm run build` (`next build`)
   - Lighthouse CI audit (`lighthouserc.json` — enforces `>= 90` on Accessibility & SEO and warns below `90` on Performance & Best Practices)
2. **`preview.yml`** (runs on PRs targeting `main`):
   - Builds and deploys a Vercel Preview URL and posts the URL automatically as a PR comment.
3. **`deploy.yml`** (runs on push to `main` or manual dispatch):
   - Re-verifies lint, type-check, and tests, deploys to Vercel Production, and runs a post-deploy health check against `/api/health`.

### Required GitHub Repository Secrets
In GitHub, go to **Settings → Secrets and variables → Actions** and add:
- `VERCEL_TOKEN` — Vercel Personal Access Token
- `VERCEL_ORG_ID` — Found in `.vercel/project.json` after `vercel link`
- `VERCEL_PROJECT_ID` — Found in `.vercel/project.json` after `vercel link`

---

## Testing & Quality Checks

```bash
npm run lint          # ESLint check
npm run type-check    # TypeScript compiler check (tsc --noEmit)
npm test              # Vitest API & component test suite
npm run format:check  # Prettier formatting check
npm run build         # Production Next.js build
```

---

## Contact

**Engr. Maquee Reinhart P. Visitacion**  
Pulilan, Bulacan, Philippines  
Email: `visitacionmaquee@gmail.com`  
GitHub: [github.com/visitacionmaquee](https://github.com/visitacionmaquee)
