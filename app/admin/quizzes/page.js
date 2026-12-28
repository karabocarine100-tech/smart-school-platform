"use client";

// app/admin/quizzes/page.js
// Admin Quiz Management (localStorage-backed additions to the static quiz bank).

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  STORAGE_KEYS,
  createId,
  getSubjects,
  readStorage,
  toSlug,
  writeStorage,
} from "@/lib/storage";
import { quizzes } from "@/data/quizzes";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const OPTION_LETTERS = ["A", "B", "C", "D"];

function emptyQuestion() {
  return {
    id: createId("qzq"),
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    difficulty: "Easy",
    explanation: "",
  };
}

const EMPTY_FORM = {
  title: "",
  subjectSlug: "mathematics",
  description: "",
  durationMinutes: 10,
  questions: [emptyQuestion()],
};

export default function AdminQuizzesPage() {
  const [subjects, setSubjects] = useState([]);
  const [customQuizzes, setCustomQuizzes] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingSlug, setEditingSlug] = useState(null);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(() => {
    setSubjects(getSubjects());
    const custom = readStorage(STORAGE_KEYS.ADMIN_QUIZZES, []);
    setCustomQuizzes(Array.isArray(custom) ? custom : []);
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

  const totalQuizzes = quizzes.length + customQuizzes.length;

  const updateQuestion = (index, field, value) => {
    setForm((prev) => {
      const questions = prev.questions.map((q, i) =>
        i === index ? { ...q, [field]: value } : q
      );
      return { ...prev, questions };
    });
  };

  const updateOption = (qIndex, oIndex, value) => {
    setForm((prev) => {
      const questions = prev.questions.map((q, i) => {
        if (i !== qIndex) return q;
        const options = q.options.map((opt, j) => (j === oIndex ? value : opt));
        return { ...q, options };
      });
      return { ...prev, questions };
    });
  };

  const addQuestionRow = () =>
    setForm((prev) => ({ ...prev, questions: [...prev.questions, emptyQuestion()] }));

  const removeQuestionRow = (index) =>
    setForm((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index),
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback("");
    const next = {};
    if (!form.title.trim()) next.title = "Quiz title is required.";
    if (!form.description.trim()) next.description = "Description is required.";

    const invalidQuestions = form.questions
      .map((q, i) => {
        if (!q.question.trim()) return `Question ${i + 1} needs text.`;
        if (q.options.some((opt) => !opt.trim()))
          return `Question ${i + 1} needs all four options.`;
        if (!q.explanation.trim()) return `Question ${i + 1} needs an explanation.`;
        return "";
      })
      .filter(Boolean);
    if (invalidQuestions.length > 0) next.questions = invalidQuestions.join(" ");

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const slug = toSlug(form.title) || createId("quiz");
    const existingSlugs = [...quizzes, ...customQuizzes].map((q) => q.slug);
    if (!editingSlug && existingSlugs.includes(slug)) {
      setErrors({ title: "A quiz with this title/slug already exists." });
      return;
    }

    const record = {
      slug: editingSlug || slug,
      title: form.title.trim(),
      subjectSlug: form.subjectSlug,
      description: form.description.trim(),
      durationMinutes: Math.max(1, Number(form.durationMinutes) || 10),
      sourceLabel: "AI-generated",
      questions: form.questions.map((q) => ({
        id: q.id || createId("qzq"),
        difficulty: q.difficulty,
        question: q.question.trim(),
        options: q.options.map((opt) => opt.trim()),
        correctAnswer: Number(q.correctAnswer),
        explanation: q.explanation.trim(),
      })),
    };

    const updated = editingSlug
      ? customQuizzes.map((quiz) => (quiz.slug === editingSlug ? record : quiz))
      : [record, ...customQuizzes];
    writeStorage(STORAGE_KEYS.ADMIN_QUIZZES, updated);
    setFeedback(editingSlug ? "Quiz updated." : "Quiz added and ready to take.");
    setForm(EMPTY_FORM);
    setEditingSlug(null);
    setErrors({});
  };

  const handleEdit = (quiz) => {
    setEditingSlug(quiz.slug);
    setForm({
      title: quiz.title,
      subjectSlug: quiz.subjectSlug,
      description: quiz.description,
      durationMinutes: quiz.durationMinutes,
      questions: quiz.questions.map((q) => ({
        id: q.id,
        question: q.question,
        options: [...q.options],
        correctAnswer: q.correctAnswer,
        difficulty: q.difficulty || "Easy",
        explanation: q.explanation || "",
      })),
    });
    setErrors({});
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    writeStorage(
      STORAGE_KEYS.ADMIN_QUIZZES,
      customQuizzes.filter((quiz) => quiz.slug !== deleteTarget.slug)
    );
    setFeedback(`Deleted quiz "${deleteTarget.title}".`);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Quiz Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Create custom auto-marked quizzes saved in{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>.
          Every quiz is labeled <strong className="text-amber-700">AI-generated</strong>{" "}
          until reviewed by an administrator.
        </p>
        <p className="mt-2 text-xs font-medium text-indigo-800">
          {totalQuizzes} total quizzes available ({customQuizzes.length} admin-added ·{" "}
          {totalQuizzes - customQuizzes.length} built-in)
        </p>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {feedback}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {editingSlug ? "Edit Quiz" : "Add New Quiz"}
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

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="quiz-title" className="block text-sm font-medium text-slate-700">
              Quiz Title
            </label>
            <input
              id="quiz-title"
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Algebra Mixed Quiz"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
            {errors.title && <p className="mt-1 text-xs text-rose-600">{errors.title}</p>}
          </div>
          <div>
            <label htmlFor="quiz-subject" className="block text-sm font-medium text-slate-700">
              Subject
            </label>
            <select
              id="quiz-subject"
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
            <label htmlFor="quiz-duration" className="block text-sm font-medium text-slate-700">
              Duration (minutes)
            </label>
            <input
              id="quiz-duration"
              type="number"
              min={1}
              max={180}
              value={form.durationMinutes}
              onChange={(e) => setForm((p) => ({ ...p, durationMinutes: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
            />
          </div>
        </div>

        <div>
          <label htmlFor="quiz-desc" className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="quiz-desc"
            rows={2}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              Questions ({form.questions.length})
            </h3>
            <button
              type="button"
              onClick={addQuestionRow}
              className="rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-900 hover:bg-indigo-100"
            >
              + Add Question
            </button>
          </div>
          {errors.questions && <p className="text-xs text-rose-600">{errors.questions}</p>}

          {form.questions.map((q, qIndex) => (
            <div
              key={q.id}
              className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Question {qIndex + 1}
                </span>
                {form.questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestionRow(qIndex)}
                    className="text-xs font-semibold text-rose-700 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>

              <input
                type="text"
                value={q.question}
                onChange={(e) => updateQuestion(qIndex, "question", e.target.value)}
                placeholder="Question text"
                aria-label={`Question ${qIndex + 1} text`}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
              />

              <div className="grid gap-2 sm:grid-cols-2">
                {OPTION_LETTERS.map((letter, oIndex) => (
                  <input
                    key={letter}
                    type="text"
                    value={q.options[oIndex]}
                    onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                    placeholder={`Option ${letter}`}
                    aria-label={`Question ${qIndex + 1} option ${letter}`}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
                  />
                ))}
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                <select
                  value={q.correctAnswer}
                  onChange={(e) =>
                    updateQuestion(qIndex, "correctAnswer", Number(e.target.value))
                  }
                  aria-label={`Question ${qIndex + 1} correct answer`}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
                >
                  {OPTION_LETTERS.map((letter, idx) => (
                    <option key={letter} value={idx}>
                      Correct: {letter}
                    </option>
                  ))}
                </select>
                <select
                  value={q.difficulty}
                  onChange={(e) => updateQuestion(qIndex, "difficulty", e.target.value)}
                  aria-label={`Question ${qIndex + 1} difficulty`}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
                >
                  {DIFFICULTIES.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={q.explanation}
                  onChange={(e) => updateQuestion(qIndex, "explanation", e.target.value)}
                  placeholder="Explanation"
                  aria-label={`Question ${qIndex + 1} explanation`}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          {editingSlug ? "Save Quiz Changes" : "Create Quiz"}
        </button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">
          Admin-Added Quizzes ({customQuizzes.length})
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Built-in quizzes in data/quizzes.js are read-only; your quizzes appear immediately on
          the Quizzes page and are auto-marked like any other quiz.
        </p>
        {customQuizzes.length === 0 ? (
          <p className="mt-4 text-sm text-slate-600">
            No admin-added quizzes yet. Use the form above to create one.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {customQuizzes.map((quiz) => (
              <div
                key={quiz.slug}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      label={subjectNameMap.get(quiz.subjectSlug) || quiz.subjectSlug}
                      tone="indigo"
                    />
                    <StatusBadge label="AI-generated" tone="amber" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{quiz.title}</p>
                  <p className="text-xs text-slate-500">
                    {quiz.questions.length} questions · /quizzes/{quiz.slug}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(quiz)}
                    className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(quiz)}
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
        title="Delete Quiz"
        message={deleteTarget ? `Are you sure you want to delete "${deleteTarget.title}"?` : ""}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
