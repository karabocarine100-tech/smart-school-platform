// components/DashboardStats.js
// Reusable row of KPI metric cards used on both Student and Admin dashboards.

const TONE_MAP = {
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  sky: "bg-sky-50 text-sky-700 border-sky-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100",
};

export default function DashboardStats({ items = [] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const badgeStyle = TONE_MAP[item.tone] || TONE_MAP.indigo;
        return (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {item.label}
              </p>
              {item.tag && (
                <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${badgeStyle}`}>
                  {item.tag}
                </span>
              )}
            </div>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {item.value}
            </p>
            {item.hint && <p className="mt-1 text-xs text-slate-500">{item.hint}</p>}
          </div>
        );
      })}
    </div>
  );
}
