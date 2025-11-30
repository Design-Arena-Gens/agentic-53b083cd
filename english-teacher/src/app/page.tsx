import { ConversationDeck } from "@/components/ConversationDeck";
import { FlashcardCarousel } from "@/components/FlashcardCarousel";
import { FocusGrid } from "@/components/FocusGrid";
import { LearningStats } from "@/components/LearningStats";
import { WarmupQuiz } from "@/components/WarmupQuiz";
import { WeeklyPlanner } from "@/components/WeeklyPlanner";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-50 text-slate-900 dark:from-slate-950 dark:via-slate-950/80 dark:to-slate-900">
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.11),_transparent_60%)]" />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-20 pt-24 md:flex-row md:items-center md:gap-16 md:pb-24 md:pt-28">
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
              Teacher Language • Inglês
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 md:text-5xl dark:text-white">
              Guide your English journey with a teacher-designed digital studio.
            </h1>
            <p className="mt-6 max-w-xl text-base text-slate-600 md:text-lg dark:text-slate-300">
              Blend live classes, self-study, and pronunciation coaching in one
              place. Lessons are written in English with support in Portuguese
              when it accelerates learning.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#weekly-plan"
                className="rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400"
              >
                View the weekly plan
              </a>
              <a
                href="#practice"
                className="rounded-full border border-sky-200 px-6 py-3 text-sm font-semibold text-sky-600 transition hover:border-sky-400 hover:bg-sky-50 dark:border-sky-500/40 dark:text-sky-300 dark:hover:border-sky-500/70 dark:hover:bg-sky-500/10"
              >
                Start practicing
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Live + Digital",
                  description: "Structured slides & recordings for flipped classes.",
                },
                {
                  title: "Brazilian-friendly",
                  description:
                    "Contrastive grammar explanations fight literal translation.",
                },
                {
                  title: "Action tasks",
                  description:
                    "Every lesson finishes with a real-world communication output.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/40 bg-white/60 p-4 shadow-sm backdrop-blur-sm dark:border-white/5 dark:bg-white/5"
                >
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-lg backdrop-blur md:max-w-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="rounded-2xl bg-gradient-to-br from-sky-500/90 to-blue-500/80 p-6 text-white shadow-lg">
              <p className="text-xs uppercase tracking-[0.25em] text-white/80">
                Daily lesson snapshot
              </p>
              <p className="mt-4 text-lg font-semibold">
                Topic: Travel Stories
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-white/90">
                <li>• Warm-up: Two truths and a lie</li>
                <li>• Focus: Past simple vs. past continuous</li>
                <li>• Task: Record a 90-second story for feedback</li>
              </ul>
              <p className="mt-5 text-xs uppercase tracking-[0.3em] text-white/70">
                Teacher tip
              </p>
              <p className="mt-2 text-sm text-white/90">
                Encourage students to plan key vocabulary before speaking for
                smoother delivery.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950/60">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                Toolkit preview
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
                <li>• Lesson planner with timing suggestions</li>
                <li>• Student reflection prompts in Portuguese</li>
                <li>• AI pronunciation checker workflow</li>
              </ul>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 md:gap-20">
        {/* Stats overview */}
        <section id="overview" className="mt-6">
          <LearningStats />
        </section>

        {/* Focus tracks */}
        <FocusGrid />

        {/* Practice widgets */}
        <section
          id="practice"
          className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
        >
          <FlashcardCarousel />
          <WarmupQuiz />
        </section>

        {/* Weekly plan */}
        <section id="weekly-plan">
          <WeeklyPlanner />
        </section>

        {/* Conversation prompts */}
        <ConversationDeck />
      </main>
      <footer className="border-t border-slate-200/60 bg-white/60 py-10 text-center text-xs text-slate-500 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/60 dark:text-slate-400">
        Teacher Language Inglês — crafted for educators and learners in Brazil.
        Practice daily, speak boldly.
      </footer>
    </div>
  );
}
