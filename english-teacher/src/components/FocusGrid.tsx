import { focusAreas } from "@/lib/content";

export function FocusGrid() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
      <header className="flex flex-col gap-2 pb-6">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
          Skill Tracks
        </span>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Choose your focus for the week
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Each track blends grammar, vocabulary, pronunciation, and real-world
          tasks. Mix and match depending on how much time you have.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {focusAreas.map((area) => (
          <article
            key={area.title}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:from-slate-900/80 dark:to-slate-950"
          >
            <div className="flex flex-col gap-4">
              <div>
                <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                  {area.level}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {area.description}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {area.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-sky-600 transition-colors group-hover:text-sky-500 dark:text-sky-400">
              Start track
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
