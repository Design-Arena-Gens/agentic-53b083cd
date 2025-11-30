import { weeklyPlan } from "@/lib/content";

export function WeeklyPlanner() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-white p-8 shadow-sm dark:border-slate-800 dark:from-slate-950 dark:via-slate-950/90 dark:to-slate-900">
      <header className="flex flex-col gap-2 pb-6">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300">
          Five-Day Roadmap
        </span>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          A balanced routine curated for Brazilian learners
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Stay consistent with bite-sized sessions. Each day blends Portuguese
          contrastive notes with communicative tasks in English.
        </p>
      </header>
      <div className="flex flex-col gap-4">
        {weeklyPlan.map((session) => (
          <article
            key={session.day}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/90 p-5 transition hover:border-sky-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-sky-500/40"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-sky-500/10 text-center text-sm font-semibold leading-10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                  {session.day.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {session.theme}
                  </h3>
                  <p className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    {session.day}
                  </p>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-300">
                {session.goal}
              </p>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {session.activity}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
