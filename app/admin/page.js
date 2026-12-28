"use client";

// app/admin/page.js
// Admin Overview Dashboard showing live platform statistics from localStorage.

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getSubjects,
  getMaterials,
  getPastPapers,
  getUsers,
  getQuizAttempts,
} from "@/lib/storage";
import { formatDate } from "@/lib/quizUtils";
import DashboardStats from "@/components/DashboardStats";
import StatusBadge from "@/components/StatusBadge";

export default function AdminOverviewPage() {
  const [data, setData] = useState({
    subjects: [],
    materials: [],
    papers: [],
    students: [],
    attempts: [],
  });

  const loadData = () => {
    setData({
      subjects: getSubjects(),
      materials: getMaterials(),
      papers: getPastPapers(),
      students: getUsers().filter((u) => u.role === "student"),
      attempts: getQuizAttempts(),
    });
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(loadData);
    window.addEventListener("ss-storage-updated", loadData);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", loadData);
    };
  }, []);

  const verifiedCount = data.materials.filter((m) => m.status === "Admin verified").length;
  const avgQuizScore =
    data.attempts.length === 0
      ? 0
      : Math.round(
          data.attempts.reduce((sum, a) => sum + a.percentage, 0) / data.attempts.length
        );

  const userNameMap = new Map(data.students.map((s) => [s.id, s.fullName]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Administrator Overview
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage subjects, learning materials, past examination papers, and registered
          student accounts without editing source code.
        </p>
      </div>

      <DashboardStats
        items={[
          {
            label: "Total Subjects",
            value: data.subjects.length,
            hint: "Combined library",
            tone: "indigo",
          },
          {
            label: "Learning Materials",
            value: data.materials.length,
            hint: `${verifiedCount} Admin verified`,
            tone: "emerald",
          },
          {
            label: "Past Papers",
            value: data.papers.length,
            hint: "Organized by year",
            tone: "sky",
          },
          {
            label: "Registered Students",
            value: data.students.length,
            hint: `${data.attempts.length} quiz attempt(s)`,
            tone: "amber",
          },
        ]}
      />

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link
          href="/admin/subjects"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
        >
          <p className="text-sm font-bold text-slate-900">Manage Subjects →</p>
          <p className="mt-1 text-xs text-slate-600">Add, edit, or delete subjects &amp; topics.</p>
        </Link>
        <Link
          href="/admin/materials"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
        >
          <p className="text-sm font-bold text-slate-900">Approve Materials →</p>
          <p className="mt-1 text-xs text-slate-600">Review AI notes &amp; mark Admin verified.</p>
        </Link>
        <Link
          href="/admin/past-papers"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
        >
          <p className="text-sm font-bold text-slate-900">Manage Past Papers →</p>
          <p className="mt-1 text-xs text-slate-600">Update papers by subject and year.</p>
        </Link>
        <Link
          href="/admin/students"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
        >
          <p className="text-sm font-bold text-slate-900">Student Accounts →</p>
          <p className="mt-1 text-xs text-slate-600">View, edit, or remove student records.</p>
        </Link>
      </div>

      {/* Recent Platform Activity */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Quiz Activity</h2>
            <p className="text-xs text-slate-500">
              Platform average score:{" "}
              <strong className="text-slate-800">
                {data.attempts.length > 0 ? `${avgQuizScore}%` : "No attempts yet"}
              </strong>
            </p>
          </div>
          <Link
            href="/admin/statistics"
            className="text-xs font-semibold text-indigo-800 hover:underline"
          >
            View full statistics →
          </Link>
        </div>

        {data.attempts.length === 0 ? (
          <p className="mt-4 text-sm text-slate-600">
            No student quiz attempts have been submitted in this browser yet.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-2.5 pr-4">Student</th>
                  <th className="pb-2.5 pr-4">Quiz</th>
                  <th className="pb-2.5 pr-4">Score</th>
                  <th className="pb-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.attempts.slice(0, 8).map((attempt) => (
                  <tr key={attempt.id}>
                    <td className="py-3 pr-4 font-medium text-slate-900">
                      {userNameMap.get(attempt.userId) || "Registered User"}
                    </td>
                    <td className="py-3 pr-4 text-slate-700">{attempt.quizTitle}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge
                        label={`${attempt.percentage}% (${attempt.correctCount}/${attempt.totalQuestions})`}
                        tone={attempt.percentage >= 70 ? "emerald" : attempt.percentage >= 50 ? "amber" : "rose"}
                      />
                    </td>
                    <td className="py-3 text-slate-500">{formatDate(attempt.submittedAt)}</td>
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
