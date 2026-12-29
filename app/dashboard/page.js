"use client";

// app/dashboard/page.js
// Personal Student Dashboard.
// Reads REAL saved quiz results, topic/lesson completion, and subjects from localStorage.

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getSubjects,
  getMaterials,
  getQuizAttempts,
  getCompletedMaterialsMap,
  getCompletedTopics,
  getLastPosition,
} from "@/lib/storage";
import {
  summarizeStudentPerformance,
  formatDate,
} from "@/lib/quizUtils";
import {
  computeSubjectProgress,
  findContinueTarget,
  lessonHref,
} from "@/lib/progressUtils";
import { useAuth } from "@/components/AuthProvider";
import DashboardStats from "@/components/DashboardStats";
import ProgressBar from "@/components/ProgressBar";
import StatusBadge from "@/components/StatusBadge";

export default function StudentDashboardPage() {
  const { user, isReady } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [myAttempts, setMyAttempts] = useState([]);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [lastPosition, setLastPosition] = useState(null);

  const load = useCallback(() => {
    setSubjects(getSubjects());
    setMaterials(getMaterials());

    if (user) {
      setMyAttempts(getQuizAttempts().filter((a) => a.userId === user.id));
      setCompletedCount((getCompletedMaterialsMap()[user.id] || []).length);
      setCompletedTopics(getCompletedTopics(user.id));
      setLastPosition(getLastPosition(user.id));
    } else {
      setMyAttempts([]);
      setCompletedCount(0);
      setCompletedTopics([]);
      setLastPosition(null);
    }
  }, [user]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(load);
    window.addEventListener("ss-storage-updated", load);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", load);
    };
  }, [load]);

  const summary = useMemo(
    () => summarizeStudentPerformance(myAttempts, subjects),
    [myAttempts, subjects]
  );

  const subjectProgress = useMemo(
    () => computeSubjectProgress(subjects, completedTopics),
    [subjects, completedTopics]
  );

  const continueTarget = useMemo(
    () => findContinueTarget(subjectProgress, lastPosition),
    [subjectProgress, lastPosition]
  );

  const totalTopics = subjectProgress.reduce((sum, s) => sum + s.totalTopics, 0);
  const completedTopicsTotal = subjectProgress.reduce((sum, s) => sum + s.completedTopics, 0);
  const overallTopicPercent =
    totalTopics === 0 ? 0 : Math.round((completedTopicsTotal / totalTopics) * 100);
  const materialsProgressPct =
    materials.length === 0 ? 0 : Math.round((completedCount / materials.length) * 100);

  if (!isReady) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h1 className="text-2xl font-bold text-slate-900">Sign In to View Your Dashboard</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Your personal dashboard displays completed topics, lesson progress, saved quiz
            results, and a Continue Learning shortcut saved in your browser.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-indigo-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Register Student
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (user.role === "admin") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Administrator Account</h1>
          <p className="mt-2 text-sm text-slate-600">
            You are signed in as an administrator. Use the Admin Dashboard to manage
            subjects, learning materials, past papers, and students.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-block rounded-xl bg-indigo-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
          >
            Open Admin Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <StatusBadge label={user.role === "admin" ? "Administrator" : "Student"} tone="indigo" />
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {user.fullName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/practice"
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            Practise Questions
          </Link>
          <Link
            href="/quizzes"
            className="rounded-xl bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
          >
            Take a Quiz
          </Link>
        </div>
      </div>

      {/* Continue Learning */}
      <section className="mt-6 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-950 to-indigo-800 p-6 text-white shadow-sm sm:p-7">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">
          Continue Learning
        </p>
        {continueTarget ? (
          <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                {continueTarget.topic.title}
              </h2>
              <p className="mt-1 text-sm text-indigo-100">
                {continueTarget.subject.name} ·{" "}
                {continueTarget.subject.completedTopics} of {continueTarget.subject.totalTopics} topics done
                {lastPosition?.subjectSlug === continueTarget.subject.slug &&
                  " · Resuming your last topic"}
              </p>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-indigo-200">
                {continueTarget.topic.summary || "Core topic notes and revision exercises."}
              </p>
            </div>
            <Link
              href={lessonHref(continueTarget.subject.slug, continueTarget.topic.title)}
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-950 hover:bg-indigo-100"
            >
              Resume Topic →
            </Link>
          </div>
        ) : (
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold">All topics completed</h2>
              <p className="mt-1 text-sm text-indigo-100">
                You have finished every topic available. Revise with practice questions or quizzes.
              </p>
            </div>
            <Link
              href="/quizzes"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-950 hover:bg-indigo-100"
            >
              Take a Quiz →
            </Link>
          </div>
        )}
      </section>

      {/* KPI Metrics */}
      <div className="mt-6">
        <DashboardStats
          items={[
            {
              label: "Available Subjects",
              value: subjects.length,
              hint: "General + Tech / IT",
              tone: "indigo",
            },
            {
              label: "Topics Completed",
              value: `${completedTopicsTotal}/${totalTopics}`,
              hint: `${overallTopicPercent}% of all topics`,
              tone: "emerald",
            },
            {
              label: "Quizzes Completed",
              value: summary.totalAttempts,
              hint: "Saved in localStorage",
              tone: "sky",
            },
            {
              label: "Average Quiz Score",
              value: summary.totalAttempts > 0 ? `${summary.averageScore}%` : "—",
              hint: summary.totalAttempts > 0 ? "Across all attempts" : "Take your first quiz",
              tone: summary.averageScore >= 70 ? "emerald" : "amber",
            },
          ]}
        />
      </div>

      {/* Subject Progress Overview */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Your Subjects &amp; Topic Progress</h2>
            <p className="mt-1 text-xs text-slate-500">
              Completed and remaining topics for every available subject.
            </p>
          </div>
          <StatusBadge label={`${overallTopicPercent}% overall`} tone="indigo" />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {subjectProgress.map((subject) => (
            <article
              key={subject.slug}
              className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/subjects/${subject.slug}`}
                  className="text-base font-bold text-slate-900 hover:text-indigo-800 hover:underline"
                >
                  {subject.name}
                </Link>
                <span className="text-sm font-bold text-indigo-900">
                  {subject.progressPercent}%
                </span>
              </div>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                {subject.description}
              </p>
              <div className="mt-3">
                <ProgressBar
                  value={subject.progressPercent}
                  label={`${subject.completedTopics} done · ${subject.remainingTopics} remaining of ${subject.totalTopics} topics`}
                  tone={subject.progressPercent >= 70 ? "emerald" : "blue"}
                />
              </div>
              {subject.nextTopic && (
                <Link
                  href={lessonHref(subject.slug, subject.nextTopic.title)}
                  className="mt-3 text-xs font-semibold text-indigo-800 hover:underline"
                >
                  Next: {subject.nextTopic.title} →
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Overall Study Progress & Performance Panels */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Progress Breakdown */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">Academic Progress by Subject</h2>
          <p className="mt-1 text-xs text-slate-500">
            Materials read and quiz averages calculated live from localStorage.
          </p>

          <div className="mt-5 space-y-4">
            <ProgressBar
              value={materialsProgressPct}
              label={`Learning Materials Read (${completedCount}/${materials.length})`}
              tone="blue"
            />
            {summary.subjectStats.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
                You have not completed any quizzes yet.{" "}
                <Link href="/quizzes" className="font-semibold text-indigo-800 underline">
                  Start your first quiz
                </Link>{" "}
                to see per-subject performance bars here!
              </div>
            ) : (
              summary.subjectStats.map((stat) => (
                <ProgressBar
                  key={stat.subjectSlug}
                  value={stat.averageScore}
                  label={`${stat.subjectName} — avg over ${stat.attempts} attempt(s) (best ${stat.bestScore}%)`}
                  tone={stat.averageScore >= 70 ? "emerald" : stat.averageScore >= 50 ? "amber" : "rose"}
                />
              ))
            )}
          </div>
        </section>

        {/* Best & Weak Subjects + Recent Activity */}
        <section className="space-y-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
            <h2 className="text-sm font-bold text-emerald-900">Best-Performing Subjects</h2>
            {summary.bestSubjects.length === 0 ? (
              <p className="mt-2 text-xs text-emerald-800">
                Score 70% or higher on a quiz to see your strongest subjects here.
              </p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {summary.bestSubjects.map((s) => (
                  <li key={s.subjectSlug} className="flex items-center justify-between font-medium text-emerald-950">
                    <span>{s.subjectName}</span>
                    <span className="font-bold">{s.averageScore}%</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
            <h2 className="text-sm font-bold text-amber-900">Needs Improvement</h2>
            {summary.weakSubjects.length === 0 ? (
              <p className="mt-2 text-xs text-amber-800">
                Subjects averaging below 70% will appear here so you know where to revise.
              </p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {summary.weakSubjects.map((s) => (
                  <li key={s.subjectSlug} className="flex items-center justify-between font-medium text-amber-950">
                    <Link href={`/subjects/${s.subjectSlug}`} className="hover:underline">
                      {s.subjectName}
                    </Link>
                    <span className="font-bold">{s.averageScore}%</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-slate-900">Recent Learning Activity</h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {summary.recentAttempts.slice(0, 3).map((attempt) => (
                <li key={attempt.id}>
                  Quiz: <strong className="text-slate-900">{attempt.quizTitle}</strong> — {attempt.percentage}%
                  <span className="text-slate-400"> · {formatDate(attempt.submittedAt)}</span>
                </li>
              ))}
              {completedTopics.slice(-3).reverse().map((key) => {
                const [subjectSlug, topicRef] = key.split("::");
                const subject = subjects.find((s) => s.slug === subjectSlug);
                const topic = subject?.topics?.find(
                  (t) => t.id === topicRef || t.title === topicRef
                );
                return (
                  <li key={key}>
                    Topic: <strong className="text-slate-900">{topic?.title || topicRef}</strong>{" "}
                    ({subject?.name || subjectSlug})
                  </li>
                );
              })}
              {summary.recentAttempts.length === 0 && completedTopics.length === 0 && (
                <li>Complete a lesson or quiz to see your recent activity here.</li>
              )}
            </ul>
          </div>
        </section>
      </div>

      {/* Recent Quiz Attempts Table */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Previous Quiz Results</h2>
        {summary.recentAttempts.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            No saved quiz attempts yet. Your scores will appear here automatically after you submit a quiz.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-4">Quiz</th>
                  <th className="pb-3 pr-4">Marks</th>
                  <th className="pb-3 pr-4">Percentage</th>
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {summary.recentAttempts.slice(0, 10).map((attempt) => (
                  <tr key={attempt.id}>
                    <td className="py-3 pr-4 font-medium text-slate-900">{attempt.quizTitle}</td>
                    <td className="py-3 pr-4 text-slate-600">
                      {attempt.correctCount} / {attempt.totalQuestions}
                    </td>
                    <td className="py-3 pr-4">
                      <StatusBadge
                        label={`${attempt.percentage}%`}
                        tone={
                          attempt.percentage >= 80
                            ? "emerald"
                            : attempt.percentage >= 50
                              ? "amber"
                              : "rose"
                        }
                      />
                    </td>
                    <td className="py-3 pr-4 text-slate-500">{formatDate(attempt.submittedAt)}</td>
                    <td className="py-3">
                      <Link
                        href={`/quizzes/${attempt.quizSlug}`}
                        className="text-xs font-semibold text-indigo-800 hover:underline"
                      >
                        Retake
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
