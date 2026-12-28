"use client";

// components/MaterialCard.js
// Displays one learning material item with honest AI-generated / Admin verified badge,
// expandable notes preview, PDF download link, and optional "Mark complete" toggle.

import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";

export default function MaterialCard({
  material,
  subjectName,
  isCompleted = false,
  onToggleComplete,
}) {
  const [expanded, setExpanded] = useState(false);
  const isVerified = material.status === "Admin verified";

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge label={subjectName || material.subjectSlug} tone="indigo" />
        <StatusBadge label={material.type || "Study Notes"} tone="slate" />
        <StatusBadge
          label={isVerified ? "Admin verified" : "AI-generated"}
          tone={isVerified ? "emerald" : "amber"}
        />
        {isCompleted && <StatusBadge label="Completed" tone="blue" />}
      </div>

      <h3 className="mt-3 text-lg font-bold text-slate-900">{material.title}</h3>
      <p className="mt-1 text-xs font-medium text-indigo-700">Topic: {material.topic}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{material.summary}</p>

      {material.curriculumFlag && (
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          Note: {material.curriculumFlag}
        </p>
      )}

      {expanded && material.content && (
        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
          {material.content}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
        {material.content && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            {expanded ? "Hide Notes" : "Read Notes"}
          </button>
        )}

        {material.fileUrl && (
          <a
            href={material.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={material.fileName || undefined}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download PDF
          </a>
        )}

        {onToggleComplete && (
          <button
            type="button"
            onClick={() => onToggleComplete(material.id)}
            className={`ml-auto rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                : "border border-slate-300 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {isCompleted ? "Completed ✓" : "Mark as Done"}
          </button>
        )}
      </div>
    </article>
  );
}
