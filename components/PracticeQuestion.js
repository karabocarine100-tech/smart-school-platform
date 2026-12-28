"use client";

// components/PracticeQuestion.js
// Gives IMMEDIATE feedback, highlights the correct answer,
// and shows a simple explanation right after a student picks an option.

import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import DifficultyBadge from "@/components/DifficultyBadge";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export default function PracticeQuestion({ question, index, subjectName }) {
  const [selected, setSelected] = useState(null);
  const hasAnswered = selected !== null;
  const isCorrect = selected === question.correctAnswer;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-900 text-xs font-bold text-white">
            {index + 1}
          </span>
          {subjectName && <StatusBadge label={subjectName} tone="indigo" />}
          <StatusBadge label={question.topic} tone="slate" />
          <DifficultyBadge level={question.difficulty} />
        </div>
        <StatusBadge label={question.sourceLabel || "AI-generated"} tone="amber" />
      </div>

      <h3 className="mt-4 text-base font-semibold text-slate-900">{question.question}</h3>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {question.options.map((option, optIdx) => {
          let style =
            "border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50";

          if (hasAnswered) {
            if (optIdx === question.correctAnswer) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-900";
            } else if (optIdx === selected) {
              style = "border-rose-400 bg-rose-50 text-rose-900";
            } else {
              style = "border-slate-200 bg-white text-slate-400";
            }
          }

          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => setSelected(optIdx)}
              disabled={hasAnswered}
              className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition-colors ${style}`}
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                {OPTION_LETTERS[optIdx]}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div
          className={`mt-4 rounded-xl border p-4 text-sm ${
            isCorrect
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-rose-200 bg-rose-50 text-rose-900"
          }`}
        >
          <p className="font-bold">
            {isCorrect
              ? "Correct! Well done."
              : `Not quite. The correct answer is ${OPTION_LETTERS[question.correctAnswer]}.`}
          </p>
          <p className="mt-1 leading-relaxed">{question.explanation}</p>
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="mt-3 text-xs font-semibold underline underline-offset-2 hover:opacity-80"
          >
            Try this question again
          </button>
        </div>
      )}
    </article>
  );
}
