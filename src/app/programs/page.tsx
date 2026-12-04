"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROGRAMS } from "@/data/programs";
import { ImmersionBuilder } from "@/components/interactive/ImmersionBuilder";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import { CheckCircle2, ArrowRight, Sparkles, Lightbulb } from "lucide-react";

const CATEGORIES = [
  "All",
  "Immersion",
  "Speaking & Fluency",
  "Casing & Strategy",
  "Community & Wellness",
] as const;

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const { openDrawer } = useApplicationDrawer();

  const filtered =
    selectedCategory === "All"
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#FAF9F5] pt-24 transition-colors dark:bg-[#060913] sm:pt-28">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Programs &amp; Experiential Cohorts
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-950 dark:text-white sm:text-5xl">
              Practical Training Built for Real Stages &amp; Boardrooms
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Every InteractUp track focuses on observable confidence, structured problem-solving,
              and meaningful peer accountability—never passive lectures.
            </p>
          </div>
          <Link
            href="/nutrients"
            className="inline-flex items-center gap-2 self-start rounded-2xl border border-amber-400/50 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
          >
            <Lightbulb className="h-4 w-4 text-amber-500" />
            Explore Mind Nutrients (10-Min Hub)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Immersion Visual Feature Banner */}
        <div className="mt-8 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/12 dark:bg-[#0B1222] lg:grid-cols-12 lg:p-6">
          <div className="overflow-hidden rounded-2xl lg:col-span-6">
            <img
              src="/images/delhi-immersion.jpg"
              alt="InteractUp New Delhi University Immersion collaboration"
              className="aspect-video w-full object-cover"
            />
          </div>
          <div className="space-y-2 px-2 lg:col-span-6">
            <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Experiential Learning · New Delhi
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              Custom 2–7 Day Campus Delegations
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Combine boardroom market sprints, NCR corporate visits, and Spotlight Arena speaking
              evaluations—with a 1-click Printable Institutional PDF Dossier below.
            </p>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((prog) => (
            <div
              key={prog.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                    {prog.category}
                  </span>
                  <span className="font-mono-code text-xs font-semibold text-amber-700 dark:text-amber-300">
                    {prog.duration}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {prog.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  For: {prog.audience} · {prog.format}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {prog.description}
                </p>

                {prog.mentorNote && (
                  <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200">
                    {prog.mentorNote}
                  </div>
                )}

                <ul className="mt-5 space-y-2.5">
                  {prog.outcomes.map((o) => (
                    <li
                      key={o}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                <span className="font-mono-code text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {prog.highlight}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      type: prog.id === "university-immersion" ? "immersion" : "cohort",
                      title: `Apply · ${prog.title}`,
                      subtitle: `${prog.duration} · ${prog.format}`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-50"
                >
                  Apply Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 2-7 Day Immersion Builder */}
      <ImmersionBuilder />
    </div>
  );
}
