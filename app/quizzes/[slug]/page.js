"use client";

// app/quizzes/[slug]/page.js
// Interactive Quiz Runner & Automatic Marking Result Page.
// Saves completed attempts into localStorage so Dashboard reflects real history.

import Link from "next/link";
import { Suspense, use, useEffect, useState } from "react";
import {
  STORAGE_KEYS,
  createId,
  getQuizAttempts,
  getQuizzes,
  writeStorage,
} from "@/lib/storage";
import { calculateQuizResult } from "@/lib/quizUtils";
import { useAuth } from "@/components/AuthProvider";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";
import StatusBadge from "@/components/StatusBadge";

const OPTION_LETTERS = ["A", "B", "C", "D"];

function QuizRunnerBody({ quiz }) {
  const { user } = useAuth();
  const [answers, setAnswers] = useState({});
  const [missingIds, setMissingIds] = useState([]);
  const [result, setResult] = useState(null);
  const [savedToHistory, setSavedToHistory] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const progressPct = (answeredCount / quiz.questions.length) * 100;

  const handleSelect = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setMissingIds((prev) => prev.filter((id) => id !== questionId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate that every question has a selected option
    const unanswered = quiz.questions
      .filter((q) => answers[q.id] === undefined)
      .map((q) => q.id);

    if (unanswered.length > 0) {
      setMissingIds(unanswered);
      return;
    }

    const calculated = calculateQuizResult(quiz.questions, answers);
    setResult(calculated);

    // Save attempt to localStorage if a student/user is logged in
    if (user) {
      const existing = getQuizAttempts();
      const attemptRecord = {
        id: createId("attempt"),
        userId: user.id,
        quizSlug: quiz.slug,
        quizTitle: quiz.title,
        subjectSlug: quiz.subjectSlug,
        correctCount: calculated.correctCount,
        totalQuestions: calculated.totalQuestions,
        percentage: calculated.percentage,
        submittedAt: new Date().toISOString(),
      };
      writeStorage(STORAGE_KEYS.QUIZ_ATTEMPTS, [attemptRecord, ...existing]);
      setSavedToHistory(true);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetake = () => {
    setAnswers({});
    setMissingIds([]);
    setResult(null);
    setSavedToHistory(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/quizzes"
        className="inline-flex items-center gap-1 text-sm font-medium text-indigo-800 hover:underline"
      >
        ← Back to Quizzes
      </Link>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge label="Interactive Quiz" tone="emerald" />
          <StatusBadge label={quiz.sourceLabel || "AI-generated"} tone="amber" />
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {quiz.title}
        </h1>
        <p className="mt-2 text-sm text-slate-600">{quiz.description}</p>

        {!result && (
          <div className="mt-5">
            <ProgressBar
              value={progressPct}
              label={`Answered ${answeredCount} of ${quiz.questions.length} questions`}
              tone="indigo"
            />
          </div>
        )}
      </div>

      {/* RESULTS VIEW */}
      {result ? (
        <div className="mt-6 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <StatusBadge label={result.feedback.label} tone={result.feedback.tone} />
                <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                  Your Score: {result.percentage}%
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {result.correctCount} correct out of {result.totalQuestions} questions{" "}
                  <span className="text-slate-400">
                    [({result.correctCount} ÷ {result.totalQuestions}) × 100 = {result.percentage}%]
                  </span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {result.feedback.message}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:min-w-[180px]">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="rounded-xl bg-indigo-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
                >
                  Retake Quiz
                </button>
                <Link
                  href="/dashboard"
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  View Dashboard
                </Link>
              </div>
            </div>

            {savedToHistory ? (
              <p className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
                Saved to your academic progress in localStorage! Refreshing the page will keep this result.
              </p>
            ) : (
              <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-800">
                You completed this quiz as a guest.{" "}
                <Link href="/login" className="font-bold underline">
                  Sign in
                </Link>{" "}
                before taking quizzes to save attempts to your Dashboard.
              </p>
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-900">Answer Review</h3>
          <div className="space-y-4">
            {result.breakdown.map((item, idx) => (
              <div
                key={item.questionId}
                className={`rounded-2xl border p-5 ${
                  item.isCorrect
                    ? "border-emerald-200 bg-emerald-50/40"
                    : "border-rose-200 bg-rose-50/40"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {idx + 1}. {item.question}
                  </p>
                  <StatusBadge
                    label={item.isCorrect ? "Correct" : "Incorrect"}
                    tone={item.isCorrect ? "emerald" : "rose"}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-700">
                  <strong>Your answer:</strong>{" "}
                  {item.selectedIndex !== null
                    ? `${OPTION_LETTERS[item.selectedIndex]}. ${item.options[item.selectedIndex]}`
                    : "None"}
                </p>
                {!item.isCorrect && (
                  <p className="mt-1 text-xs text-emerald-800">
                    <strong>Correct answer:</strong> {OPTION_LETTERS[item.correctAnswer]}.{" "}
                    {item.options[item.correctAnswer]}
                  </p>
                )}
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  <strong>Explanation:</strong> {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* QUIZ IN PROGRESS VIEW */
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {missingIds.length > 0 && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
              Please answer all remaining questions ({missingIds.length} unanswered) before
              submitting your quiz.
            </div>
          )}

          {quiz.questions.map((question, idx) => (
            <QuizQuestion
              key={question.id}
              question={question}
              index={idx}
              selectedOption={answers[question.id]}
              onSelect={handleSelect}
              showValidationError={missingIds.includes(question.id)}
            />
          ))}

          <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <p className="text-sm text-slate-600">
              Answered{" "}
              <strong className="text-slate-900">
                {answeredCount} / {quiz.questions.length}
              </strong>{" "}
              questions
            </p>
            <button
              type="submit"
              className="rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-800"
            >
              Submit Quiz &amp; Mark Automatically
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function QuizRunnerPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <QuizRunnerLoader paramsPromise={params} />
    </Suspense>
  );
}

function QuizRunnerLoader({ paramsPromise }) {
  const { slug } = use(paramsPromise);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setQuizzes(getQuizzes());
      setLoading(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  const quiz = quizzes.find((q) => q.slug === slug) || null;

  if (!quiz) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Quiz Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          This quiz does not exist or may have been moved.
        </p>
        <Link
          href="/quizzes"
          className="mt-6 inline-block rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          Back to Quizzes
        </Link>
      </div>
    );
  }

  // key={quiz.slug} resets quiz state automatically when switching quizzes
  return <QuizRunnerBody key={quiz.slug} quiz={quiz} />;
}
