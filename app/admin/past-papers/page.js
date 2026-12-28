"use client";

// app/admin/past-papers/page.js
// Admin Past Papers Management: Organize papers by subject and year.

import { useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS, createId, getPastPapers, getSubjects, writeStorage } from "@/lib/storage";
import { validatePastPaperForm } from "@/lib/validation";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";

const EMPTY_FORM = {
  title: "",
  subjectSlug: "mathematics",
  year: "2025",
  examBoard: "Placeholder — Replace with verified NESA paper",
  description: "",
  fileUrl: "/samples/sample-past-paper-template.pdf",
  fileName: "sample-past-paper-template.pdf",
  isSamplePlaceholder: true,
};

export default function AdminPastPapersPage() {
  const [subjects, setSubjects] = useState([]);
  const [papers, setPapers] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = () => {
    setSubjects(getSubjects());
    setPapers(getPastPapers());
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(loadData);
    window.addEventListener("ss-storage-updated", loadData);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", loadData);
    };
  }, []);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback("");

    const validationErrors = validatePastPaperForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (editingId) {
      const updated = papers.map((p) =>
        p.id === editingId
          ? {
              ...p,
              title: form.title.trim(),
              subjectSlug: form.subjectSlug,
              year: Number(form.year),
              examBoard: form.examBoard.trim() || "Verified school upload",
              description: form.description.trim(),
              fileUrl: form.fileUrl.trim(),
              fileName: form.fileName.trim() || "past-paper.pdf",
              isSamplePlaceholder: form.isSamplePlaceholder,
            }
          : p
      );
      writeStorage(STORAGE_KEYS.PAST_PAPERS, updated);
      setFeedback(`Updated past paper "${form.title.trim()}".`);
    } else {
      const newPaper = {
        id: createId("pp"),
        title: form.title.trim(),
        subjectSlug: form.subjectSlug,
        year: Number(form.year),
        examBoard: form.examBoard.trim() || "Placeholder — Replace with verified NESA paper",
        description: form.description.trim(),
        fileUrl: form.fileUrl.trim(),
        fileName: form.fileName.trim() || "past-paper.pdf",
        isSamplePlaceholder: form.isSamplePlaceholder,
        uploadedAt: new Date().toISOString(),
      };
      writeStorage(STORAGE_KEYS.PAST_PAPERS, [newPaper, ...papers]);
      setFeedback(`Added past paper "${newPaper.title}".`);
    }

    setForm(EMPTY_FORM);
    setEditingId(null);
    setErrors({});
  };

  const handleEdit = (paper) => {
    setEditingId(paper.id);
    setForm({
      title: paper.title,
      subjectSlug: paper.subjectSlug,
      year: String(paper.year),
      examBoard: paper.examBoard || "",
      description: paper.description,
      fileUrl: paper.fileUrl || "",
      fileName: paper.fileName || "",
      isSamplePlaceholder: Boolean(paper.isSamplePlaceholder),
    });
    setErrors({});
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    writeStorage(
      STORAGE_KEYS.PAST_PAPERS,
      papers.filter((p) => p.id !== deleteTarget.id)
    );
    setFeedback(`Deleted paper "${deleteTarget.title}".`);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Past Papers Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Organize past examination papers by subject and year. Keep placeholder slots
          clearly marked until replaced with official PDFs.
        </p>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {feedback}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {editingId ? "Edit Past Paper" : "Add Past Paper Entry"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
              }}
              className="text-xs font-semibold text-slate-600 hover:underline"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pp-title" className="block text-sm font-medium text-slate-700">
              Paper Title
            </label>
            <input
              id="pp-title"
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Mathematics National Exam (2025)"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
            {errors.title && <p className="mt-1 text-xs text-rose-600">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="pp-subj" className="block text-sm font-medium text-slate-700">
                Subject
              </label>
              <select
                id="pp-subj"
                value={form.subjectSlug}
                onChange={(e) => setForm((p) => ({ ...p, subjectSlug: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
              >
                {subjects.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pp-year" className="block text-sm font-medium text-slate-700">
                Year
              </label>
              <input
                id="pp-year"
                type="number"
                value={form.year}
                onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
              />
              {errors.year && <p className="mt-1 text-xs text-rose-600">{errors.year}</p>}
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="pp-desc" className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="pp-desc"
            rows={2}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pp-board" className="block text-sm font-medium text-slate-700">
              Source / Exam Board Note
            </label>
            <input
              id="pp-board"
              type="text"
              value={form.examBoard}
              onChange={(e) => setForm((p) => ({ ...p, examBoard: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
          </div>
          <div>
            <label htmlFor="pp-url" className="block text-sm font-medium text-slate-700">
              PDF File Path or URL (demo)
            </label>
            <input
              id="pp-url"
              type="text"
              value={form.fileUrl}
              onChange={(e) => setForm((p) => ({ ...p, fileUrl: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.isSamplePlaceholder}
            onChange={(e) =>
              setForm((p) => ({ ...p, isSamplePlaceholder: e.target.checked }))
            }
            className="h-4 w-4 rounded border-slate-300 text-indigo-900"
          />
          Mark as <strong>Placeholder template</strong> (uncheck only after attaching an official PDF)
        </label>

        <button
          type="submit"
          className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          {editingId ? "Save Changes" : "Add Past Paper"}
        </button>
      </form>

      {/* Papers Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">
          Past Paper Entries ({papers.length})
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 pr-4">Title</th>
                <th className="pb-3 pr-4">Subject</th>
                <th className="pb-3 pr-4">Year</th>
                <th className="pb-3 pr-4">Label</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {papers.map((paper) => (
                <tr key={paper.id}>
                  <td className="py-3 pr-4 font-semibold text-slate-900">{paper.title}</td>
                  <td className="py-3 pr-4 text-slate-600">
                    {subjectNameMap.get(paper.subjectSlug) || paper.subjectSlug}
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{paper.year}</td>
                  <td className="py-3 pr-4">
                    <StatusBadge
                      label={paper.isSamplePlaceholder ? "Placeholder" : "Uploaded PDF"}
                      tone={paper.isSamplePlaceholder ? "amber" : "emerald"}
                    />
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(paper)}
                        className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(paper)}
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
        title="Delete Past Paper"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.title}"?`
            : ""
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
