"use client";

import { useState } from "react";
import { miniQuiz } from "@/lib/content";

export function WarmupQuiz() {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
  };

  const reset = () => {
    setSelected(null);
    setSubmitted(false);
  };

  const isCorrect = submitted && selected === miniQuiz.answerIndex;

  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-violet-50 via-white to-white p-8 shadow-sm dark:border-slate-800 dark:from-slate-950 dark:to-slate-900">
      <header className="flex flex-col gap-2">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
          Grammar Warm-up
        </span>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Quick check before class
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Train your ear for the present perfect. Read the prompt, choose your
          answer, and reveal the teacher tip.
        </p>
      </header>
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/90 p-6 dark:border-slate-700 dark:bg-slate-900/80">
        <p className="text-base font-medium text-slate-800 dark:text-slate-100">
          {miniQuiz.question}
        </p>
        <div className="flex flex-col gap-3">
          {miniQuiz.choices.map((choice, idx) => {
            const active = selected === idx;
            const correct = submitted && idx === miniQuiz.answerIndex;
            const incorrect = submitted && active && !correct;

            return (
              <button
                key={choice}
                type="button"
                onClick={() => (!submitted ? setSelected(idx) : null)}
                className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  active
                    ? "border-violet-400 bg-violet-50 text-violet-700 dark:border-violet-500/50 dark:bg-violet-500/10 dark:text-violet-200"
                    : "border-slate-200 bg-white text-slate-600 hover:border-violet-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-violet-500/40"
                } ${correct ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-500/10 dark:text-emerald-200" : ""} ${
                  incorrect
                    ? "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/50 dark:bg-rose-500/10 dark:text-rose-200"
                    : ""
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onSubmit}
            disabled={selected === null || submitted}
            type="button"
            className="rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-violet-500 dark:hover:bg-violet-400 dark:disabled:bg-slate-700 dark:disabled:text-slate-500"
          >
            Check answer
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-transparent px-4 py-2 text-sm font-medium text-violet-600 hover:border-violet-200 hover:bg-violet-50 dark:text-violet-300 dark:hover:border-violet-500/40 dark:hover:bg-violet-500/10"
          >
            Try another time
          </button>
        </div>
        {submitted && (
          <div
            role="status"
            className={`rounded-2xl border px-4 py-3 text-sm ${
              isCorrect
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200"
                : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
            }`}
          >
            {isCorrect ? "Excellent! " : "Almost! "}
            {miniQuiz.tip}
          </div>
        )}
      </div>
    </section>
  );
}
