"use client";

// app/quizzes/page.js
// SECTION D: Separate interactive quizzes catalog.
// Displays each student's previous attempt count and best score from localStorage.

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { quizzes } from "@/data/quizzes";
import { getQuizAttempts, getSubjects } from "@/lib/storage";
import { useAuth } from "@/components/AuthProvider";
import StatusBadge from "@/components/StatusBadge";

export default function QuizzesPage() {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    const load = () => {
      setSubjects(getSubjects());
      const all = getQuizAttempts();
      setAttempts(user ? all.filter((a) => a.userId === user.id) : []);
    };
    load();
    window.addEventListener("ss-storage-updated", load);
    return () => window.removeEventListener("ss-storage-updated", load);
  }, [user]);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
            Section D · Interactive Quizzes
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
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

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => {
          const quizAttempts = attempts.filter((a) => a.quizSlug === quiz.slug);
          const bestScore =
            quizAttempts.length > 0
              ? Math.max(...quizAttempts.map((a) => a.percentage))
              : null;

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
    </div>
  );
}
