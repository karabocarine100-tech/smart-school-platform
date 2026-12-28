"use client";

// components/QuizQuestion.js
// Captures a student's selected option WITHOUT revealing the answer immediately.
// Marking happens only when the full quiz is submitted.

import DifficultyBadge from "@/components/DifficultyBadge";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export default function QuizQuestion({
  question,
  index,
  selectedOption,
  onSelect,
  showValidationError = false,
}) {
  return (
    <article
      className={`rounded-2xl border bg-white p-5 shadow-sm transition-colors ${
        showValidationError ? "border-rose-400 ring-1 ring-rose-200" : "border-slate-200"
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
          {index + 1}
        </span>
        <div className="flex-1">
          {question.difficulty && (
            <div className="mb-2">
              <DifficultyBadge level={question.difficulty} />
            </div>
          )}
          <h3 className="text-base font-semibold text-slate-900">{question.question}</h3>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {question.options.map((option, optIdx) => {
              const isSelected = selectedOption === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => onSelect(question.id, optIdx)}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition-colors ${
                    isSelected
                      ? "border-indigo-700 bg-indigo-50 text-indigo-950 font-medium"
                      : "border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300 hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      isSelected
                        ? "border-indigo-700 bg-indigo-700 text-white"
                        : "border-slate-400 text-slate-600"
                    }`}
                  >
                    {OPTION_LETTERS[optIdx]}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {showValidationError && (
            <p className="mt-2.5 text-xs font-medium text-rose-600">
              Please select an answer for this question before submitting.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
