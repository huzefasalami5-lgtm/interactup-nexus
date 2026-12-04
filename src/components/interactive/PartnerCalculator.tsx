"use client";

import React, { useState } from "react";
import { Briefcase, Users, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";

const TIERS = [
  {
    id: "case-partner",
    name: "SIGNAL / Casing Track Sponsor",
    investment: "Track Co-Brand",
    reachMultiplier: 1,
    perks: [
      "Custom business/product problem statement co-created with your team",
      "Direct jury evaluation & shortlisted top-20 candidate dossiers",
      "Fast-track Pre-Placement Interviews (PPI) with top finalists",
    ],
  },
  {
    id: "summit-partner",
    name: "International Youth Summit Partner",
    investment: "Summit Alliance",
    reachMultiplier: 2,
    perks: [
      "Keynote / fireside presence at International Youth Summit (Dec Edition)",
      "Co-branded Winners' Arena showcase across 45+ partner colleges",
      "Dedicated talent & brand activation booth across digital & Delhi hubs",
    ],
  },
  {
    id: "national-patron",
    name: "National Campus & CSR Patron",
    investment: "Annual Ecosystem",
    reachMultiplier: 3.5,
    perks: [
      "Year-round presence across Immersion, Fluency Cohorts & Nexus Hackathons",
      "Co-branded CSR & youth empowerment impact report (registered NGO)",
      "Priority access to Founder's Office & high-agency student fellows",
    ],
  },
];

export function PartnerCalculator() {
  const [selectedTierId, setSelectedTierId] = useState("summit-partner");
  const [targetCampuses, setTargetCampuses] = useState(20);
  const { openDrawer } = useApplicationDrawer();

  const tier = TIERS.find((t) => t.id === selectedTierId) ?? TIERS[1];
  const estimatedImpressions = Math.round(targetCampuses * 420 * tier.reachMultiplier);
  const estimatedSubmissions = Math.round(targetCampuses * 18 * tier.reachMultiplier);
  const ppiShortlist = Math.round(12 * tier.reachMultiplier);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-950 shadow-sm transition-colors dark:border-white/15 dark:bg-gradient-to-br dark:from-[#0E162B] dark:to-[#070B16] dark:text-white dark:shadow-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-white/10">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Briefcase className="h-3.5 w-3.5" />
            Interactive Partner ROI Estimator
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold">
            Model Your Campus &amp; Talent Reach
          </h3>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono-code text-xs font-semibold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          {tier.investment}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1 · Select Partnership Format
            </label>
            <div className="mt-3 grid grid-cols-1 gap-2.5">
              {TIERS.map((t) => {
                const active = t.id === selectedTierId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTierId(t.id)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition ${
                      active
                        ? "border-emerald-500 bg-emerald-50 text-slate-950 dark:border-emerald-400/60 dark:bg-emerald-500/15 dark:text-white"
                        : "border-slate-200 bg-[#FAF9F5] text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="text-sm font-bold">{t.name}</span>
                    <span className="font-mono-code text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {t.investment}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2 · Target College Footprint
              </label>
              <span className="font-mono-code text-sm font-bold text-amber-700 dark:text-amber-300">
                {targetCampuses} Campuses
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={45}
              step={5}
              value={targetCampuses}
              onChange={(e) => setTargetCampuses(Number(e.target.value))}
              className="mt-3 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-2 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Included Deliverables
            </div>
            {tier.perks.map((perk) => (
              <div key={perk} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{perk}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0A1020] p-6 text-white dark:border-white/10 dark:bg-black/35 lg:col-span-5">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-slate-400">
              Projected Impact Envelope
            </span>
            <div className="mt-5 space-y-5">
              <div>
                <div className="font-display text-3xl font-extrabold text-white">
                  {estimatedImpressions.toLocaleString("en-IN")}+
                </div>
                <div className="text-xs text-slate-400">
                  Student &amp; campus touchpoints across digital + live arenas
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-amber-300">
                  {estimatedSubmissions}+
                </div>
                <div className="text-xs text-slate-400">
                  Evaluated case decks, pitches, or prototype submissions
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 font-display text-3xl font-extrabold text-emerald-400">
                  <Users className="h-6 w-6" />
                  Top {ppiShortlist}
                </div>
                <div className="text-xs text-slate-400">
                  Vetted high-agency finalists for direct PPI &amp; internship interviews
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              openDrawer({
                type: "partner",
                title: `Corporate Partner Brief · ${tier.name}`,
                subtitle: `${targetCampuses} Target Campuses`,
                summaryNote: `Partnership Format: ${tier.name}\nTarget Campuses: ${targetCampuses}\nEstimated Talent Touchpoints: ${estimatedImpressions}+`,
              })
            }
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
          >
            <Sparkles className="h-4 w-4" />
            Request Partner Deck
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
