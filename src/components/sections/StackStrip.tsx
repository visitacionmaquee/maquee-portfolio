const STACK_ITEMS = [
  "Python",
  "FastAPI",
  "Next.js",
  "PostgreSQL",
  "Celery & Redis",
  "Docker",
  "Nginx",
  "Prometheus",
  "Grafana",
  "GitHub Actions",
  "Huawei Cloud",
];

export function StackStrip() {
  return (
    <div
      aria-label="Core engineering stack"
      className="border-b border-border bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 py-4 text-white shadow-inner"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 sm:px-6">
        {STACK_ITEMS.map((item) => (
          <span
            key={item}
            className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white/95"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
