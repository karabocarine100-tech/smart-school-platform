// components/Footer.js
// Clean educational footer with quick links and transparent demonstration notice.

import Link from "next/link";
import AcademicLogo from "@/components/AcademicLogo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <AcademicLogo size={32} className="shrink-0 rounded-lg" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Smart School Revision Platform
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              A modern learning and national examination revision web app created for the
              World Mission High School Level 5 Software Development assignment.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Study Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/subjects" className="hover:text-indigo-800">
                  Browse All Subjects
                </Link>
              </li>
              <li>
                <Link href="/materials" className="hover:text-indigo-800">
                  Learning Materials
                </Link>
              </li>
              <li>
                <Link href="/past-papers" className="hover:text-indigo-800">
                  Past Examination Papers
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-indigo-800">
                  Practice Questions
                </Link>
              </li>
              <li>
                <Link href="/quizzes" className="hover:text-indigo-800">
                  Interactive Quizzes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Transparency Notice
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              This prototype uses browser <code className="rounded bg-slate-100 px-1 py-0.5 text-slate-800">localStorage</code>{" "}
              for demo accounts, saved quiz attempts, and content updates. Client-side
              checks are for demonstration only and are not production security. Practice
              and quiz questions are original revision items and are not official NESA
              examination papers.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Smart School Learning &amp; National Examination Revision Platform</p>
          <p>Built with Next.js App Router, React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
