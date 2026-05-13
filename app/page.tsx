"use client";

import { useState } from "react";

const QUOTES = [
  "Small steps every day compound into extraordinary outcomes. You are already further than you think.",
  "Your next breakthrough often hides one rep, one line of code, or one honest attempt after you want to quit.",
  "Progress is not linear. Trust the process, adjust the plan, and keep showing up.",
  "Clarity comes from motion, not waiting. Ship something small today and learn from the real world.",
  "You do not need permission to begin. Start messy, iterate fast, and let momentum be your mentor.",
];

function pickRandomQuote(): string {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)]!;
}

export default function Home() {
  const [quote, setQuote] = useState<string | null>(null);

  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-zinc-950 px-4 py-16 font-sans">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.25),transparent)]" />
      <article className="relative w-full max-w-md rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-8 shadow-2xl shadow-black/40 ring-1 ring-white/5 backdrop-blur-md">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
            AI Quote Generator
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Motivation on demand — tap generate for a fresh line.
          </p>
        </header>

        <blockquote className="mb-8 min-h-[5.5rem] rounded-xl border border-zinc-800/60 bg-zinc-950/50 px-5 py-4 text-center">
          <p className="text-base leading-relaxed text-zinc-200">
            {quote ?? (
              <span className="text-zinc-500 italic">
                Press Generate Quote to see your first message.
              </span>
            )}
          </p>
        </blockquote>

        <button
          type="button"
          onClick={() => setQuote(pickRandomQuote())}
          className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:from-violet-500 hover:to-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 active:scale-[0.98]"
        >
          Generate Quote
        </button>
      </article>
    </div>
  );
}
