"use client";

import { useState } from "react";

const QUOTES = [
  "Show up. Stack tiny wins. Let consistency do the heavy lifting.",
  "Done beats perfect. Ship the version you have today.",
  "Your pace is valid. Forward is forward.",
  "Rest is part of the work. Recharge, then return sharper.",
  "One focused hour beats a distracted day. Protect your attention.",
  "You do not need the whole map—just the next step.",
  "Discomfort is data, not a stop sign. Read it, adjust, keep going.",
  "Compare less, build more. Your timeline is yours.",
  "Energy follows action. Start small; momentum will meet you.",
  "Be kind to yourself while you grow. Progress includes rough drafts.",
];

export default function Home() {
  const [quote, setQuote] = useState<string | null>(null);

  function generateQuote() {
    const next = QUOTES[Math.floor(Math.random() * QUOTES.length)]!;
    setQuote(next);
  }

  async function copyQuote() {
    if (!quote) return;
    await navigator.clipboard.writeText(quote);
    window.alert("Copied!");
  }

  return (
    <div className="relative flex min-h-dvh w-full flex-1 flex-col items-center justify-center bg-zinc-950 px-5 py-14 font-sans sm:px-8 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-15%,rgba(120,119,198,0.22),transparent)]" />
      <article className="relative mx-auto flex w-full max-w-lg flex-col items-center space-y-10 rounded-2xl border border-zinc-800/80 bg-zinc-900/75 p-9 shadow-2xl shadow-black/50 ring-1 ring-white/5 backdrop-blur-md sm:rounded-3xl sm:p-12">
        <header className="w-full max-w-sm space-y-3 text-center">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            AI Quote Generator
          </h1>
          <p className="text-pretty text-sm leading-relaxed text-zinc-500 sm:text-base">
            Motivation on demand — tap generate for a fresh line.
          </p>
        </header>

        <blockquote className="w-full max-w-md min-h-[6.5rem] rounded-2xl border border-zinc-800/70 bg-zinc-950/55 px-6 py-7 text-center shadow-inner shadow-black/20 sm:min-h-[7rem] sm:px-8 sm:py-8">
          <p
            id="quote"
            className={`text-pretty text-base leading-relaxed sm:text-lg ${
              quote ? "text-zinc-200" : "text-zinc-500 italic"
            }`}
          >
            {quote ?? "Press Generate Quote to see your first message."}
          </p>
        </blockquote>

        <div className="flex w-full max-w-md flex-col gap-4">
          <button
            type="button"
            onClick={() => {
              generateQuote();
            }}
            className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-950/45 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:from-violet-500 hover:to-indigo-500 hover:shadow-xl hover:shadow-violet-900/55 hover:brightness-105 active:translate-y-0 active:scale-[0.98] active:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            Generate Quote
          </button>
          <button
            type="button"
            disabled={!quote}
            onClick={() => {
              void copyQuote();
            }}
            className="w-full rounded-2xl border border-zinc-600/80 bg-zinc-800/40 px-5 py-3.5 text-sm font-semibold text-zinc-100 shadow-sm shadow-black/20 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-zinc-500 hover:bg-zinc-700/50 hover:shadow-md hover:shadow-black/30 active:translate-y-0 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 disabled:pointer-events-none disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            Copy Quote
          </button>
        </div>
      </article>
    </div>
  );
}
