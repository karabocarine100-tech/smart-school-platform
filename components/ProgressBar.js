// components/ProgressBar.js
// Reusable horizontal progress indicator for quiz scores, lesson completion, and dashboards.

const BAR_COLORS = {
  indigo: "bg-indigo-600",
  emerald: "bg-emerald-600",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  blue: "bg-blue-600",
};

export default function ProgressBar({ value = 0, label, showPercent = true, tone = "indigo" }) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)));
  const fillClass = BAR_COLORS[tone] || BAR_COLORS.indigo;

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-600">
          <span>{label}</span>
          {showPercent && <span className="font-semibold text-slate-800">{safeValue}%</span>}
        </div>
      )}
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${fillClass}`}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
