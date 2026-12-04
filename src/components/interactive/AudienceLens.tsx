"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  GraduationCap,
  Building2,
  Briefcase,
  Rocket,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CalendarDays,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AUDIENCE_LENSES, AudienceId } from "@/data/audiences";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";

const LENS_ICONS: Record<AudienceId, React.ReactNode> = {
  students: <GraduationCap className="h-4 w-4" />,
  colleges: <Building2 className="h-4 w-4" />,
  partners: <Briefcase className="h-4 w-4" />,
  communities: <Rocket className="h-4 w-4" />,
};

const COLLEGE_PREVIEW_DAYS = [
  { day: "Day 1", title: "Spotlight Arena & Stage Baseline", tag: "Behavioral Eval" },
  { day: "Day 2", title: "Delhi-NCR Corporate & Startup Floor", tag: "Industry Visit" },
  { day: "Day 3", title: "Live Market Expansion Casing Sprint", tag: "Boardroom Pitch" },
  { day: "Day 4", title: "Mock Interviews, CV Clinic & Summit Award", tag: "Placement Ready" },
];

function AudienceInteractiveMockup({ id }: { id: AudienceId }) {
  const [previewDayIdx, setPreviewDayIdx] = useState(0);

  if (id === "students") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md dark:border-white/10 dark:bg-[#0B1222]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
          <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
            Student Growth Trajectory
          </span>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            4-Week Uplift
          </span>
        </div>
        <div className="mt-4 space-y-3.5">
          {[
            { label: "Stage Confidence & Vocal Calm", pct: 92, color: "bg-blue-600" },
            { label: "Structured Casing & MECE Framing", pct: 88, color: "bg-amber-500" },
            { label: "Executive Network & PPI Readiness", pct: 95, color: "bg-emerald-500" },
          ].map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>{bar.label}</span>
                <span className="font-mono-code">{bar.pct}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "colleges") {
    const activeDay = COLLEGE_PREVIEW_DAYS[previewDayIdx];
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md dark:border-white/10 dark:bg-[#0B1222]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <CalendarDays className="h-3.5 w-3.5" />
            New Delhi Circuit Preview
          </span>
          <span className="font-mono-code text-[10px] text-slate-500">Tap Day</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {COLLEGE_PREVIEW_DAYS.map((d, idx) => (
            <button
              key={d.day}
              type="button"
              onClick={() => setPreviewDayIdx(idx)}
              className={`rounded-xl py-2 text-xs font-bold transition ${
                idx === previewDayIdx
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300"
              }`}
            >
              {d.day}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="font-mono-code text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300">
            {activeDay.tag}
          </span>
          <div className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
            {activeDay.title}
          </div>
        </div>
      </div>
    );
  }

  if (id === "partners") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md dark:border-white/10 dark:bg-[#0B1222]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            <TrendingUp className="h-3.5 w-3.5" />
            Live Talent Signal Funnel
          </span>
          <span className="font-mono-code text-[10px] text-slate-500">Pan-India</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#FAF9F5] p-3 dark:bg-white/[0.04]">
            <div className="font-display text-lg font-extrabold text-slate-950 dark:text-white">
              45+
            </div>
            <div className="text-[11px] text-slate-500">Colleges</div>
          </div>
          <div className="rounded-xl bg-[#FAF9F5] p-3 dark:bg-white/[0.04]">
            <div className="font-display text-lg font-extrabold text-blue-600 dark:text-blue-400">
              400+
            </div>
            <div className="text-[11px] text-slate-500">Cases Solved</div>
          </div>
          <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-500/15">
            <div className="font-display text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
              Top 20
            </div>
            <div className="text-[11px] text-emerald-700 dark:text-emerald-300">PPI Shortlist</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md dark:border-white/10 dark:bg-[#0B1222]">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
        <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-300">
          <Sparkles className="h-3.5 w-3.5" />
          Active Builder Circles
        </span>
        <span className="font-mono-code text-[10px] text-emerald-600 dark:text-emerald-400">
          Live Weekly
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {[
          "Mind Nutrients · 6–7 Builders · 10-Min Teach-Backs",
          "International Youth Summit (Dec Winners' Arena)",
          "Network to Net Worth & Startup Launchpad",
        ].map((line) => (
          <div
            key={line}
            className="flex items-center gap-2 rounded-xl bg-[#FAF9F5] px-3 py-2 text-xs font-medium text-slate-800 dark:bg-white/[0.04] dark:text-slate-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AudienceLens() {
  const [activeId, setActiveId] = useState<AudienceId>("students");
  const { openDrawer } = useApplicationDrawer();
  const active = AUDIENCE_LENSES.find((l) => l.id === activeId) ?? AUDIENCE_LENSES[0];

  return (
    <section
      id="audience-lens"
      className="relative bg-white py-20 transition-colors dark:bg-[#070B16] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              01 · Adaptive Experience Lens
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
              One Movement. Four Tailored Journeys.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Switch lenses below to explore InteractUp through the eyes of a student, an
              institution dean, a brand partner, or a community founder.
            </p>
          </div>
        </div>

        {/* Lens Selector Tabs */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {AUDIENCE_LENSES.map((lens) => {
            const isSelected = lens.id === activeId;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveId(lens.id)}
                className={`group relative flex items-center gap-2.5 rounded-2xl border px-3.5 py-3.5 text-left transition-all sm:px-4 ${
                  isSelected
                    ? "border-blue-600 bg-blue-50 text-slate-950 shadow-md shadow-blue-900/5 dark:border-blue-400/60 dark:bg-blue-600/15 dark:text-white dark:shadow-blue-950/40"
                    : "border-slate-200 bg-[#FAF9F5] text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:border-white/25 dark:hover:bg-white/[0.06] dark:hover:text-slate-200"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200/70 text-slate-600 dark:bg-white/5 dark:text-slate-400"
                  }`}
                >
                  {LENS_ICONS[lens.id]}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold sm:text-sm">{lens.shortLabel}</div>
                  <div className="truncate font-mono-code text-[10px] uppercase tracking-wider opacity-75">
                    {lens.id === "students"
                      ? "Careers & Stage"
                      : lens.id === "colleges"
                      ? "Immersion & IQAC"
                      : lens.id === "partners"
                      ? "Hiring & ROI"
                      : "Summits & Hubs"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Split Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-[#FAF9F5] p-6 shadow-sm dark:border-white/12 dark:bg-gradient-to-br dark:from-[#0F172A] dark:via-[#0B1120] dark:to-[#080C17] sm:p-10"
          >
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Left Editorial Summary */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-300">
                    {active.badge}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-slate-950 dark:text-white sm:text-3xl">
                    {active.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {active.subheadline}
                  </p>
                </div>

                {/* Metrics Strip */}
                <div className="mt-7 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
                  {active.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-xl font-extrabold text-slate-950 dark:text-white sm:text-2xl">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap gap-3">
                  {active.primaryCta.actionType === "apply" ? (
                    <button
                      type="button"
                      onClick={() =>
                        openDrawer({
                          type: "cohort",
                          title: active.primaryCta.presetProgram ?? active.label,
                          subtitle: active.badge,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                    >
                      {active.primaryCta.label}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <Link
                      href={active.primaryCta.href}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                    >
                      {active.primaryCta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}

                  {active.secondaryCta.href.startsWith("http") ? (
                    <a
                      href={active.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      {active.secondaryCta.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      href={active.secondaryCta.href}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      {active.secondaryCta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Right Interactive Visual Preview + Concise Value List */}
              <div className="space-y-4 lg:col-span-6">
                <AudienceInteractiveMockup id={active.id} />

                <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
                  {active.outcomes.map((item) => (
                    <div key={item.title} className="flex items-start gap-3 p-4">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                            {item.title}
                          </h4>
                          <span className="font-mono-code text-[10px] uppercase text-blue-700 dark:text-blue-300">
                            · {item.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
