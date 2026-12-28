// app/page.js
// Homepage (Server Component with featured subject cards and 4 clear learning sections).

import Link from "next/link";
import { seedSubjects } from "@/data/subjects";
import { practiceQuestions } from "@/data/practiceQuestions";
import { quizzes } from "@/data/quizzes";
import SubjectCard from "@/components/SubjectCard";

const LEARNING_SECTIONS = [
  {
    number: "A",
    title: "Learning Materials",
    href: "/materials",
    description:
      "Topic notes, study guides, and downloadable PDFs organized by subject. Clearly labeled AI-generated or Admin verified.",
    cta: "Open Materials",
    accent: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
  {
    number: "B",
    title: "Past Papers",
    href: "/past-papers",
    description:
      "Dedicated repository organized by subject and examination year. Ready for official PDFs without mixing in generated questions.",
    cta: "Browse Past Papers",
    accent: "bg-sky-50 text-sky-800 border-sky-200",
  },
  {
    number: "C",
    title: "Practice Questions",
    href: "/practice",
    description:
      "Multiple-choice questions with instant feedback, correct answer highlights, and clear step-by-step explanations.",
    cta: "Start Practising",
    accent: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    number: "D",
    title: "Interactive Quizzes",
    href: "/quizzes",
    description:
      "Evaluate yourself with full subject quizzes, automatic percentage marking, and saved progress history.",
    cta: "Take a Quiz",
    accent: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
];

export default function HomePage() {
  const featuredSubjects = seedSubjects.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-800/60 px-3.5 py-1 text-xs font-medium text-indigo-100">
              World Mission High School · National Exam Revision
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Smart School Learning &amp; National Examination Revision Platform
            </h1>
            <p className="mt-5 text-base leading-relaxed text-indigo-100 sm:text-lg">
              Study General and Tech/IT subjects in one place. Read structured notes, review
              past paper templates, practise exam-style questions with instant explanations,
              and track your quiz scores automatically.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/subjects"
                className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-indigo-950 shadow-sm transition-colors hover:bg-indigo-50"
              >
                Explore 12 Subjects
              </Link>
              <Link
                href="/register"
                className="rounded-xl border border-indigo-300/60 bg-indigo-800/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
              >
                Create Student Account
              </Link>
            </div>
          </div>

          {/* Quick Platform Summary Numbers (derived directly from real seed arrays) */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <p className="text-2xl font-extrabold sm:text-3xl">{seedSubjects.length}</p>
              <p className="mt-1 text-xs font-medium text-indigo-100">Combined Subjects</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <p className="text-2xl font-extrabold sm:text-3xl">{practiceQuestions.length}+</p>
              <p className="mt-1 text-xs font-medium text-indigo-100">Practice Questions</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <p className="text-2xl font-extrabold sm:text-3xl">{quizzes.length}</p>
              <p className="mt-1 text-xs font-medium text-indigo-100">Ready-Made Quizzes</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <p className="text-2xl font-extrabold sm:text-3xl">4</p>
              <p className="mt-1 text-xs font-medium text-indigo-100">Separate Study Sections</p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Independent Learning Sections */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Four Focused Learning Sections
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Every study tool has its own clean page so you can learn step-by-step without
            overcrowded screens.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_SECTIONS.map((sec) => (
            <Link
              key={sec.href}
              href={sec.href}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
            >
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border text-sm font-extrabold ${sec.accent}`}
              >
                {sec.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-800">
                {sec.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {sec.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-800">
                {sec.cta} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Subjects Preview */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Popular Revision Subjects
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                One combined library covering both General Subjects and Tech / IT Subjects.
              </p>
            </div>
            <Link
              href="/subjects"
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              View All {seedSubjects.length} Subjects
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSubjects.map((subject) => (
              <SubjectCard
                key={subject.slug}
                subject={subject}
                practiceCount={
                  practiceQuestions.filter((q) => q.subjectSlug === subject.slug).length
                }
                quizCount={quizzes.filter((q) => q.subjectSlug === subject.slug).length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-indigo-200 bg-indigo-50 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-indigo-950">
              Track your scores automatically
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-indigo-900/80">
              Sign up as a student to save quiz results, view your average percentage,
              identify weak subjects, and keep your progress even after refreshing the page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-indigo-300 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-900 hover:bg-indigo-100"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-800"
            >
              Register Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
