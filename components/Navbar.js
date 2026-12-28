"use client";

// components/Navbar.js
// Responsive, role-aware top navigation bar.
// Shows the teacher's compulsory links (Home, Subjects, Practice, Quiz, Dashboard, Login)
// plus quick access to Learning Materials and Past Papers, and an Admin link when signed in as admin.

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useAuth } from "@/components/AuthProvider";

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/subjects", label: "Subjects" },
  { href: "/materials", label: "Materials" },
  { href: "/past-papers", label: "Past Papers" },
  { href: "/practice", label: "Practice" },
  { href: "/quizzes", label: "Quiz" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isReady } = useAuth();
  const isClient = useIsClient();
  const currentUser = isClient ? user : null;
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    router.push("/");
  };

  const navLinkClass = (href) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive(href)
        ? "bg-indigo-50 text-indigo-800"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Main navigation">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-900 text-sm font-bold text-white shadow-sm">
            SS
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight sm:text-base">
              Smart School
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Exam Revision Platform
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {PRIMARY_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass(link.href)}>
              {link.label}
            </Link>
          ))}
          {currentUser?.role === "student" && (
            <Link href="/dashboard" className={navLinkClass("/dashboard")}>
              Dashboard
            </Link>
          )}
          {currentUser?.role === "admin" && (
            <Link href="/admin" className={navLinkClass("/admin")}>
              Admin
            </Link>
          )}
          {!currentUser && (
            <Link href="/dashboard" className={navLinkClass("/dashboard")}>
              Dashboard
            </Link>
          )}
        </div>

        {/* Desktop Auth Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          {!isClient || !isReady ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100" />
          ) : currentUser ? (
            <>
              <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 xl:inline-flex">
                {currentUser.fullName} · {currentUser.role === "admin" ? "Admin" : "Student"}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-800"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={navLinkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={currentUser?.role === "admin" ? "/admin" : "/dashboard"}
              onClick={() => setMenuOpen(false)}
              className={navLinkClass(currentUser?.role === "admin" ? "/admin" : "/dashboard")}
            >
              {currentUser?.role === "admin" ? "Admin Dashboard" : "Dashboard"}
            </Link>
          </div>
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3">
            {currentUser ? (
              <>
                <p className="px-2 text-xs font-medium text-slate-600">
                  Signed in as <span className="font-semibold text-slate-900">{currentUser.fullName}</span> (
                  {currentUser.role})
                </p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-indigo-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-indigo-800"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
