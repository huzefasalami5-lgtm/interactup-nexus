"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, ArrowRight, X, Sparkles } from "lucide-react";

const TOUR_STOPS = [
  {
    step: 1,
    title: "Interactive 3D Earth & India Globe",
    route: "/",
    hash: "#top",
    detail:
      "Drag the 3D globe, toggle India vs. Global Summit view, and click glowing city pins mapped to real lat/lng coordinates.",
  },
  {
    step: 2,
    title: "4-Audience Experience Lens",
    route: "/",
    hash: "#audience-lens",
    detail:
      "Switch between Students, Colleges, Companies & Partners, and Communities to see tailored value, metrics, and interactive previews.",
  },
  {
    step: 3,
    title: "2–7 Day Immersion Builder + PDF Dossier",
    route: "/programs",
    hash: "#immersion-builder",
    detail:
      "Configure a custom New Delhi delegation itinerary and export a boardroom-ready Printable Institutional Dossier.",
  },
  {
    step: 4,
    title: "Spotlight, SIGNAL & Founder Pitch Arena",
    route: "/community",
    hash: "#arena",
    detail:
      "Test the 60s timer, live browser mic vocal meter, pitch filler-word scanner, and download a PNG Readiness Card.",
  },
  {
    step: 5,
    title: "Mind Nutrients 10-Min Hub & Streak Arena",
    route: "/nutrients",
    hash: "",
    detail:
      "Explore InteractUp's 6–7 builder 10-minute teaching format, Circle Matchmaker, and 7-day Streak tracker.",
  },
];

export function JudgeTour() {
  const [open, setOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const router = useRouter();
  const pathname = usePathname();

  const current = TOUR_STOPS[stepIdx];

  const goToStop = (idx: number) => {
    setStepIdx(idx);
    const stop = TOUR_STOPS[idx];
    const targetUrl = `${stop.route}${stop.hash}`;
    if (pathname === stop.route && stop.hash) {
      const el = document.querySelector(stop.hash);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(targetUrl);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          goToStop(0);
        }}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-400/50 bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-900 shadow-sm transition hover:bg-amber-100 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300 dark:hover:bg-amber-500/25"
        title="Guided 60-Second Showcase Tour"
      >
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
        <span className="hidden xl:inline">60s Tour</span>
        <span className="xl:hidden">Tour</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="fixed bottom-16 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/15 dark:bg-[#0B1222] sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                  Showcase Stop {current.step} of {TOUR_STOPS.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close tour"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white">
              {current.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {current.detail}
            </p>

            {/* Step Dots */}
            <div className="mt-4 flex items-center gap-1.5">
              {TOUR_STOPS.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => goToStop(idx)}
                  className={`h-1.5 flex-1 rounded-full transition ${
                    idx === stepIdx
                      ? "bg-blue-600 dark:bg-amber-400"
                      : "bg-slate-200 dark:bg-white/15"
                  }`}
                  aria-label={`Go to step ${s.step}`}
                />
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => goToStop(Math.max(0, stepIdx - 1))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-white/15 dark:text-slate-300"
              >
                Previous
              </button>
              {stepIdx < TOUR_STOPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToStop(stepIdx + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-500"
                >
                  Next Innovation
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950"
                >
                  Finish Tour
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
