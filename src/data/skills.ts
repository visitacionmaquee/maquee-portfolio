import { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "iot-monitoring",
    title: "IoT & Monitoring Systems",
    icon: "Activity",
    accent: "from-blue-500 to-cyan-400",
    summary:
      "Hardware telemetry, live system metric harvesting, and centralized observability dashboards.",
    skills: [
      {
        name: "Hardware Telemetry & Observability",
        level: 92,
        description: "End-to-end live system and hardware metric logging pipelines.",
      },
      {
        name: "Prometheus & Grafana Dashboards",
        level: 88,
        description: "Time-series metric visualization, alerting thresholds, and health panels.",
      },
      {
        name: "Sensor-Data Streaming (REST)",
        level: 90,
        description: "Reliable streaming of device telemetry over structured RESTful APIs.",
      },
      {
        name: "System Performance Monitoring",
        level: 89,
        description: "Continuous SLA tracking under strict operational specifications.",
      },
    ],
  },
  {
    id: "programming-databases",
    title: "Programming & Databases",
    icon: "Database",
    accent: "from-indigo-500 to-blue-500",
    summary:
      "Strong Computer Engineering fundamentals across backend services, relational schemas, and web apps.",
    skills: [
      {
        name: "Python",
        level: 91,
        description: "Telemetry collectors, Selenium automation, and backend services.",
      },
      {
        name: "Node.js & TypeScript",
        level: 88,
        description: "REST APIs, Next.js full-stack apps, and async event workflows.",
      },
      {
        name: "PostgreSQL & SQL",
        level: 90,
        description: "Schema design, query optimization, and backend data integrity validation.",
      },
      {
        name: "Data Integrity Validation",
        level: 92,
        description: "Verification queries confirming transactional consistency across test runs.",
      },
    ],
  },
  {
    id: "networking-cloud",
    title: "Networking & Cloud",
    icon: "Cloud",
    accent: "from-cyan-500 to-teal-400",
    summary:
      "Containerized cloud deployments, Linux administration, and resilient client-server communication.",
    skills: [
      {
        name: "Docker Containerization",
        level: 87,
        description: "Isolated service packaging for consistent cloud uptime and deployments.",
      },
      {
        name: "Oracle Cloud Deployment",
        level: 84,
        description: "Cloud VM provisioning, networking, and production service hosting.",
      },
      {
        name: "RESTful APIs & Client-Server",
        level: 91,
        description: "Structured payload contracts, status codes, and edge-case handling.",
      },
      {
        name: "Linux Systems Administration",
        level: 85,
        description: "CLI operations, systemd services, logs, and server hardening.",
      },
    ],
  },
  {
    id: "testing-compliance",
    title: "Testing, Docs & Compliance",
    icon: "ShieldCheck",
    accent: "from-emerald-500 to-cyan-500",
    summary:
      "Systematic QA engineering, clear technical specifications, and business-aligned execution.",
    skills: [
      {
        name: "Postman API Testing",
        level: 93,
        description: "Automated & manual request-response payload and edge-case verification.",
      },
      {
        name: "Selenium (Python) Automation",
        level: 88,
        description: "End-to-end browser regression suites and user acceptance flows.",
      },
      {
        name: "Technical Specs & Guidelines",
        level: 92,
        description: "Maintainable code documentation, design guidelines, and support guides.",
      },
      {
        name: "System Integration & UAT",
        level: 90,
        description: "Bridging business requirements and engineering acceptance criteria.",
      },
    ],
  },
];
