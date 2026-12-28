// components/PastPaperCard.js
// Reusable card for past examination papers (Section B).
// Clearly distinguishes placeholder templates from verified official PDFs.

import StatusBadge from "@/components/StatusBadge";

export default function PastPaperCard({ paper, subjectName }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge label={subjectName || paper.subjectSlug} tone="indigo" />
        <StatusBadge label={`Year ${paper.year}`} tone="blue" />
        <StatusBadge
          label={paper.isSamplePlaceholder ? "Placeholder template" : "Admin uploaded PDF"}
          tone={paper.isSamplePlaceholder ? "amber" : "emerald"}
        />
      </div>

      <h3 className="mt-3 text-lg font-bold text-slate-900">{paper.title}</h3>
      <p className="mt-1 text-xs font-medium text-slate-500">{paper.examBoard}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{paper.description}</p>

      <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-100 pt-4 mt-4">
        {paper.fileUrl ? (
          <>
            <a
              href={paper.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              View PDF
            </a>
            <a
              href={paper.fileUrl}
              download={paper.fileName || "past-paper.pdf"}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-800"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Paper
            </a>
          </>
        ) : (
          <span className="text-xs italic text-slate-400">No PDF attached yet.</span>
        )}
      </div>
    </article>
  );
}
