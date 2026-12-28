"use client";

// app/practice/page.js
// Practice Questions with immediate feedback, explanations, and Easy/Medium/Hard filtering.

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getPracticeQuestions, getSubjects } from "@/lib/storage";
import PracticeQuestion from "@/components/PracticeQuestion";

const DIFFICULTIES = ["all", "Easy", "Medium", "Hard"];

function PracticeContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "mathematics";

  const [subjects, setSubjects] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const refreshQuestions = () => setQuestions(getPracticeQuestions());
    const frame = window.requestAnimationFrame(() => {
      setSubjects(getSubjects());
      refreshQuestions();
    });
    window.addEventListener("ss-storage-updated", refreshQuestions);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", refreshQuestions);
    };
  }, []);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  const availableSubjectSlugs = useMemo(
    () => Array.from(new Set(questions.map((q) => q.subjectSlug))),
    [questions]
  );

  const topicsForSubject = useMemo(() => {
    const subset =
      selectedSubject === "all"
        ? questions
        : questions.filter((q) => q.subjectSlug === selectedSubject);
    return Array.from(new Set(subset.map((q) => q.topic))).sort((a, b) => a.localeCompare(b));
  }, [questions, selectedSubject]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return questions.filter((item) => {
      const matchSubject = selectedSubject === "all" || item.subjectSlug === selectedSubject;
      const matchTopic = selectedTopic === "all" || item.topic === selectedTopic;
      const matchDifficulty =
        selectedDifficulty === "all" || item.difficulty === selectedDifficulty;
      const matchSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q);
      return matchSubject && matchTopic && matchDifficulty && matchSearch;
    });
  }, [questions, selectedSubject, selectedTopic, selectedDifficulty, searchQuery]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Guided Exam Practice
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Select an answer to get <strong>instant feedback</strong>, difficulty level, and a
            clear explanation. When you feel ready, move to the quizzes to test yourself and
            save your score.
          </p>
        </div>

        <Link
          href="/quizzes"
          className="shrink-0 rounded-xl bg-emerald-700 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-emerald-800"
        >
          Ready? Take a Quiz →
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-2 lg:grid-cols-4">
        <select
          value={selectedSubject}
          onChange={(e) => {
            setSelectedSubject(e.target.value);
            setSelectedTopic("all");
          }}
          aria-label="Filter practice questions by subject"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          <option value="all">All Subjects ({questions.length} Qs)</option>
          {availableSubjectSlugs.map((slug) => {
            const count = questions.filter((q) => q.subjectSlug === slug).length;
            return (
              <option key={slug} value={slug}>
                {subjectNameMap.get(slug) || slug} ({count} Qs)
              </option>
            );
          })}
        </select>

        <select
          value={topicsForSubject.includes(selectedTopic) ? selectedTopic : "all"}
          onChange={(e) => setSelectedTopic(e.target.value)}
          aria-label="Filter practice questions by topic"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          <option value="all">All Topics</option>
          {topicsForSubject.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          aria-label="Filter practice questions by difficulty"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          {DIFFICULTIES.map((level) => (
            <option key={level} value={level}>
              {level === "all" ? "All Difficulties" : level}
            </option>
          ))}
        </select>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search questions..."
          aria-label="Search practice questions"
          className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
        />
      </div>

      <p className="mt-5 text-xs font-medium text-slate-500">
        Showing {filteredQuestions.length} practice question(s) · AI-generated revision bank
      </p>

      {filteredQuestions.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-semibold text-slate-900">No matching questions found</p>
          <p className="mt-1 text-sm text-slate-600">
            Clear your search text or pick another topic or difficulty.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {filteredQuestions.map((question, idx) => (
            <PracticeQuestion
              key={question.id}
              question={question}
              index={idx}
              subjectName={subjectNameMap.get(question.subjectSlug)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}
