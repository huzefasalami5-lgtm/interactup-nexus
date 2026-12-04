"use client";

import React from "react";
import { MindNutrientsHub } from "@/components/interactive/MindNutrientsHub";
import { Sparkles, ArrowUpRight, MessageCircle } from "lucide-react";

export default function NutrientsPage() {
  return (
    <div className="bg-[#FAF9F5] pb-24 pt-24 transition-colors dark:bg-[#060913] sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Peer Intellectual Hub · Mind Nutrients
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-950 dark:text-white sm:text-5xl">
              Learn Deeply by Teaching Sharp Peers in 10 Minutes
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Weekly invite-only batches of 6–7 student builders dissecting operations, MECE casing
              frameworks, startup models, and valuation—plus Circle Matchmaker and Streak Arena.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://forms.gle/HPDf9FKAobU9k91t7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-300"
            >
              Apply for Invite Allocation
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-400/35 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              Official WhatsApp Circle
            </a>
          </div>
        </div>

        <div className="mt-12">
          <MindNutrientsHub />
        </div>
      </section>
    </div>
  );
}
