"use client";

import { useState } from "react";
import { flashcards } from "@/lib/content";

export function FlashcardCarousel() {
  const [index, setIndex] = useState(0);
  const card = flashcards[index];

  const prev = () => {
    setIndex((current) =>
      current === 0 ? flashcards.length - 1 : current - 1,
    );
  };

  const next = () => {
    setIndex((current) =>
      current === flashcards.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/95 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
      <header className="flex flex-col gap-2">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
          Vocabulary Lab
        </span>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Tap through daily flashcards
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Learn natural expressions that native speakers use every day. Say the
          example sentence aloud to build spoken fluency.
        </p>
      </header>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-white p-6 shadow-inner dark:border-slate-700 dark:from-slate-950 dark:via-slate-900">
        <div className="flex flex-col gap-4">
          <p className="text-xs uppercase tracking-wide text-emerald-500 dark:text-emerald-400">
            Expression #{index + 1}
          </p>
          <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
            {card.term}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-200">
            {card.definition}
          </p>
          <div className="rounded-2xl bg-white/70 p-4 text-sm italic text-slate-500 shadow dark:bg-slate-900/70 dark:text-slate-300">
            “{card.example}”
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <button
            type="button"
            onClick={prev}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold transition hover:border-emerald-300 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
          >
            Prev
          </button>
          <div>
            {index + 1} / {flashcards.length}
          </div>
          <button
            type="button"
            onClick={next}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-emerald-600 transition hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-950 dark:text-emerald-400 dark:hover:border-emerald-500/60"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
