"use client";

// app/login/page.js
// Validated login form for students and the demonstration administrator.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import { validateLoginForm } from "@/lib/validation";

export default function LoginPage() {
  const router = useRouter();
  const { user, login, isReady } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Redirect signed-in users to their own dashboard
  useEffect(() => {
    if (isReady && user) {
      router.replace(user.role === "admin" ? "/admin" : "/dashboard");
    }
  }, [isReady, user, router]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const validationErrors = validateLoginForm({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const result = login(email, password);
    setSubmitting(false);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    router.push(result.user.role === "admin" ? "/admin" : "/dashboard");
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrors({});
    setFormError("");
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sign In</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Access your Smart School dashboard, saved quiz results, or admin panel.
        </p>

        {formError && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
              }}
              placeholder="student@smartschool.rw"
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 ${
                errors.email ? "border-rose-400 bg-rose-50/40" : "border-slate-300 bg-white"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
              }}
              placeholder="Enter your password"
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 ${
                errors.password ? "border-rose-400 bg-rose-50/40" : "border-slate-300 bg-white"
              }`}
            />
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-indigo-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          New student?{" "}
          <Link href="/register" className="font-semibold text-indigo-800 hover:underline">
            Create an account
          </Link>
        </p>

        {/* Demo credentials helper */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
          <p className="font-semibold text-slate-800">Demo Accounts (localStorage prototype)</p>
          <div className="mt-2.5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => fillDemo("student@smartschool.rw", "Student123!")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-left hover:border-indigo-400"
            >
              <strong className="text-slate-900">Student:</strong> student@smartschool.rw / Student123!
            </button>
            <button
              type="button"
              onClick={() => fillDemo("admin@smartschool.rw", "Admin123!")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-left hover:border-indigo-400"
            >
              <strong className="text-slate-900">Admin:</strong> admin@smartschool.rw / Admin123!
            </button>
          </div>
          <p className="mt-2.5 leading-relaxed text-amber-800">
            Note: Client-side <code className="font-mono">localStorage</code> authentication is
            for classroom demonstration only and is not secure for production use.
          </p>
        </div>
      </div>
    </div>
  );
}
