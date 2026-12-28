"use client";

// app/subjects/page.js
// One combined subject library (no Level 3/4/5 division) with live search
// and category filtering ("All", "General Subjects", "Tech / IT Subjects").

import { useEffect, useState, useMemo } from "react";
import { getSubjects, getMaterials } from "@/lib/storage";
import { SUBJECT_CATEGORIES } from "@/data/subjects";
import { practiceQuestions } from "@/data/practiceQuestions";
import { quizzes } from "@/data/quizzes";
import SubjectCard from "@/components/SubjectCard";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const loadData = () => {
    setSubjects(getSubjects());
    setMaterials(getMaterials());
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

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjects.filter((subject) => {
      const matchesCategory =
        selectedCategory === "All" || subject.category === selectedCategory;
      const matchesText =
        !q ||
        subject.name.toLowerCase().includes(q) ||
        subject.description.toLowerCase().includes(q) ||
        subject.topics?.some((t) => t.title.toLowerCase().includes(q));
      return matchesCategory && matchesText;
    });
  }, [subjects, searchQuery, selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Subject Library
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Browse all available General and Tech / IT subjects in one place. Search by
          subject name or lesson topic, then open any subject to access its topics and
          study sections.
        </p>
      </div>

      {/* Search & Category Filters */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subjects or topics (e.g. Algebra, JavaScript, React)..."
            aria-label="Search subjects or topics"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...SUBJECT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                selectedCategory === cat
                  ? "bg-indigo-900 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-xs font-medium text-slate-500">
        Showing {filteredSubjects.length} of {subjects.length} subjects
        {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
      </p>

      {/* Subject Grid */}
      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-52 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : filteredSubjects.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">No subjects matched your search</p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search keyword or switching the category filter back to All.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-xl bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSubjects.map((subject) => (
            <SubjectCard
              key={subject.slug}
              subject={subject}
              materialCount={materials.filter((m) => m.subjectSlug === subject.slug).length}
              practiceCount={practiceQuestions.filter((q) => q.subjectSlug === subject.slug).length}
              quizCount={quizzes.filter((q) => q.subjectSlug === subject.slug).length}
            />
          ))}
        </div>
      )}
    </div>
  );
}
