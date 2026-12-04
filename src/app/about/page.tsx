"use client";

import React from "react";
import Link from "next/link";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import {
  Compass,
  HeartHandshake,
  Target,
  Globe2,
  ArrowRight,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const PILLARS = [
  {
    icon: <Compass className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
    title: "Bridge Theory & Real-World Execution",
    desc: "Classrooms teach concepts; InteractUp throws students into live market simulations, spontaneous speaking stages, and unscripted SIGNAL crisis scenarios.",
  },
  {
    icon: <HeartHandshake className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
    title: "Networking Without Ego",
    desc: "We reject transactional card-swapping. Our peer circles, Mind Nutrients batches, and Network to Net Worth challenges cultivate genuine collaboration.",
  },
  {
    icon: <Target className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
    title: "Observable Confidence & Ownership",
    desc: "Over 300 students have conquered stage anxiety through small-group mentor-guided fluency cohorts and 120+ live speaking showcases.",
  },
  {
    icon: <Globe2 className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />,
    title: "Pan-India Roots, Global Outlook",
    desc: "Anchored in New Delhi across 45+ colleges and extending outward through the International Youth Summit (Dec Edition).",
  },
];

const NGO_MILESTONES = [
  { metric: "5,000+", label: "Youth & Young Professionals" },
  { metric: "45+", label: "Partner Campuses Pan-India" },
  { metric: "120+", label: "Live Debate & Speaking Showcases" },
  { metric: "400+", label: "Business Casing Outlines Solved" },
];

export default function AboutPage() {
  const { openDrawer } = useApplicationDrawer();

  return (
    <div className="bg-[#FAF9F5] pb-24 pt-24 transition-colors dark:bg-[#060913] sm:pt-28">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Registered National-Level NGO · India
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-slate-950 dark:text-white sm:text-5xl">
          Building Bridges Between Youth Talent, Institutions &amp; Real Opportunity.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          InteractUp is a registered national-level NGO dedicated to empowering young people
          through opportunities, leadership, innovation, and collaboration. With a growing network
          of 5,000+ students and young professionals across 45+ colleges in India, we turn raw
          ambition into articulate, decisive leadership.
        </p>

        {/* NGO Impact Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222] sm:grid-cols-4">
          {NGO_MILESTONES.map((m) => (
            <div key={m.label}>
              <div className="font-display text-2xl font-extrabold text-blue-700 dark:text-amber-300 sm:text-3xl">
                {m.metric}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{m.label}</div>
            </div>
          ))}
        </div>

        {/* InteractUp In Action Visual Triptych */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { src: "/images/delhi-immersion.jpg", caption: "New Delhi University Immersion" },
            { src: "/images/spotlight-arena.jpg", caption: "Spotlight Stage Showcases" },
            { src: "/images/youth-summit.jpg", caption: "International Youth Summit" },
          ].map((photo) => (
            <div
              key={photo.caption}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/12 dark:bg-[#0B1222]"
            >
              <img src={photo.src} alt={photo.caption} className="aspect-video w-full object-cover" />
              <div className="px-3.5 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                {photo.caption}
              </div>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222] sm:p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-[#FAF9F5] dark:border-white/10 dark:bg-white/5">
                {p.icon}
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-slate-950 dark:text-white">
                {p.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Contact & Action Hub */}
        <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white shadow-xl dark:border-white/15 dark:bg-gradient-to-br dark:from-[#0F172A] dark:to-[#080D1B] sm:p-10">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Connect With the InteractUp Core Desk
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Have an institutional proposal, corporate challenge idea, or want to join our next
            speaking cohort? Reach us directly or jump into the live community channel.
          </p>

          <div className="mt-6 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  type: "cohort",
                  title: "Contact InteractUp Core Team",
                  subtitle: "Students, Institutions, Brands & Press",
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              Open Coordinator Desk
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-5 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              Official WhatsApp Group
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/programs#immersion-builder"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Explore Immersion Builder
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
