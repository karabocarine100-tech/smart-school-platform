"use client";

// app/admin/subjects/page.js
// Admin Subject Management: Add, edit, and delete subjects & categories.
// Changes persist immediately in localStorage without modifying source code.

import { useEffect, useState } from "react";
import {
  STORAGE_KEYS,
  getSubjects,
  getMaterials,
  getPastPapers,
  getCompletedTopicsMap,
  getLastPositionMap,
  writeStorage,
  toSlug,
  createId,
} from "@/lib/storage";
import { SUBJECT_CATEGORIES } from "@/data/subjects";
import { validateSubjectForm } from "@/lib/validation";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";

const EMPTY_FORM = {
  name: "",
  category: "Tech / IT Subjects",
  description: "",
  accent: "indigo",
  topicsText: "",
};

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingSlug, setEditingSlug] = useState(null);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadSubjects = () => setSubjects(getSubjects());

  useEffect(() => {
    const frame = window.requestAnimationFrame(loadSubjects);
    window.addEventListener("ss-storage-updated", loadSubjects);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", loadSubjects);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback("");

    const validationErrors = validateSubjectForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const existingTopics = editingSlug
      ? subjects.find((s) => s.slug === editingSlug)?.topics || []
      : [];

    // Keep stable topic IDs so student progress is not lost when a subject is edited.
    // Lines may optionally use "Topic Title | Short summary".
    const topics = form.topicsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const [titlePart, ...summaryParts] = line.split("|");
        const title = titlePart.trim();
        const customSummary = summaryParts.join("|").trim();
        const previous =
          existingTopics.find((t) => t.title.toLowerCase() === title.toLowerCase()) ||
          existingTopics[idx];
        return {
          id: previous?.id || `${createId("topic")}-${idx}`,
          title,
          summary:
            customSummary ||
            previous?.summary ||
            "Added by administrator — open Learning Materials for study notes.",
        };
      });

    if (editingSlug) {
      const updated = subjects.map((subj) =>
        subj.slug === editingSlug
          ? {
              ...subj,
              name: form.name.trim(),
              category: form.category,
              description: form.description.trim(),
              accent: form.accent,
              topics,
            }
          : subj
      );
      writeStorage(STORAGE_KEYS.SUBJECTS, updated);
      setFeedback(`Updated subject "${form.name.trim()}".`);
    } else {
      const newSlug = toSlug(form.name);
      if (subjects.some((s) => s.slug === newSlug)) {
        setErrors({ name: "A subject with this name/slug already exists." });
        return;
      }
      const newSubject = {
        slug: newSlug,
        name: form.name.trim(),
        category: form.category,
        description: form.description.trim(),
        icon: "book",
        accent: form.accent,
        topics,
      };
      writeStorage(STORAGE_KEYS.SUBJECTS, [...subjects, newSubject]);
      setFeedback(`Added new subject "${newSubject.name}".`);
    }

    setForm(EMPTY_FORM);
    setEditingSlug(null);
    setErrors({});
  };

  const handleEdit = (subject) => {
    setEditingSlug(subject.slug);
    setForm({
      name: subject.name,
      category: subject.category,
      description: subject.description,
      accent: subject.accent || "indigo",
      topicsText: (subject.topics || [])
        .map((t) =>
          t.summary && !t.summary.startsWith("Added by administrator")
            ? `${t.title} | ${t.summary}`
            : t.title
        )
        .join("\n"),
    });
    setErrors({});
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const slug = deleteTarget.slug;
    writeStorage(STORAGE_KEYS.SUBJECTS, subjects.filter((s) => s.slug !== slug));

    // Remove dependent records so no orphaned content or progress remains.
    writeStorage(
      STORAGE_KEYS.MATERIALS,
      getMaterials().filter((m) => m.subjectSlug !== slug)
    );
    writeStorage(
      STORAGE_KEYS.PAST_PAPERS,
      getPastPapers().filter((p) => p.subjectSlug !== slug)
    );
    const completedMap = getCompletedTopicsMap();
    const cleanedCompleted = {};
    for (const [userId, keys] of Object.entries(completedMap)) {
      cleanedCompleted[userId] = (Array.isArray(keys) ? keys : []).filter(
        (key) => !key.startsWith(`${slug}::`)
      );
    }
    writeStorage(STORAGE_KEYS.COMPLETED_TOPICS, cleanedCompleted);

    const positionMap = getLastPositionMap();
    const cleanedPositions = {};
    for (const [userId, position] of Object.entries(positionMap)) {
      if (position?.subjectSlug !== slug) cleanedPositions[userId] = position;
    }
    writeStorage(STORAGE_KEYS.LAST_POSITION, cleanedPositions);

    setFeedback(`Deleted subject "${deleteTarget.name}" and its related records.`);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Subject Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Add, edit, or delete subjects in the combined library (minimum 3 topics per subject).
        </p>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {feedback}
        </div>
      )}

      {/* Add / Edit Subject Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {editingSlug ? `Edit Subject (${editingSlug})` : "Add New Subject"}
          </h2>
          {editingSlug && (
            <button
              type="button"
              onClick={() => {
                setEditingSlug(null);
                setForm(EMPTY_FORM);
                setErrors({});
              }}
              className="text-xs font-semibold text-slate-600 hover:underline"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="subj-name" className="block text-sm font-medium text-slate-700">
              Subject Name
            </label>
            <input
              id="subj-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Vue.js Framework"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
            {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="subj-cat" className="block text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              id="subj-cat"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            >
              {SUBJECT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="subj-desc" className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="subj-desc"
            rows={2}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Brief description of what students learn in this subject."
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
          )}
        </div>

        <div>
          <label htmlFor="subj-topics" className="block text-sm font-medium text-slate-700">
            Topics &amp; Lesson Summaries (one per line, at least 3)
          </label>
          <textarea
            id="subj-topics"
            rows={4}
            value={form.topicsText}
            onChange={(e) => setForm((p) => ({ ...p, topicsText: e.target.value }))}
            placeholder={"Introduction and Setup | Install tools and configure the project\nComponents and Directives | Build reusable interface blocks\nState Management Basics | Store and update data safely"}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
          {errors.topicsText && (
            <p className="mt-1 text-xs text-rose-600">{errors.topicsText}</p>
          )}
        </div>

        <button
          type="submit"
          className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          {editingSlug ? "Save Changes" : "Add Subject"}
        </button>
      </form>

      {/* Subjects Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">
          All Subjects ({subjects.length})
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 pr-4">Subject</th>
                <th className="pb-3 pr-4">Category</th>
                <th className="pb-3 pr-4">Topics</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subjects.map((subject) => (
                <tr key={subject.slug}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-slate-900">{subject.name}</p>
                    <p className="text-xs text-slate-500">/subjects/{subject.slug}</p>
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge
                      label={subject.category}
                      tone={subject.category === "General Subjects" ? "indigo" : "emerald"}
                    />
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{subject.topics?.length || 0}</td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(subject)}
                        className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(subject)}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Subject"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.name}"?`
            : ""
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
