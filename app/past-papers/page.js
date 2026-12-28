"use client";

// app/past-papers/page.js
// SECTION B: Past Examination Papers organized by subject and year.
// Keeps authentic/placeholder exam papers completely separate from practice MCQs.

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getPastPapers, getSubjects } from "@/lib/storage";
import PastPaperCard from "@/components/PastPaperCard";

function PastPapersContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "all";

  const [subjects, setSubjects] = useState([]);
  const [papers, setPapers] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedYear, setSelectedYear] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setSubjects(getSubjects());
    setPapers(getPastPapers());
    setLoading(false);
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(loadData);
    window.addEventListener("ss-storage-updated", loadData);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", loadData);
    };
  }, []);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  const years = useMemo(() => {
    const unique = Array.from(new Set(papers.map((p) => String(p.year))));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, [papers]);

  const filteredPapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return papers
      .filter((p) => {
        const matchSubject = selectedSubject === "all" || p.subjectSlug === selectedSubject;
        const matchYear = selectedYear === "all" || String(p.year) === selectedYear;
        const matchSearch =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          String(p.year).includes(q);
        return matchSubject && matchYear && matchSearch;
      })
      .sort((a, b) => b.year - a.year);
  }, [papers, selectedSubject, selectedYear, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-sky-800">
          Section B · Past Examination Papers
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Past Papers Archive
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Browse examination papers by subject and year. View or download PDFs directly
          to practise under real examination conditions.
        </p>
      </div>

      {/* Honest content notice */}
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 sm:text-sm">
        <strong>Accuracy Notice:</strong> Entries marked{" "}
        <span className="font-semibold">Placeholder template</span> are sample PDF slots
        included for testing the platform. They are <strong>not</strong> official NESA
        examination papers. Administrators can replace them with verified official PDFs
        from the Admin Dashboard.
      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search paper title or year..."
          aria-label="Search past papers"
          className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
        />
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          aria-label="Filter papers by subject"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          <option value="all">All Subjects</option>
          {subjects.map((subject) => (
            <option key={subject.slug} value={subject.slug}>
              {subject.name}
            </option>
          ))}
        </select>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          aria-label="Filter papers by year"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          <option value="all">All Years</option>
          {years.map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-5 text-xs font-medium text-slate-500">
        Showing {filteredPapers.length} paper(s)
      </p>

      {loading ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : filteredPapers.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-semibold text-slate-900">No past papers match these filters</p>
          <p className="mt-1 text-sm text-slate-600">
            Try switching to All Subjects or All Years.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filteredPapers.map((paper) => (
            <PastPaperCard
              key={paper.id}
              paper={paper}
              subjectName={subjectNameMap.get(paper.subjectSlug)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function PastPapersPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <PastPapersContent />
    </Suspense>
  );
}
