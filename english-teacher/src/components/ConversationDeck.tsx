import { conversationPrompts } from "@/lib/content";

export function ConversationDeck() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
      <header className="flex flex-col gap-2 pb-6">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500 dark:text-orange-300">
          Speaking Studio
        </span>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Conversation cards for pair work
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Use these scenarios for role-plays or self-recording. Focus on clear
          pronunciation and follow-up questions.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {conversationPrompts.map((prompt) => (
          <article
            key={prompt.title}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-orange-50/60 p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:from-slate-900/90 dark:via-slate-900 dark:to-orange-950/40"
          >
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {prompt.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {prompt.scenario}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-500 dark:text-orange-300">
                Useful Language
              </p>
              <ul className="mt-2 flex flex-col gap-1 text-sm text-slate-600 dark:text-slate-200">
                {prompt.usefulLanguage.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
