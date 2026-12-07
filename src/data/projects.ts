import { ProjectCaseStudy } from "@/types";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "jobradar-ai",
    title: "JobRadar AI",
    subtitle: "Multi-Tenant Career Intelligence & Job Automation SaaS",
    role: "Full-Stack & Cloud Developer",
    period: "2026",
    summary:
      "Multi-tenant FastAPI and PostgreSQL career intelligence SaaS with distributed Celery/Redis scraping queues, real-time Telegram alerts, Kanban pipeline tracking, and Prometheus/Grafana observability.",
    problem:
      "Job seekers and engineering candidates struggle to track fragmented postings across multiple job boards, quantify resume-to-role skill gaps, and manage application stages without manual spreadsheets.",
    solution:
      "Engineered a multi-tenant RESTful API with FastAPI, SQLAlchemy ORM, and PostgreSQL, decoupling multi-board scraping into Celery + Redis background workers with live Telegram bot notifications, an interactive drag-and-drop Kanban dashboard, and a calibrated resume-matching scorer—all containerized behind a hardened Nginx reverse proxy with Prometheus/Grafana monitoring.",
    impact: [
      "Decoupled multi-board scraping into distributed Celery & Redis queues with real-time Telegram bot integration.",
      "Delivered an interactive Kanban pipeline dashboard with drag-and-drop stage tracking, async task polling, skill-gap detection, and tailored recruiter outreach generation.",
      "Hardened Docker Compose deployment behind Nginx (rate limiting, Let's Encrypt SSL) with Prometheus/Grafana telemetry and a 24-test Pytest CI/CD pipeline via GitHub Actions.",
    ],
    highlights: [
      "Engineered a multi-tenant RESTful API using FastAPI, SQLAlchemy ORM, and PostgreSQL, decoupling multi-board web scraping into distributed Celery and Redis background task queues with real-time Telegram bot integration.",
      "Built an interactive Kanban pipeline web dashboard featuring drag-and-drop stage tracking, live async task polling, and a calibrated resume-matching scorer with skill-gap detection and tailored recruiter outreach generation.",
      "Containerized the full stack with Docker Compose behind a hardened Nginx reverse proxy (rate limiting, Let's Encrypt SSL), instrumented Prometheus/Grafana telemetry dashboards, and automated a 24-test Pytest CI/CD pipeline via GitHub Actions.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Docker",
      "Nginx",
      "Prometheus",
      "Grafana",
      "Pytest",
      "GitHub Actions",
    ],
    metrics: [
      { label: "Architecture", value: "Multi-Tenant" },
      { label: "Async Queue", value: "Celery + Redis" },
      { label: "CI Suite", value: "24 Pytest" },
    ],
    architecture: {
      steps: [
        {
          layer: "Edge & Security",
          title: "Hardened Nginx Reverse Proxy",
          detail: "Enforces rate limiting, Let's Encrypt SSL termination, and clean routing.",
        },
        {
          layer: "API & Auth",
          title: "FastAPI + SQLAlchemy + PostgreSQL",
          detail: "Multi-tenant RESTful API managing users, Kanban stages, and calibrated resume match scores.",
        },
        {
          layer: "Async Workers",
          title: "Celery + Redis + Telegram Bot",
          detail: "Distributed background queues for multi-board scraping, skill-gap detection, and instant alerts.",
        },
        {
          layer: "Observability & CI",
          title: "Prometheus, Grafana & GitHub Actions",
          detail: "Live container/API telemetry dashboards backed by an automated 24-test Pytest pipeline.",
        },
      ],
    },
    featured: true,
  },
  {
    slug: "velocity-engine",
    title: "Velocity Engine",
    subtitle: "Hardware Telemetry & Observability Platform",
    role: "Developer",
    period: "2025 – 2026",
    summary:
      "Modular telemetry logging pipeline and containerized monitoring platform streaming live hardware and system metrics to a centralized observability dashboard.",
    problem:
      "Distributed hardware nodes and backend services lacked unified, real-time visibility into operational metrics, making performance bottlenecks and uptime regressions slow to diagnose.",
    solution:
      "Built a modular Python and Node.js telemetry harvesting pipeline feeding structured RESTful APIs into PostgreSQL and Prometheus/Grafana-style observability views, fully containerized with Docker for deterministic cloud deployment.",
    impact: [
      "Unified live system and hardware metric streaming under strict operational specifications.",
      "Eliminated environment drift by containerizing core monitoring services with Docker.",
      "Enabled fast root-cause diagnostics through centralized time-series visualization workflows.",
    ],
    highlights: [
      "Designed a modular telemetry logging pipeline using Python and Node.js to harvest and log live system metrics under strict operational specifications.",
      "Engineered RESTful API integration workflows to stream live system metrics and hardware status to a centralized visualization dashboard.",
      "Containerized core monitoring services using Docker to maintain consistent uptime and deployment stability on cloud platforms.",
    ],
    techStack: [
      "Python",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "RESTful APIs",
      "Prometheus / Grafana",
    ],
    metrics: [
      { label: "Pipeline Mode", value: "Real-Time" },
      { label: "Runtime", value: "Dockerized" },
      { label: "Storage", value: "PostgreSQL" },
    ],
    architecture: {
      steps: [
        {
          layer: "Edge / Hardware",
          title: "Metric Harvesters (Python)",
          detail: "Collect CPU, memory, sensor, and operational telemetry at fixed intervals.",
        },
        {
          layer: "Transport",
          title: "RESTful Ingestion API (Node.js)",
          detail: "Validates payloads, normalizes timestamps, and streams events downstream.",
        },
        {
          layer: "Persistence",
          title: "PostgreSQL Time-Series Store",
          detail: "Stores structured telemetry records with indexed timestamp queries.",
        },
        {
          layer: "Observability",
          title: "Prometheus / Grafana Dashboard",
          detail: "Visualizes hardware status, latency spikes, and uptime inside Docker containers.",
        },
      ],
    },
    featured: true,
  },
  {
    slug: "ecommerce-qa-suite",
    title: "E-Commerce QA Suite",
    subtitle: "Automated & Manual QA Testing Platform",
    role: "Software QA Lead",
    period: "2025",
    summary:
      "End-to-end API, browser, and database integrity verification suite ensuring reliable e-commerce checkout, payload validation, and structured defect triage.",
    problem:
      "E-commerce releases risked silent data corruption, broken checkout edge cases, and inconsistent API error handling between frontend forms and PostgreSQL persistence.",
    solution:
      "Led automated and manual QA using Postman collections, Python Selenium UI scripts, and direct PostgreSQL integrity queries, paired with standardized bug reports and end-user support guides.",
    impact: [
      "Caught edge-case payload and status-code regressions prior to user acceptance.",
      "Validated backend PostgreSQL state changes after every critical test execution.",
      "Accelerated developer turnaround via reproducible, structured bug reports.",
    ],
    highlights: [
      "Conducted automated and manual API testing using Postman to verify request-response payloads, status codes, and edge-case handling.",
      "Wrote SQL queries against PostgreSQL databases to validate backend data integrity and confirm data updates following execution of test cases.",
      "Documented structured bug reports and end-user support guides to accelerate developer resolution and improve platform usability.",
    ],
    techStack: [
      "Postman",
      "Python (Selenium)",
      "PostgreSQL",
      "RESTful APIs",
      "Git",
    ],
    metrics: [
      { label: "Role", value: "QA Lead" },
      { label: "Coverage", value: "API + UI + DB" },
      { label: "Validation", value: "SQL Verified" },
    ],
    architecture: {
      steps: [
        {
          layer: "UI Automation",
          title: "Python Selenium Suites",
          detail: "Simulates shopper journeys, cart mutations, and edge-case form inputs.",
        },
        {
          layer: "API Layer",
          title: "Postman Test Runners",
          detail: "Asserts HTTP status codes, JSON schemas, auth headers, and negative payloads.",
        },
        {
          layer: "Data Layer",
          title: "PostgreSQL Integrity Queries",
          detail: "Cross-checks order totals, inventory locks, and audit rows post-execution.",
        },
        {
          layer: "Reporting",
          title: "Bug Reports & Support Guides",
          detail: "Delivers reproducible steps, logs, and user documentation for rapid fixes.",
        },
      ],
    },
    featured: true,
  },
];
