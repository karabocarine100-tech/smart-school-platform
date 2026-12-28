// components/StatusBadge.js
// Reusable pill badge for categories, content verification status, and quiz feedback.

const TONE_CLASSES = {
  blue: "bg-blue-50 text-blue-800 border-blue-200",
  indigo: "bg-indigo-50 text-indigo-800 border-indigo-200",
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  rose: "bg-rose-50 text-rose-800 border-rose-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  violet: "bg-violet-50 text-violet-800 border-violet-200",
};

export default function StatusBadge({ label, tone = "slate", className = "" }) {
  const toneStyle = TONE_CLASSES[tone] || TONE_CLASSES.slate;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${toneStyle} ${className}`}
    >
      {label}
    </span>
  );
}
