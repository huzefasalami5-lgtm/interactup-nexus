"use client";

import React, { useEffect, useState } from "react";
import {
  Lightbulb,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Users,
  Flame,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Rocket,
} from "lucide-react";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";

interface NutrientTopic {
  id: string;
  domain: "Operations" | "Casing Frameworks" | "Startup Models" | "Valuation";
  title: string;
  brief: string;
  checkpoints: string[];
}

const NUTRIENT_TOPICS: NutrientTopic[] = [
  {
    id: "ops",
    domain: "Operations",
    title: "Dark-Store Unit Economics & 10-Min Fulfillment Bottlenecks",
    brief: "Break down order density, SKU assortment vs. picking time, and rider utilization in quick commerce.",
    checkpoints: [
      "0–2m: Define the core operational constraint (pick-pack-dispatch).",
      "2–6m: Walk through unit economics per basket & break-even order density.",
      "6–9m: Compare two real Indian quick-commerce trade-offs.",
      "9–10m: Summarize one actionable metric every ops lead tracks.",
    ],
  },
  {
    id: "casing",
    domain: "Casing Frameworks",
    title: "MECE Market-Entry & Profitability Diagnostics Under Ambiguity",
    brief: "Teach how to isolate revenue vs. cost drivers without turning a case into a memorized checklist.",
    checkpoints: [
      "0–2m: Clarify objective, geography, and timeline before branching.",
      "2–6m: Build a custom 3-branch issue tree tailored to the industry.",
      "6–9m: Stress-test hypotheses with back-of-the-envelope math.",
      "9–10m: Deliver a boardroom-ready recommendation first.",
    ],
  },
  {
    id: "startup",
    domain: "Startup Models",
    title: "Zero-CAC Campus Distribution & Flywheel Retention Loops",
    brief: "Explain how student-led communities and marketplaces bootstrap liquidity without paid ad burn.",
    checkpoints: [
      "0–2m: Contrast paid acquisition vs. community-led distribution.",
      "2–6m: Map the single-player utility vs. multi-player network effect.",
      "6–9m: Analyze a campus ambassador or cohort-based growth loop.",
      "9–10m: Name the #1 retention risk and how to measure Week-4 stickiness.",
    ],
  },
  {
    id: "valuation",
    domain: "Valuation",
    title: "Early-Stage Startup Valuation: DCF vs. Revenue Multiples & Scorecard",
    brief: "Demystify how angels and seed funds price pre-profit startups with limited historical cashflows.",
    checkpoints: [
      "0–2m: Why standard DCF breaks at pre-seed/seed stages.",
      "2–6m: Compare Revenue Multiples, Berkus, and Venture Capital method.",
      "6–9m: Show how TAM, gross margin, and dilution drive term-sheet math.",
      "9–10m: Close with one founder pitfall when negotiating valuation caps.",
    ],
  },
];

const CIRCLE_MATCHES = [
  {
    goal: "Teach & Master Complex Frameworks",
    level: "Intermediate / Curious",
    matchTitle: "Mind Nutrients Batch (6–7 Builders)",
    cadence: "Weekly · 10-Min Teach-Back Sprints",
    perk: "Invite-only zero-jealousy intellectual peer group",
  },
  {
    goal: "Conquer Stage Fright & Fluency",
    level: "Beginner / Growing",
    matchTitle: "Speak Booth & Fluency Cohort",
    cadence: "Weekly · Small-Group Live Labs",
    perk: "Guided vocal delivery & 60s Spotlight Arena drills",
  },
  {
    goal: "Crack Consulting, Case & SIGNAL",
    level: "Competitive",
    matchTitle: "SIGNAL & Casing Clash Circle",
    cadence: "Bi-Weekly · Live Case Rooms",
    perk: "400+ casing outlines & zero-prep scenario sprints",
  },
  {
    goal: "Launch a Venture or Campus Idea",
    level: "Builder / Founder",
    matchTitle: "Startup Launch & Founder Circle",
    cadence: "Rolling · Pitch & GTM Reviews",
    perk: "60s Founder Pitch feedback + Core Committee network",
  },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STREAK_KEY = "interactup_streak_days_v1";

export function MindNutrientsHub() {
  const [selectedTopicId, setSelectedTopicId] = useState(NUTRIENT_TOPICS[0].id);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [running, setRunning] = useState(false);
  const [selectedGoalIdx, setSelectedGoalIdx] = useState(0);
  const [completedDays, setCompletedDays] = useState<string[]>(["Mon", "Tue", "Wed"]);
  const { openDrawer } = useApplicationDrawer();

  const topic = NUTRIENT_TOPICS.find((t) => t.id === selectedTopicId) ?? NUTRIENT_TOPICS[0];
  const matchedCircle = CIRCLE_MATCHES[selectedGoalIdx] ?? CIRCLE_MATCHES[0];

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STREAK_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) setCompletedDays(parsed);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [running, secondsLeft]);

  const toggleDay = (day: string) => {
    const next = completedDays.includes(day)
      ? completedDays.filter((d) => d !== day)
      : [...completedDays, day];
    setCompletedDays(next);
    try {
      localStorage.setItem(STREAK_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const elapsedPct = ((600 - secondsLeft) / 600) * 100;

  return (
    <div className="space-y-12">
      {/* 1. Interactive 10-Minute Teach-Back Studio */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-gradient-to-br dark:from-[#0D1529] dark:via-[#090F1E] dark:to-[#060913] dark:shadow-2xl sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 dark:border-white/10 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
              <Lightbulb className="h-3.5 w-3.5" />
              10-Minute Peer Teaching Studio
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
              Practice Your Mind Nutrients Teach-Back
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Groups of 6–7 builders study complex modern frameworks independently, then teach them
              clearly in 10 minutes flat.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {NUTRIENT_TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedTopicId(t.id);
                  setRunning(false);
                  setSecondsLeft(600);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  t.id === selectedTopicId
                    ? "bg-amber-400 text-slate-950 shadow-sm"
                    : "border border-slate-200 bg-[#FAF9F5] text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                }`}
              >
                {t.domain}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-5 dark:border-white/10 dark:bg-white/[0.04]">
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                {topic.domain} · Sample Weekly Brief
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{topic.brief}</p>
            </div>

            {/* 10-Min Timer */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white dark:border-white/10 dark:bg-[#060913]/85">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-20 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-500/10 font-mono-code text-xl font-extrabold text-amber-300">
                  {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Timer className="h-3.5 w-3.5 text-blue-400" />
                    Strict 10-Minute Teaching Clock
                  </div>
                  <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-full bg-white/10 sm:w-64">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-amber-400 transition-all duration-500"
                      style={{ width: `${elapsedPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
                >
                  {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {running ? "Pause" : "Start 10:00"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(600);
                  }}
                  className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-slate-300 hover:bg-white/10"
                  aria-label="Reset 10-minute timer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {topic.checkpoints.map((cp) => (
                <div
                  key={cp}
                  className="rounded-xl border border-slate-200 bg-[#FAF9F5] px-3.5 py-2.5 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-300"
                >
                  {cp}
                </div>
              ))}
            </div>
          </div>

          {/* Invite-Only Allocation Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-300 bg-amber-50/70 p-6 dark:border-amber-400/25 dark:bg-gradient-to-b dark:from-amber-500/10 dark:to-white/[0.02] lg:col-span-5">
            <div>
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Invite-Only Circle Allocation
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                Apply for a 6–7 Builder Batch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                To preserve sharp discussion and zero-jealousy peer sharing, Mind Nutrients batches
                are strictly invite-only. Showcase your clarity in the weekend active session to
                unlock your invitation badge.
              </p>

              <ul className="mt-5 space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  Refines rapid thought structuring under strict 10-minute timers
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  Accelerates upskilling by teaching complex models to sharp peers
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  Builds lasting, zero-jealousy professional networks across India
                </li>
              </ul>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href="https://forms.gle/HPDf9FKAobU9k91t7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-300"
              >
                Apply for Invite Allocation (Official Form)
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  openDrawer({
                    type: "cohort",
                    title: "Mind Nutrients Invite Allocation",
                    subtitle: `Topic Track: ${topic.domain} · 6–7 Builder Weekly Batch`,
                  })
                }
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-900 transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Submit via Centralized Nexus Desk
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Circle Matchmaker + Streak Arena */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Circle Matches */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222] sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            <Compass className="h-4 w-4" />
            Circle Matchmaker
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
            Find Your Best-Fit Peer Circle
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Select your primary growth objective to match with an active InteractUp batch.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {CIRCLE_MATCHES.map((m, idx) => (
              <button
                key={m.goal}
                type="button"
                onClick={() => setSelectedGoalIdx(idx)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  idx === selectedGoalIdx
                    ? "border-blue-600 bg-blue-50 text-slate-950 dark:border-blue-400 dark:bg-blue-600/15 dark:text-white"
                    : "border-slate-200 bg-[#FAF9F5] text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.06]"
                }`}
              >
                <div className="text-xs font-bold">{m.goal}</div>
                <div className="mt-1 font-mono-code text-[10px] text-slate-500 dark:text-slate-400">
                  {m.level}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-400/25 dark:bg-emerald-500/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-950 dark:text-white">
                <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Recommended: {matchedCircle.matchTitle}
              </span>
              <span className="font-mono-code text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                {matchedCircle.cadence}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
              {matchedCircle.perk}
            </p>
          </div>
        </div>

        {/* Streak Arena */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222] sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <Flame className="h-4 w-4" />
                Streak Arena
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono-code text-xs font-bold text-amber-800 dark:bg-amber-400/20 dark:text-amber-300">
                {completedDays.length}/7 Days Active
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
              Build Your Weekly Prep Streak
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Log daily 10-minute speaking, casing, or Mind Nutrients prep sprints to qualify for
              the weekend showcase &amp; invite badge.
            </p>

            <div className="mt-6 grid grid-cols-7 gap-2">
              {DAYS.map((day) => {
                const done = completedDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`flex flex-col items-center justify-center rounded-2xl border py-3 transition ${
                      done
                        ? "border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-400/60 dark:bg-amber-400/20 dark:text-amber-300"
                        : "border-slate-200 bg-[#FAF9F5] text-slate-500 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:bg-white/[0.08]"
                    }`}
                  >
                    <Flame
                      className={`h-4 w-4 ${
                        done ? "text-amber-500 dark:text-amber-400" : "text-slate-400 dark:text-slate-600"
                      }`}
                    />
                    <span className="mt-1 font-mono-code text-[10px] font-bold">{day}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
            <div className="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              {completedDays.length >= 5
                ? "Showcase Eligible! Ready for Weekend Allocation."
                : "Complete 5+ active days this week to unlock Weekend Showcase priority."}
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <Rocket className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Saved automatically in your browser
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
