"use client";

// components/AdminSidebar.js
// Sidebar navigation for the Administrator Dashboard area (/admin/*).

import Link from "next/link";
import { usePathname } from "next/navigation";

const ADMIN_LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/subjects", label: "Subject Management" },
  { href: "/admin/materials", label: "Learning Materials" },
  { href: "/admin/practice-questions", label: "Practice Questions" },
  { href: "/admin/quizzes", label: "Quizzes" },
  { href: "/admin/past-papers", label: "Past Papers" },
  { href: "/admin/students", label: "Student Management" },
  { href: "/admin/statistics", label: "Platform Statistics" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-20">
        <div className="mb-3 border-b border-slate-100 pb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-800">
            Admin Control Panel
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Manage content &amp; students
          </p>
        </div>

        <nav className="flex flex-wrap gap-1.5 lg:flex-col" aria-label="Admin sidebar navigation">
          {ADMIN_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-indigo-900 text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-4 hidden rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800 lg:block">
          <strong className="block font-semibold">Demo Notice</strong>
          Admin access uses client-side <code className="font-mono">localStorage</code> for
          assignment demonstration only.
        </div>
      </div>
    </aside>
  );
}
