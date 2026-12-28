"use client";

// app/quizzes/page.js
// Interactive quizzes catalog with search, subject, and difficulty filtering.
// Displays each student's previous attempt count and best score from localStorage.

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getQuizAttempts, getQuizzes, getSubjects } from "@/lib/storage";
import { useAuth } from "@/components/AuthProvider";
import StatusBadge from "@/components/StatusBadge";
import DifficultyBadge from "@/components/DifficultyBadge";

const DIFFICULTIES = ["all", "Easy", "Medium", "Hard"];

export default function QuizzesPage() {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const load = useCallback(() => {
    setSubjects(getSubjects());
    setQuizzes(getQuizzes());
    const all = getQuizAttempts();
    setAttempts(user ? all.filter((a) => a.userId === user.id) : []);
  }, [user]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(load);
    window.addEventListener("ss-storage-updated", load);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", load);
    };
  }, [load]);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  const filteredQuizzes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return quizzes.filter((quiz) => {
      const matchSubject = selectedSubject === "all" || quiz.subjectSlug === selectedSubject;
      const levels = new Set((quiz.questions || []).map((item) => item.difficulty));
      const matchDifficulty =
        selectedDifficulty === "all" || levels.has(selectedDifficulty);
      const matchSearch =
        !q ||
        quiz.title.toLowerCase().includes(q) ||
        quiz.description.toLowerCase().includes(q) ||
        (subjectNameMap.get(quiz.subjectSlug) || "").toLowerCase().includes(q);
      return matchSubject && matchDifficulty && matchSearch;
    });
  }, [quizzes, selectedSubject, selectedDifficulty, searchQuery, subjectNameMap]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Subject Quizzes &amp; Auto-Marking
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Unlike Practice Questions, quizzes only reveal your answers after you submit.
            Scores are calculated automatically using{" "}
            <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs font-semibold text-slate-800">
              (correct / total) × 100
            </code>
            .
          </p>
        </div>

        <Link
          href="/practice"
          className="shrink-0 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-slate-800 hover:bg-slate-100"
        >
          ← Practise First
        </Link>
      </div>

      {!user && (
        <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900">
          You can try any quiz right away!{" "}
          <Link href="/login" className="font-bold underline">
            Sign in
          </Link>{" "}
          or{" "}
          <Link href="/register" className="font-bold underline">
            register as a student
          </Link>{" "}
          to save your results to your Dashboard.
        </div>
      )}

      {/* Filters */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search quizzes or subjects..."
          aria-label="Search quizzes"
          className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
        />
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          aria-label="Filter quizzes by subject"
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
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          aria-label="Filter quizzes by difficulty"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          {DIFFICULTIES.map((level) => (
            <option key={level} value={level}>
              {level === "all" ? "All Difficulties" : `Includes ${level}`}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-5 text-xs font-medium text-slate-500">
        Showing {filteredQuizzes.length} quiz(zes)
      </p>

      {filteredQuizzes.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-semibold text-slate-900">No matching quizzes found</p>
          <p className="mt-1 text-sm text-slate-600">
            Adjust your search or filters to see other quizzes.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredQuizzes.map((quiz) => {
            const quizAttempts = attempts.filter((a) => a.quizSlug === quiz.slug);
            const bestScore =
              quizAttempts.length > 0
                ? Math.max(...quizAttempts.map((a) => a.percentage))
                : null;
            const levels = ["Easy", "Medium", "Hard"].filter((lvl) =>
              (quiz.questions || []).some((item) => item.difficulty === lvl)
            );

            return (
              <article
                key={quiz.slug}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge
                    label={subjectNameMap.get(quiz.subjectSlug) || quiz.subjectSlug}
                    tone="indigo"
                  />
                  <StatusBadge label={quiz.sourceLabel || "AI-generated"} tone="amber" />
                </div>

                <h2 className="mt-3 text-xl font-bold text-slate-900">{quiz.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {quiz.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {levels.map((level) => (
                    <DifficultyBadge key={level} level={level} />
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  <span>{quiz.questions.length} questions</span>
                  <span>~{quiz.durationMinutes} mins</span>
                  {bestScore !== null && (
                    <span className="font-semibold text-emerald-700">
                      Best: {bestScore}% ({quizAttempts.length} try)
                    </span>
                  )}
                </div>

                <Link
                  href={`/quizzes/${quiz.slug}`}
                  className="mt-5 inline-flex items-center justify-center rounded-xl bg-indigo-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
                >
                  {quizAttempts.length > 0 ? "Retake Quiz" : "Start Quiz"}
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
