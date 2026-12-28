// components/SubjectCard.js
// Reusable card representing one subject inside the unified subject library.

import Link from "next/link";
import SubjectIcon from "@/components/SubjectIcon";
import StatusBadge from "@/components/StatusBadge";

export default function SubjectCard({
  subject,
  materialCount = 0,
  practiceCount = 0,
  quizCount = 0,
}) {
  const isGeneral = subject.category === "General Subjects";

  return (
    <Link
      href={`/subjects/${subject.slug}`}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <SubjectIcon name={subject.icon} accent={subject.accent} size="lg" />
        <StatusBadge
          label={subject.category}
          tone={isGeneral ? "indigo" : "emerald"}
        />
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-800">
        {subject.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {subject.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
        <span>{subject.topics?.length || 0} topics</span>
        {materialCount > 0 && <span>{materialCount} notes</span>}
        {practiceCount > 0 && <span>{practiceCount} practice Qs</span>}
        {quizCount > 0 && <span>{quizCount} quiz</span>}
      </div>

      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-800 group-hover:gap-2 transition-all">
        Open subject
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  );
}
