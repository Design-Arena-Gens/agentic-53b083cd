const stats = [
  {
    label: "Active learners",
    value: "1,200+",
    description: "Brazilian students practicing every week with live feedback.",
  },
  {
    label: "Lesson templates",
    value: "45",
    description: "Curated slide decks and worksheets for blended learning.",
  },
  {
    label: "Teacher response time",
    value: "<12h",
    description: "Ask questions in English or Portuguese and get quick support.",
  },
];

export function LearningStats() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300">
          Why learners stay
        </span>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Real outcomes for motivated students
        </h2>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {stats.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/50"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
              {item.label}
            </p>
            <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
              {item.value}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
