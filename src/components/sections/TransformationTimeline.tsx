"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Building2, Briefcase, ArrowRight } from "lucide-react";

type JourneyKey = "student" | "college" | "partner";

const JOURNEYS: Record<
  JourneyKey,
  {
    label: string;
    icon: React.ReactNode;
    headline: string;
    steps: { phase: string; title: string; detail: string }[];
  }
> = {
  student: {
    label: "Student Arc",
    icon: <GraduationCap className="h-4 w-4" />,
    headline: "From Stage Hesitation to High-Signal Leadership",
    steps: [
      {
        phase: "Week 1",
        title: "Break Stage Freeze in Small Fluency Circles",
        detail: "Safe peer speaking drills strip away fear of judgment and filler habits.",
      },
      {
        phase: "Week 3",
        title: "Impromptu Debate & Casing Clashes",
        detail: "Learn MECE structuring and 60-second persuasion under real countdowns.",
      },
      {
        phase: "Month 2",
        title: "SIGNAL Finals & Mind Nutrients Teach-Backs",
        detail: "Compete on national showcases and teach complex frameworks in 10 minutes.",
      },
      {
        phase: "Outcome",
        title: "PPIs, Executive Composure & Lifelong Peers",
        detail: "Walk into interviews and summits with verified proof-of-work.",
      },
    ],
  },
  college: {
    label: "College Arc",
    icon: <Building2 className="h-4 w-4" />,
    headline: "From Classroom Theory to New Delhi Immersion Impact",
    steps: [
      {
        phase: "Day 0",
        title: "Custom 2–7 Day Curriculum Design",
        detail: "Align modules with Dean, IQAC, and Placement Cell priorities.",
      },
      {
        phase: "Days 1–3",
        title: "Delhi Corporate Visits & Market Sprints",
        detail: "Students solve live business briefs and shadow industry operators.",
      },
      {
        phase: "Day 4+",
        title: "Spotlight Arena & Behavioral Scorecards",
        detail: "Every delegate receives structured communication and leadership feedback.",
      },
      {
        phase: "Outcome",
        title: "Campus Chapter & Higher Placement Readiness",
        detail: "Sustain momentum year-round with an official campus hub.",
      },
    ],
  },
  partner: {
    label: "Partner Arc",
    icon: <Briefcase className="h-4 w-4" />,
    headline: "From Brand Brief to Vetted Pan-India Talent Signal",
    steps: [
      {
        phase: "Step 1",
        title: "Co-Author a Real Challenge Brief",
        detail: "Turn your live growth, product, or policy question into a national sprint.",
      },
      {
        phase: "Step 2",
        title: "Activate 45+ Premier Campuses",
        detail: "Reach 5,000+ ambitious students across Management, Tech, and Law.",
      },
      {
        phase: "Step 3",
        title: "Observe Live Finalist Pitches",
        detail: "Evaluate how candidates think and communicate under pressure—not just CVs.",
      },
      {
        phase: "Outcome",
        title: "Direct PPI Shortlists & Authentic Youth Goodwill",
        detail: "Hire top performers faster while backing a registered national NGO.",
      },
    ],
  },
};

export function TransformationTimeline() {
  const [active, setActive] = useState<JourneyKey>("student");
  const current = JOURNEYS[active];

  return (
    <section className="border-t border-slate-200 bg-[#FAF9F5] py-20 transition-colors dark:border-white/10 dark:bg-[#060913] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-cyan-400">
              Interactive Transformation Storyline
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
              How Real Outcomes Unfold Inside InteractUp
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            {(Object.keys(JOURNEYS) as JourneyKey[]).map((key) => {
              const item = JOURNEYS[key];
              const isSelected = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-gradient-to-br dark:from-[#0D1529] dark:to-[#080C17] sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-amber-700 dark:text-amber-300 sm:text-2xl">
              {current.headline}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
              {current.steps.map((s, idx) => (
                <div
                  key={s.phase}
                  className="relative rounded-2xl border border-slate-200 bg-[#FAF9F5] p-5 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                      {s.phase}
                    </span>
                    {idx < 3 && (
                      <ArrowRight className="hidden h-4 w-4 text-slate-400 dark:text-slate-600 md:block" />
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-slate-950 dark:text-white">
                    {s.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
