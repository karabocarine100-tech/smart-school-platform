"use client";

// app/subjects/[slug]/page.js
// Dynamic Next.js App Router page for any subject (e.g. /subjects/mathematics).
// Uses React `use(params)` inside a Suspense boundary for Next.js 16 compatibility.

import Link from "next/link";
import { Suspense, use, useCallback, useEffect, useMemo, useState } from "react";
import {
  getSubjects,
  getMaterials,
  getPastPapers,
  getPracticeQuestions,
  getQuizzes,
  saveLastPosition,
  setTopicCompleted,
  getCompletedTopics,
} from "@/lib/storage";
import { computeSubjectProgress, lessonHref } from "@/lib/progressUtils";
import { useAuth } from "@/components/AuthProvider";
import SubjectIcon from "@/components/SubjectIcon";
import StatusBadge from "@/components/StatusBadge";
import MaterialCard from "@/components/MaterialCard";
import PastPaperCard from "@/components/PastPaperCard";

function SubjectDetailContent({ paramsPromise }) {
  const { slug } = use(paramsPromise);
  const { user } = useAuth();

  const [subject, setSubject] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [papers, setPapers] = useState([]);
  const [completedTopics, setCompletedTopicsState] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    const allSubjects = getSubjects();
    setSubject(allSubjects.find((s) => s.slug === slug) || null);
    setMaterials(getMaterials().filter((m) => m.subjectSlug === slug));
    setPapers(getPastPapers().filter((p) => p.subjectSlug === slug));
    setCompletedTopicsState(user ? getCompletedTopics(user.id) : []);
    setLoading(false);
  }, [slug, user]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(load);
    window.addEventListener("ss-storage-updated", load);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", load);
    };
  }, [load]);

  const relatedPractice = useMemo(
    () => getPracticeQuestions().filter((q) => q.subjectSlug === slug),
    [slug]
  );
  const relatedQuizzes = useMemo(
    () => getQuizzes().filter((q) => q.subjectSlug === slug),
    [slug]
  );

  const progress = useMemo(() => {
    if (!subject) return null;
    return computeSubjectProgress([subject], completedTopics)[0];
  }, [subject, completedTopics]);

  const handleOpenTopic = (topic) => {
    if (!user || !subject) return;
    saveLastPosition(user.id, {
      subjectSlug: subject.slug,
      topicId: topic.id || topic.title,
      topicTitle: topic.title,
    });
  };

  const handleToggleTopic = (topic) => {
    if (!user || !subject) return;
    const key = `${subject.slug}::${topic.id || topic.title}`;
    setTopicCompleted(user.id, subject.slug, topic.id || topic.title, !completedTopics.includes(key));
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-40 animate-pulse rounded-2xl bg-white border border-slate-200" />
      </div>
    );
  }

  if (!subject) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Subject Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We could not find a subject with the address{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">/subjects/{slug}</code>.
        </p>
        <Link
          href="/subjects"
          className="mt-6 inline-block rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          Back to All Subjects
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1 text-sm font-medium text-indigo-800 hover:underline"
      >
        ← Back to Subjects
      </Link>

      {/* Subject Header */}
      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <SubjectIcon name={subject.icon} accent={subject.accent} size="lg" />
          <div className="flex-1">
            <StatusBadge
              label={subject.category}
              tone={subject.category === "General Subjects" ? "indigo" : "emerald"}
            />
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {subject.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {subject.description}
            </p>
            <p className="mt-3 text-xs font-semibold text-indigo-800">
              Your progress: {progress.completedTopics} of {progress.totalTopics} topics completed ({progress.progressPercent}%)
            </p>
          </div>
        </div>

        {/* Study Tool Quick Links */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href={`/materials?subject=${subject.slug}`}
            className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 transition-colors hover:bg-indigo-100"
          >
            <p className="text-sm font-bold text-indigo-950">Learning Materials</p>
            <p className="mt-0.5 text-xs text-indigo-800">{materials.length} resource(s)</p>
          </Link>
          <Link
            href={`/past-papers?subject=${subject.slug}`}
            className="rounded-xl border border-sky-200 bg-sky-50 p-4 transition-colors hover:bg-sky-100"
          >
            <p className="text-sm font-bold text-sky-950">Past Papers</p>
            <p className="mt-0.5 text-xs text-sky-800">{papers.length} paper(s)</p>
          </Link>
          <Link
            href={`/practice?subject=${subject.slug}`}
            className="rounded-xl border border-amber-200 bg-amber-50 p-4 transition-colors hover:bg-amber-100"
          >
            <p className="text-sm font-bold text-amber-950">Practice Questions</p>
            <p className="mt-0.5 text-xs text-amber-800">{relatedPractice.length} question(s)</p>
          </Link>
          <Link
            href={relatedQuizzes.length > 0 ? `/quizzes/${relatedQuizzes[0].slug}` : "/quizzes"}
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 transition-colors hover:bg-emerald-100"
          >
            <p className="text-sm font-bold text-emerald-950">Subject Quiz</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              {relatedQuizzes.length > 0
                ? `${relatedQuizzes[0].questions.length} Qs · Auto-marked`
                : "Browse all quizzes"}
            </p>
          </Link>
        </div>
      </div>

      {/* Lessons / Topics Sequence */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Topics &amp; Lessons ({progress.totalTopics})
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Follow these topics in order. Open a topic to read its notes and track your progress.
            </p>
          </div>
          <StatusBadge
            label={`${progress.remainingTopics} remaining`}
            tone={progress.remainingTopics === 0 ? "emerald" : "amber"}
          />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(progress.topicStates || []).map((topic, index) => {
            const hasMaterial = materials.some((m) => m.topic === topic.title);
            return (
              <div
                key={topic.id || `${subject.slug}-t-${index}`}
                className={`flex flex-col rounded-2xl border p-5 shadow-sm ${
                  topic.isCompleted ? "border-emerald-200 bg-emerald-50/40" : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-900 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <StatusBadge
                    label={topic.isCompleted ? "Completed" : "To study"}
                    tone={topic.isCompleted ? "emerald" : "slate"}
                  />
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{topic.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {topic.summary || "Core topic notes and revision exercises."}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                  <Link
                    href={lessonHref(subject.slug, topic.title)}
                    onClick={() => handleOpenTopic(topic)}
                    className="rounded-lg bg-indigo-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800"
                  >
                    {hasMaterial ? "Open Lesson" : "View Topic"}
                  </Link>
                  {user?.role === "student" && (
                    <button
                      type="button"
                      onClick={() => handleToggleTopic(topic)}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      {topic.isCompleted ? "Undo Complete" : "Mark Complete"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Learning Materials */}
      {materials.length > 0 && (
        <section className="mt-10">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900">Learning Materials</h2>
            <Link
              href={`/materials?subject=${subject.slug}`}
              className="text-sm font-semibold text-indigo-800 hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {materials.map((mat) => (
              <MaterialCard
                key={mat.id}
                material={mat}
                subjectName={subject.name}
                onOpen={() => handleOpenTopic({ id: mat.topic, title: mat.topic })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Related Past Papers */}
      {papers.length > 0 && (
        <section className="mt-10">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900">Past Examination Papers</h2>
            <Link
              href={`/past-papers?subject=${subject.slug}`}
              className="text-sm font-semibold text-indigo-800 hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {papers.map((paper) => (
              <PastPaperCard key={paper.id} paper={paper} subjectName={subject.name} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function SubjectDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <SubjectDetailContent paramsPromise={params} />
    </Suspense>
  );
}
