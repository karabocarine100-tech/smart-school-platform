"use client";

// app/admin/practice-questions/page.js
// Admin Practice Question Management (localStorage-backed additions to the static bank).

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  STORAGE_KEYS,
  createId,
  getSubjects,
  readStorage,
  writeStorage,
} from "@/lib/storage";
import { practiceQuestions } from "@/data/practiceQuestions";
import StatusBadge from "@/components/StatusBadge";
import DifficultyBadge from "@/components/DifficultyBadge";
import ConfirmModal from "@/components/ConfirmModal";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const OPTION_LETTERS = ["A", "B", "C", "D"];

const EMPTY_FORM = {
  subjectSlug: "mathematics",
  topic: "",
  difficulty: "Easy",
  question: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctAnswer: 0,
  explanation: "",
};

export default function AdminPracticeQuestionsPage() {
  const [subjects, setSubjects] = useState([]);
  const [customQuestions, setCustomQuestions] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(() => {
    setSubjects(getSubjects());
    const custom = readStorage(STORAGE_KEYS.PRACTICE_QUESTIONS, []);
    setCustomQuestions(Array.isArray(custom) ? custom : []);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(load);
    window.addEventListener("ss-storage-updated", load);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", load);
    };
  }, [load]);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  const totalQuestions = practiceQuestions.length + customQuestions.length;

  const validate = () => {
    const next = {};
    if (!form.topic.trim()) next.topic = "Topic is required.";
    if (!form.question.trim()) next.question = "Question text is required.";
    if (!form.optionA.trim() || !form.optionB.trim() || !form.optionC.trim() || !form.optionD.trim()) {
      next.options = "All four options are required.";
    }
    if (!form.explanation.trim()) next.explanation = "Explanation is required.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback("");
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const record = {
      id: editingId || createId("prac"),
      subjectSlug: form.subjectSlug,
      topic: form.topic.trim(),
      difficulty: form.difficulty,
      question: form.question.trim(),
      options: [form.optionA.trim(), form.optionB.trim(), form.optionC.trim(), form.optionD.trim()],
      correctAnswer: Number(form.correctAnswer),
      explanation: form.explanation.trim(),
      sourceLabel: "AI-generated",
    };

    const updated = editingId
      ? customQuestions.map((item) => (item.id === editingId ? record : item))
      : [record, ...customQuestions];
    writeStorage(STORAGE_KEYS.PRACTICE_QUESTIONS, updated);
    setFeedback(editingId ? "Practice question updated." : "Practice question added.");
    setForm(EMPTY_FORM);
    setEditingId(null);
    setErrors({});
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      subjectSlug: item.subjectSlug,
      topic: item.topic,
      difficulty: item.difficulty || "Easy",
      question: item.question,
      optionA: item.options[0] || "",
      optionB: item.options[1] || "",
      optionC: item.options[2] || "",
      optionD: item.options[3] || "",
      correctAnswer: item.correctAnswer,
      explanation: item.explanation || "",
    });
    setErrors({});
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    writeStorage(
      STORAGE_KEYS.PRACTICE_QUESTIONS,
      customQuestions.filter((item) => item.id !== deleteTarget.id)
    );
    setFeedback(`Deleted practice question "${deleteTarget.question.slice(0, 60)}..."`);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Practice Question Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Add or edit exam-style multiple-choice questions saved in{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>.
          New questions are labeled <strong className="text-amber-700">AI-generated</strong>{" "}
          until reviewed by an administrator.
        </p>
        <p className="mt-2 text-xs font-medium text-indigo-800">
          {totalQuestions} total practice questions available ({customQuestions.length} admin-added
          · {totalQuestions - customQuestions.length} built-in)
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
            {editingId ? "Edit Practice Question" : "Add Practice Question"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
                setErrors({});
              }}
              className="text-xs font-semibold text-slate-600 hover:underline"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="pq-subject" className="block text-sm font-medium text-slate-700">
              Subject
            </label>
            <select
              id="pq-subject"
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
          <div>
            <label htmlFor="pq-topic" className="block text-sm font-medium text-slate-700">
              Topic
            </label>
            <input
              id="pq-topic"
              type="text"
              list="pq-topic-options"
              value={form.topic}
              onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
            <datalist id="pq-topic-options">
              {(subjects.find((s) => s.slug === form.subjectSlug)?.topics || []).map((t) => (
                <option key={t.id || t.title} value={t.title} />
              ))}
            </datalist>
            {errors.topic && <p className="mt-1 text-xs text-rose-600">{errors.topic}</p>}
          </div>
          <div>
            <label htmlFor="pq-difficulty" className="block text-sm font-medium text-slate-700">
              Difficulty
            </label>
            <select
              id="pq-difficulty"
              value={form.difficulty}
              onChange={(e) => setForm((p) => ({ ...p, difficulty: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            >
              {DIFFICULTIES.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="pq-question" className="block text-sm font-medium text-slate-700">
            Question
          </label>
          <textarea
            id="pq-question"
            rows={2}
            value={form.question}
            onChange={(e) => setForm((p) => ({ ...p, question: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
          {errors.question && <p className="mt-1 text-xs text-rose-600">{errors.question}</p>}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {["A", "B", "C", "D"].map((letter, idx) => (
            <div key={letter}>
              <label
                htmlFor={`pq-opt-${letter}`}
                className="block text-sm font-medium text-slate-700"
              >
                Option {letter}
              </label>
              <input
                id={`pq-opt-${letter}`}
                type="text"
                value={form[`option${letter}`]}
                onChange={(e) => setForm((p) => ({ ...p, [`option${letter}`]: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
              />
            </div>
          ))}
        </div>
        {errors.options && <p className="text-xs text-rose-600">{errors.options}</p>}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pq-correct" className="block text-sm font-medium text-slate-700">
              Correct Answer
            </label>
            <select
              id="pq-correct"
              value={form.correctAnswer}
              onChange={(e) => setForm((p) => ({ ...p, correctAnswer: Number(e.target.value) }))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            >
              {OPTION_LETTERS.map((letter, idx) => (
                <option key={letter} value={idx}>
                  {letter}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pq-explanation" className="block text-sm font-medium text-slate-700">
              Explanation
            </label>
            <input
              id="pq-explanation"
              type="text"
              value={form.explanation}
              onChange={(e) => setForm((p) => ({ ...p, explanation: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
            {errors.explanation && (
              <p className="mt-1 text-xs text-rose-600">{errors.explanation}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          {editingId ? "Save Changes" : "Add Question"}
        </button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">
          Admin-Added Questions ({customQuestions.length})
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Built-in questions in data/practiceQuestions.js are read-only; your additions appear
          immediately on the Practice page.
        </p>
        {customQuestions.length === 0 ? (
          <p className="mt-4 text-sm text-slate-600">
            No admin-added practice questions yet. Use the form above to create one.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {customQuestions.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      label={subjectNameMap.get(item.subjectSlug) || item.subjectSlug}
                      tone="indigo"
                    />
                    <DifficultyBadge level={item.difficulty} />
                    <StatusBadge label="AI-generated" tone="amber" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{item.question}</p>
                  <p className="mt-1 text-xs text-slate-500">Topic: {item.topic}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Practice Question"
        message={deleteTarget ? "Are you sure you want to remove this question?" : ""}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
