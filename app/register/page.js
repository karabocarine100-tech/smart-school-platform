"use client";

// app/register/page.js
// Student self-registration form.
// SECURITY RULE: There is NO role selector here. All self-registered accounts
// are always created with role: "student" inside AuthProvider.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import { validateRegisterForm } from "@/lib/validation";

const CLASS_OPTIONS = [
  "Level 3 Software Development",
  "Level 4 Software Development",
  "Level 5 Software Development",
  "Senior 4",
  "Senior 5",
  "Senior 6",
];

export default function RegisterPage() {
  const router = useRouter();
  const { user, registerStudent, isReady } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    studentClass: "Level 5 Software Development",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isReady && user) {
      router.replace(user.role === "admin" ? "/admin" : "/dashboard");
    }
  }, [isReady, user, router]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const validationErrors = validateRegisterForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const result = registerStudent(form);
    setSubmitting(false);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    router.push("/dashboard");
  };

  const inputClass = (field) =>
    `mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 ${
      errors[field] ? "border-rose-400 bg-rose-50/40" : "border-slate-300 bg-white"
    }`;

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Student Registration
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Create your personal student account to save quiz scores and monitor progress.
        </p>

        {formError && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="e.g. Jean Bosco Ndayishimiye"
              className={inputClass("fullName")}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@example.com"
              className={inputClass("email")}
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="reg-class" className="block text-sm font-medium text-slate-700">
              Class / Program
            </label>
            <select
              id="reg-class"
              value={form.studentClass}
              onChange={(e) => updateField("studentClass", e.target.value)}
              className={inputClass("studentClass")}
            >
              {CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
            {errors.studentClass && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.studentClass}</p>
            )}
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              value={form.password}
              onChange={(e) => updateField("password", e.target.value)}
              placeholder="At least 6 characters"
              className={inputClass("password")}
            />
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.password}</p>
            )}
          </div>

          <div>
            <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-700">
              Confirm Password
            </label>
            <input
              id="reg-confirm"
              type="password"
              value={form.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              placeholder="Re-enter your password"
              className={inputClass("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-indigo-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Register Student Account"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-indigo-800 hover:underline">
            Sign in
          </Link>
        </p>

        <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
          Public registration always creates a <strong>student</strong> account. Data is saved
          locally in your browser (<code className="font-mono">localStorage</code>) for demo purposes.
        </p>
      </div>
    </div>
  );
}
