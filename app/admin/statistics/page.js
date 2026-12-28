"use client";

// app/admin/statistics/page.js
// Visual platform statistics computed live from localStorage data.

import { useEffect, useState } from "react";
import {
  getSubjects,
  getMaterials,
  getPastPapers,
  getUsers,
  getQuizAttempts,
} from "@/lib/storage";
import { practiceQuestions } from "@/data/practiceQuestions";
import { quizzes } from "@/data/quizzes";
import DashboardStats from "@/components/DashboardStats";
import ProgressBar from "@/components/ProgressBar";

export default function AdminStatisticsPage() {
  const [state, setState] = useState({
    subjects: [],
    materials: [],
    papers: [],
    students: [],
    attempts: [],
  });

  const load = () => {
    setState({
      subjects: getSubjects(),
      materials: getMaterials(),
      papers: getPastPapers(),
      students: getUsers().filter((u) => u.role === "student"),
      attempts: getQuizAttempts(),
    });
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(load);
    window.addEventListener("ss-storage-updated", load);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", load);
    };
  }, []);

  const generalCount = state.subjects.filter((s) => s.category === "General Subjects").length;
  const techCount = state.subjects.filter((s) => s.category === "Tech / IT Subjects").length;
  const generalPct = state.subjects.length ? (generalCount / state.subjects.length) * 100 : 0;
  const techPct = state.subjects.length ? (techCount / state.subjects.length) * 100 : 0;

  const verifiedCount = state.materials.filter((m) => m.status === "Admin verified").length;
  const verifiedPct = state.materials.length ? (verifiedCount / state.materials.length) * 100 : 0;

  const placeholderPapers = state.papers.filter((p) => p.isSamplePlaceholder).length;
  const officialPapers = state.papers.length - placeholderPapers;
  const officialPct = state.papers.length ? (officialPapers / state.papers.length) * 100 : 0;

  const passCount = state.attempts.filter((a) => a.percentage >= 50).length;
  const passRate = state.attempts.length ? (passCount / state.attempts.length) * 100 : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Platform Statistics
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Live counts calculated directly from saved browser data and predefined content banks.
        </p>
      </div>

      <DashboardStats
        items={[
          { label: "Subjects", value: state.subjects.length, hint: `${generalCount} General · ${techCount} Tech/IT`, tone: "indigo" },
          { label: "Practice Qs", value: practiceQuestions.length, hint: "Predefined revision bank", tone: "amber" },
          { label: "Quizzes", value: quizzes.length, hint: `${state.attempts.length} total attempts`, tone: "sky" },
          { label: "Quiz Pass Rate", value: state.attempts.length ? `${Math.round(passRate)}%` : "—", hint: "Score ≥ 50%", tone: "emerald" },
        ]}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <h2 className="text-lg font-bold text-slate-900">Subject Library Breakdown</h2>
          <ProgressBar
            value={generalPct}
            label={`General Subjects (${generalCount} of ${state.subjects.length})`}
            tone="indigo"
          />
          <ProgressBar
            value={techPct}
            label={`Tech / IT Subjects (${techCount} of ${state.subjects.length})`}
            tone="emerald"
          />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <h2 className="text-lg font-bold text-slate-900">Content Verification Status</h2>
          <ProgressBar
            value={verifiedPct}
            label={`Admin verified materials (${verifiedCount} of ${state.materials.length})`}
            tone="emerald"
          />
          <ProgressBar
            value={officialPct}
            label={`Uploaded non-placeholder past papers (${officialPapers} of ${state.papers.length})`}
            tone="blue"
          />
        </section>
      </div>
    </div>
  );
}
