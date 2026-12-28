"use client";

// app/admin/layout.js
// Shared layout for all /admin/* pages with role-aware guard and AdminSidebar.
// SECURITY REMINDER: This client-side role check demonstrates navigation and UI
// protection only. Real production apps MUST enforce admin checks on the server.

import { Suspense } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({ children }) {
  const { user, isReady } = useAuth();

  if (!isReady) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-rose-200 bg-white p-8 shadow-sm">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Administrator Access Required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {user
              ? `You are signed in as a student (${user.fullName}). Students cannot open administrator management pages.`
              : "Please sign in with the demonstration administrator account to manage subjects, materials, past papers, and students."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={user ? "/dashboard" : "/login"}
              className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
            >
              {user ? "Go to Student Dashboard" : "Sign In"}
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Return Home
            </Link>
          </div>
          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            Reminder: This check runs in the browser using <code className="font-mono">localStorage</code>{" "}
            and is for assignment demonstration only — not real backend security.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <Suspense fallback={<div className="h-64 w-full shrink-0 rounded-2xl border border-slate-200 bg-white lg:w-64" />}>
          <AdminSidebar />
        </Suspense>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
