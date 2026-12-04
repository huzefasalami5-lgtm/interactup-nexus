"use client";

import React from "react";
import { PartnerCalculator } from "@/components/interactive/PartnerCalculator";
import { ImmersionBuilder } from "@/components/interactive/ImmersionBuilder";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import {
  Building2,
  Briefcase,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

const INSTITUTION_BENEFITS = [
  {
    title: "IQAC & NEP-Aligned Experiential Outcomes",
    desc: "Structured 2-to-7 day New Delhi immersions engineered around communication, leadership, behavioral observation, and real-world industry exposure.",
  },
  {
    title: "Placement Cell Acceleration",
    desc: "Mock interview clinics, CV teardowns, business casing labs, and Spotlight Arena scorecards that visibly sharpen final-year readiness.",
  },
  {
    title: "Zero-Friction Delegation Logistics",
    desc: "Dedicated InteractUp coordinator desk handles modular schedules, industry visit coordination, and International Youth Summit passes.",
  },
];

const BRAND_PILLARS = [
  {
    title: "Observe Behavior, Not Just Resumes",
    desc: "Watch students dissect ambiguous problems live in SIGNAL and casing finals before inviting top performers for Pre-Placement Interviews.",
  },
  {
    title: "Authentic Campus Credibility",
    desc: "Co-create workshops, innovation sprints, or hackathon tracks across 45+ premier institutions without cold outreach.",
  },
  {
    title: "Registered National NGO Alignment",
    desc: "Partner with a transparent youth empowerment movement driving soft skills, stage confidence, and leadership across India.",
  },
];

export default function PartnersPage() {
  const { openDrawer } = useApplicationDrawer();

  return (
    <div className="bg-[#FAF9F5] pt-24 transition-colors dark:bg-[#060913] sm:pt-28">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Colleges, Educational Institutions &amp; Brand Partners
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-950 dark:text-white sm:text-5xl">
          Where Institutions &amp; Enterprises Meet High-Agency Youth
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Whether you lead a university placement cell looking for transformative New Delhi
          immersions or a brand seeking vetted pan-India talent, InteractUp builds measurable bridges.
        </p>

        {/* Dual Pillars: Colleges vs Companies */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* For Colleges */}
          <div className="rounded-3xl border border-amber-300/70 bg-white p-6 shadow-sm dark:border-amber-400/25 dark:bg-gradient-to-br dark:from-[#12192E] dark:to-[#080D1B] sm:p-8">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-500/15 dark:text-amber-300">
                <GraduationCap className="h-4 w-4" />
                For Deans, IQAC &amp; Placement Cells
              </div>
              <Building2 className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
              Institutional &amp; Campus Alliances
            </h2>
            <div className="mt-6 space-y-4">
              {INSTITUTION_BENEFITS.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-950 dark:text-white">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    {b.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  type: "immersion",
                  title: "College / Institutional Partnership Brief",
                  subtitle: "University Immersion & Campus Chapter MOU",
                })
              }
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
            >
              Request Institutional Deck
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* For Companies */}
          <div className="rounded-3xl border border-emerald-300/70 bg-white p-6 shadow-sm dark:border-emerald-400/25 dark:bg-gradient-to-br dark:from-[#0F1E24] dark:to-[#080D1B] sm:p-8">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                <Briefcase className="h-4 w-4" />
                For Companies, Brands &amp; Sponsors
              </div>
              <Briefcase className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
              Talent Pipeline &amp; Case Sponsorships
            </h2>
            <div className="mt-6 space-y-4">
              {BRAND_PILLARS.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-950 dark:text-white">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {b.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  type: "partner",
                  title: "Corporate Sponsorship & Hiring Brief",
                  subtitle: "Co-branded case tracks, PPI pipelines & Summit branding",
                })
              }
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400"
            >
              Submit Brand Inquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Corporate ROI Calculator */}
      <section id="inquiry" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <PartnerCalculator />
      </section>

      {/* College Immersion Builder */}
      <ImmersionBuilder />
    </div>
  );
}
