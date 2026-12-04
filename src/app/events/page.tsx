"use client";

import React, { useState } from "react";
import { EVENTS } from "@/data/events";
import { CountdownTimer } from "@/components/interactive/CountdownTimer";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import { Trophy, Calendar, Users, ArrowRight, CheckCircle2, Sparkles, Layers } from "lucide-react";

const EVENT_FILTERS = ["All", "Hackathon", "Summit", "Competition", "Networking"] as const;

const HACKATHON_ROUNDS = [
  {
    round: "ROUND 1 · LIVE",
    dates: "28 Nov – 12 Dec 2026",
    title: "Website Reimagination Challenge",
    detail:
      "Redesign, code, and deploy a functional reimagination of InteractUp with 3D interactions, multi-audience UX, and documentation.",
  },
  {
    round: "ROUND 2 · NEXT",
    dates: "05 Dec – 12 Dec 2026",
    title: "Progressive Build Challenge",
    detail:
      "Shortlisted teams advance to a subsequent project-based digital innovation sprint disclosed after Round 1.",
  },
  {
    round: "ROUND 3 · FINALE",
    dates: "Championship & PPI",
    title: "Top 5 Winners + ₹50K Deployment Bonus",
    detail:
      "Top 5 teams earn ₹10,000 each + internships, with an additional ₹50,000 bonus for deployable real-world impact.",
  },
];

export default function EventsPage() {
  const [filter, setFilter] = useState<(typeof EVENT_FILTERS)[number]>("All");
  const { openDrawer } = useApplicationDrawer();

  const visibleEvents =
    filter === "All" ? EVENTS : EVENTS.filter((e) => e.category === filter);

  return (
    <div className="bg-[#FAF9F5] pb-24 pt-24 transition-colors dark:bg-[#060913] sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
              <Trophy className="h-3.5 w-3.5" />
              Summits, Competitions &amp; Hackathons
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-950 dark:text-white sm:text-5xl">
              High-Stakes Arenas Across India
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
              From national-level digital hackathons and SIGNAL critical-thinking sprints to the
              International Youth Summit (Dec Edition).
            </p>
          </div>
          <CountdownTimer
            targetIso="2026-12-12T05:37:00+05:30"
            label="Nexus Round 1 Deadline"
          />
        </div>

        {/* Dual Editorial Gallery Banner */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/12">
            <img
              src="/images/youth-summit.jpg"
              alt="International Youth Summit Delegate Roundtable"
              className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white">
              <div className="font-mono-code text-[10px] uppercase tracking-wider text-amber-300">
                December Edition · Cross-University
              </div>
              <div className="font-display text-lg font-bold">
                International Youth Summit &amp; Winners&apos; Arena
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/12">
            <img
              src="/images/spotlight-arena.jpg"
              alt="Spotlight Arena Stage Speaking Showcase"
              className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white">
              <div className="font-mono-code text-[10px] uppercase tracking-wider text-blue-300">
                120+ Live Showcases
              </div>
              <div className="font-display text-lg font-bold">
                Spotlight Stage &amp; SIGNAL Critical Thinking Finals
              </div>
            </div>
          </div>
        </div>

        {/* Visual 3-Round Hackathon Roadmap */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                InteractUp Nexus National Hackathon · 3-Round Architecture
              </span>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono-code text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
              ₹50K Pool + ₹50K Deployable Bonus
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HACKATHON_ROUNDS.map((r, i) => (
              <div
                key={r.round}
                className={`rounded-2xl border p-5 ${
                  i === 0
                    ? "border-blue-600 bg-blue-50/70 dark:border-blue-400/50 dark:bg-blue-500/10"
                    : "border-slate-200 bg-[#FAF9F5] dark:border-white/10 dark:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] font-bold text-blue-700 dark:text-blue-300">
                    {r.round}
                  </span>
                  <span className="font-mono-code text-[10px] text-slate-500 dark:text-slate-400">
                    {r.dates}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-slate-950 dark:text-white">
                  {r.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {r.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {EVENT_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                filter === f
                  ? "bg-amber-400 text-slate-950 shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Event Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleEvents.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-gradient-to-br dark:from-[#0D1426] dark:to-[#080C17] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono-code text-[11px] font-bold uppercase ${
                      ev.status === "LIVE NOW"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300"
                    }`}
                  >
                    {ev.status}
                  </span>
                  <span className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                    {ev.category}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {ev.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-amber-700 dark:text-amber-300">
                  {ev.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    {ev.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    {ev.audience}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {ev.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {ev.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {ev.prizeOrPerk}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      type: "event",
                      title: ev.title,
                      subtitle: ev.dateLabel,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
                >
                  {ev.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
