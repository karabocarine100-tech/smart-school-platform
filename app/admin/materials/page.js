"use client";

// app/admin/materials/page.js
// Admin Learning Materials Management: Add, edit, delete, and approve ("Admin verified").

import { useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS, createId, getMaterials, getSubjects, writeStorage } from "@/lib/storage";
import { validateMaterialForm } from "@/lib/validation";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";

const SAMPLE_FILES = [
  { label: "Mathematics Notes PDF", url: "/samples/mathematics-equations-notes.pdf", name: "mathematics-equations-notes.pdf" },
  { label: "English Grammar PDF", url: "/samples/english-grammar-guide.pdf", name: "english-grammar-guide.pdf" },
  { label: "Physics Electricity PDF", url: "/samples/physics-electricity-notes.pdf", name: "physics-electricity-notes.pdf" },
  { label: "Tech / IT Notes PDF", url: "/samples/javascript-fundamentals-notes.pdf", name: "javascript-fundamentals-notes.pdf" },
];

const EMPTY_FORM = {
  title: "",
  subjectSlug: "mathematics",
  topic: "",
  type: "Study Notes",
  summary: "",
  content: "",
  status: "AI-generated",
  fileUrl: SAMPLE_FILES[0].url,
  fileName: SAMPLE_FILES[0].name,
  curriculumFlag: "",
  referencesText: "",
};

function parseReferences(text = "") {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [titlePart, ...urlParts] = line.split("|");
      const url = (urlParts.join("|") || titlePart).trim();
      const title = urlParts.length > 0 ? titlePart.trim() : url;
      return { title, url };
    })
    .filter((ref) => /^https?:\/\//i.test(ref.url));
}

export default function AdminMaterialsPage() {
  const [subjects, setSubjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = () => {
    setSubjects(getSubjects());
    setMaterials(getMaterials());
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

    const validationErrors = validateMaterialForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (editingId) {
      const updated = materials.map((m) =>
        m.id === editingId
          ? {
              ...m,
              title: form.title.trim(),
              subjectSlug: form.subjectSlug,
              topic: form.topic.trim(),
              type: form.type,
              summary: form.summary.trim(),
              content: form.content.trim(),
              status: form.status,
              fileUrl: form.fileUrl.trim(),
              fileName: form.fileName.trim() || "study-notes.pdf",
              curriculumFlag: form.curriculumFlag.trim(),
              references: parseReferences(form.referencesText),
            }
          : m
      );
      writeStorage(STORAGE_KEYS.MATERIALS, updated);
      setFeedback(`Updated material "${form.title.trim()}".`);
    } else {
      const newItem = {
        id: createId("mat"),
        title: form.title.trim(),
        subjectSlug: form.subjectSlug,
        topic: form.topic.trim(),
        type: form.type,
        summary: form.summary.trim(),
        content: form.content.trim(),
        status: form.status,
        fileUrl: form.fileUrl.trim(),
        fileName: form.fileName.trim() || "study-notes.pdf",
        curriculumFlag: form.curriculumFlag.trim(),
        references: parseReferences(form.referencesText),
        uploadedAt: new Date().toISOString(),
      };
      writeStorage(STORAGE_KEYS.MATERIALS, [newItem, ...materials]);
      setFeedback(`Added material "${newItem.title}".`);
    }

    setForm(EMPTY_FORM);
    setEditingId(null);
    setErrors({});
  };

  const handleToggleVerify = (item) => {
    const nextStatus = item.status === "Admin verified" ? "AI-generated" : "Admin verified";
    const updated = materials.map((m) =>
      m.id === item.id ? { ...m, status: nextStatus } : m
    );
    writeStorage(STORAGE_KEYS.MATERIALS, updated);
    setFeedback(`Marked "${item.title}" as ${nextStatus}.`);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      subjectSlug: item.subjectSlug,
      topic: item.topic,
      type: item.type || "Study Notes",
      summary: item.summary,
      content: item.content || "",
      status: item.status || "AI-generated",
      fileUrl: item.fileUrl || "",
      fileName: item.fileName || "",
      curriculumFlag: item.curriculumFlag || "",
      referencesText: (item.references || [])
        .map((ref) => `${ref.title} | ${ref.url}`)
        .join("\n"),
    });
    setErrors({});
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    writeStorage(
      STORAGE_KEYS.MATERIALS,
      materials.filter((m) => m.id !== deleteTarget.id)
    );
    setFeedback(`Removed material "${deleteTarget.title}".`);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Learning Materials Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Add notes, edit descriptions, and approve AI-generated items as{" "}
          <strong className="text-emerald-700">Admin verified</strong>.
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <strong>File Storage Limitation:</strong> Browser{" "}
        <code className="font-mono">localStorage</code> holds only ~5 MB and is not a
        permanent file server. In this demo, link to sample PDFs in{" "}
        <code className="font-mono">/public/samples/</code> or an external URL. Production
        deployments should store uploaded PDFs in cloud storage (e.g. S3, Supabase Storage, or Firebase).
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {feedback}
        </div>
      )}

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {editingId ? "Edit Learning Material" : "Add Learning Material"}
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
            <label htmlFor="mat-title" className="block text-sm font-medium text-slate-700">
              Title
            </label>
            <input
              id="mat-title"
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Understanding Quadratic Graphs"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
            {errors.title && <p className="mt-1 text-xs text-rose-600">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="mat-subj" className="block text-sm font-medium text-slate-700">
              Subject
            </label>
            <select
              id="mat-subj"
              value={form.subjectSlug}
              onChange={(e) => setForm((p) => ({ ...p, subjectSlug: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            >
              {subjects.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="mat-topic" className="block text-sm font-medium text-slate-700">
              Topic
            </label>
            <input
              id="mat-topic"
              type="text"
              list="subject-topic-options"
              value={form.topic}
              onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
              placeholder="Topic name"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
            <datalist id="subject-topic-options">
              {(subjects.find((s) => s.slug === form.subjectSlug)?.topics || []).map((t) => (
                <option key={t.id || t.title} value={t.title} />
              ))}
            </datalist>
            {errors.topic && <p className="mt-1 text-xs text-rose-600">{errors.topic}</p>}
          </div>

          <div>
            <label htmlFor="mat-type" className="block text-sm font-medium text-slate-700">
              Resource Type
            </label>
            <select
              id="mat-type"
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            >
              <option value="Study Notes">Study Notes</option>
              <option value="Summary Sheet">Summary Sheet</option>
              <option value="PDF Guide">PDF Guide</option>
            </select>
          </div>

          <div>
            <label htmlFor="mat-status" className="block text-sm font-medium text-slate-700">
              Review Status
            </label>
            <select
              id="mat-status"
              value={form.status}
              onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            >
              <option value="AI-generated">AI-generated</option>
              <option value="Admin verified">Admin verified</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="mat-summary" className="block text-sm font-medium text-slate-700">
            Short Summary
          </label>
          <textarea
            id="mat-summary"
            rows={2}
            value={form.summary}
            onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
          {errors.summary && <p className="mt-1 text-xs text-rose-600">{errors.summary}</p>}
        </div>

        <div>
          <label htmlFor="mat-content" className="block text-sm font-medium text-slate-700">
            Full Lesson Notes (optional)
          </label>
          <textarea
            id="mat-content"
            rows={3}
            value={form.content}
            onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
            placeholder="Students can click 'Read Notes' to expand this text."
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
        </div>

        <div>
          <label htmlFor="mat-refs" className="block text-sm font-medium text-slate-700">
            Trustworthy External References (optional, one per line)
          </label>
          <textarea
            id="mat-refs"
            rows={2}
            value={form.referencesText}
            onChange={(e) => setForm((p) => ({ ...p, referencesText: e.target.value }))}
            placeholder={"Khan Academy — Quadratics | https://www.khanacademy.org/..."}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="mat-sample" className="block text-sm font-medium text-slate-700">
              Attach Sample PDF (demo)
            </label>
            <select
              id="mat-sample"
              value={form.fileUrl}
              onChange={(e) => {
                const match = SAMPLE_FILES.find((f) => f.url === e.target.value);
                setForm((p) => ({
                  ...p,
                  fileUrl: e.target.value,
                  fileName: match ? match.name : p.fileName,
                }));
              }}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            >
              {SAMPLE_FILES.map((f) => (
                <option key={f.url} value={f.url}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="mat-flag" className="block text-sm font-medium text-slate-700">
              Curriculum Verification Note (optional)
            </label>
            <input
              id="mat-flag"
              type="text"
              value={form.curriculumFlag}
              onChange={(e) => setForm((p) => ({ ...p, curriculumFlag: e.target.value }))}
              placeholder="Flag uncertain syllabus points here"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          {editingId ? "Save Material Changes" : "Add Material"}
        </button>
      </form>

      {/* Materials List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">
          All Learning Materials ({materials.length})
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[660px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 pr-4">Material</th>
                <th className="pb-3 pr-4">Subject</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {materials.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.topic}</p>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">
                    {subjectNameMap.get(item.subjectSlug) || item.subjectSlug}
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge
                      label={item.status}
                      tone={item.status === "Admin verified" ? "emerald" : "amber"}
                    />
                  </td>
                  <td className="py-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleVerify(item)}
                        className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        {item.status === "Admin verified" ? "Unverify" : "Approve"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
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
        title="Delete Learning Material"
        message={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.title}"?`
            : ""
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
