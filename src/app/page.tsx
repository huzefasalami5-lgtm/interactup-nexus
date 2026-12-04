"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Building2,
  Mic,
  Compass,
  Trophy,
  Quote,
  CheckCircle2,
  MessageCircle,
  Lightbulb,
} from "lucide-react";
import { NexusConstellation } from "@/components/three/NexusConstellation";
import { AudienceLens } from "@/components/interactive/AudienceLens";
import { SpotlightArena } from "@/components/interactive/SpotlightArena";
import { CountdownTimer } from "@/components/interactive/CountdownTimer";
import { TransformationTimeline } from "@/components/sections/TransformationTimeline";
import { AnimatedStatsStrip } from "@/components/sections/AnimatedStatsStrip";
import { FloatingDock } from "@/components/layout/FloatingDock";
import { ProgramArtwork } from "@/components/visuals/ProgramArtwork";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import { PROGRAMS } from "@/data/programs";
import { EVENTS } from "@/data/events";
import { TESTIMONIALS } from "@/data/chapters";

const MARQUEE_TAGS = [
  "University Immersion Program · New Delhi",
  "Mind Nutrients · 10-Min Peer Hub",
  "International Youth Summit (Dec Edition)",
  "SIGNAL Critical Thinking Arena",
  "Certified Fluency & Speak Booth",
  "Network to Net Worth",
  "Streak Arena & Circle Matches",
  "Startup Launch & National Core Committee",
  "InteractUp Nexus National Hackathon",
];

export default function HomePage() {
  const { openDrawer } = useApplicationDrawer();
  const flagshipProgram = PROGRAMS[0];
  const secondaryPrograms = PROGRAMS.slice(1);

  return (
    <div id="top" className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="bg-nexus-grid relative overflow-hidden bg-[#FAF9F5] pb-16 pt-24 transition-colors dark:bg-[#060913] sm:pb-24 sm:pt-32">
        <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px] dark:bg-blue-600/20" />
        <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-amber-400/15 blur-[120px] dark:bg-amber-500/15" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Monumental Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 dark:border-blue-400/25 dark:bg-blue-500/10">
                <span className="h-2 w-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-200">
                  Registered National NGO · New Delhi &amp; Pan-India
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-[3.85rem]">
                Where India&apos;s Youth{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-amber-300">
                  Speak, Lead &amp; Build
                </span>{" "}
                Beyond Classrooms.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                InteractUp bridges academic theory and real-world execution through small-group
                fluency cohorts, modular 2–7 day New Delhi University Immersions, Mind Nutrients
                teach-backs, SIGNAL arenas, and international youth summits.
              </p>

              <div className="mt-6">
                <CountdownTimer
                  targetIso="2026-12-12T05:37:00+05:30"
                  label="Nexus Round 1 Live"
                />
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#audience-lens"
                  className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500 sm:px-6"
                >
                  <Compass className="h-4 w-4" />
                  Explore Your Track
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      type: "immersion",
                      title: "Request University Immersion Proposal",
                      subtitle: "Custom 2–7 Day New Delhi Experiential Program",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition hover:border-amber-500 hover:bg-amber-50/50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-amber-400/50 dark:hover:bg-white/10 sm:px-6"
                >
                  <Building2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  Partner as a College
                </button>
                <Link
                  href="/nutrients"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  Mind Nutrients
                </Link>
              </div>
            </motion.div>

            {/* Interactive 3D Earth & India Globe */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <NexusConstellation />
            </motion.div>
          </div>

          <AnimatedStatsStrip />
        </div>
      </section>

      {/* MARQUEE RIBBON */}
      <div className="overflow-hidden border-y border-slate-200 bg-slate-950 py-3 text-white dark:border-white/10 dark:bg-[#0A1020]">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
            <div key={`${tag}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-200">
                {tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 01: 4-AUDIENCE SPLIT VISUAL SHOWCASE */}
      <AudienceLens />

      {/* TRANSFORMATION STORYLINE */}
      <TransformationTimeline />

      {/* SECTION 02: ASYMMETRIC ARCHITECTURAL PROGRAMS LAYOUT (No repetitive 2x2 grid!) */}
      <section
        id="pillars"
        className="border-y border-slate-200 bg-white py-20 text-slate-900 transition-colors dark:border-white/10 dark:bg-[#080C17] dark:text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                02 · Core Flagship Pillars
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
                Built for Real-World Readiness
              </h2>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Open 2–7 Day Immersion Configurator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Asymmetric 5/7 Editorial Split */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Dominant Anchor Feature */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-900 bg-[#080F21] p-7 text-white shadow-xl lg:col-span-5 sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-amber-400/20 px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    01 · Flagship Immersion
                  </span>
                  <span className="font-mono-code text-xs text-slate-400">
                    {flagshipProgram.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-3xl font-extrabold leading-tight">
                  {flagshipProgram.title}
                </h3>
                <div className="mt-4 overflow-hidden rounded-2xl border border-white/15">
                  <img
                    src="/images/delhi-immersion.jpg"
                    alt="Students collaborating during InteractUp University Immersion in New Delhi"
                    className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {flagshipProgram.description}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {flagshipProgram.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <Link
                  href="/programs#immersion-builder"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
                >
                  Configure Your 2–7 Day Circuit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Editorial Stacked List */}
            <div className="flex flex-col justify-between divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-[#FAF9F5] dark:divide-white/10 dark:border-white/10 dark:bg-[#0D1426] lg:col-span-7">
              {secondaryPrograms.map((prog, idx) => (
                <div key={prog.id} className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      0{idx + 2} · {prog.category}
                    </span>
                    <span className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                      {prog.duration}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                        {prog.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {prog.description}
                      </p>
                      <div className="mt-3 flex items-center gap-4">
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          {prog.highlight}
                        </span>
                        <Link
                          href="/programs"
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-950 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                        >
                          Explore <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                    <div className="sm:col-span-5">
                      <ProgramArtwork id={prog.id} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: LIVE SPOTLIGHT, SIGNAL & FOUNDER ARENA */}
      <section className="bg-[#FAF9F5] py-20 transition-colors dark:bg-[#060913] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
                03 · Try It Live
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
                Step Into the Arena Before You Apply
              </h2>
            </div>
            <Link
              href="/community#arena"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <Mic className="h-4 w-4" />
              Open Full Chapters, Debate &amp; Arena Page
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <SpotlightArena compact />

          {/* 3-Moment Editorial Gallery Strip */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                src: "/images/delhi-immersion.jpg",
                tag: "New Delhi Circuit",
                title: "2–7 Day University Immersion",
                href: "/programs#immersion-builder",
              },
              {
                src: "/images/spotlight-arena.jpg",
                tag: "Stage Confidence",
                title: "Spotlight Arena & Debate Clashes",
                href: "/community#arena",
              },
              {
                src: "/images/youth-summit.jpg",
                tag: "Global Dialogue",
                title: "International Youth Summit (Dec)",
                href: "/events",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-white/12 dark:bg-[#0B1222]"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-amber-300">
                      {item.tag}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600 dark:group-hover:text-amber-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: SUMMITS & COMPETITIONS EDITORIAL BAND */}
      <section
        id="summits"
        className="border-t border-slate-200 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#0A1020] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                04 · National Competitions &amp; Summits
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
                Where Talent Gets Tested in Public
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-amber-300 dark:hover:text-amber-200"
            >
              View full calendar &amp; 3-round roadmap
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-[#FAF9F5] dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.02]">
            {EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="grid grid-cols-1 items-center gap-4 p-6 transition hover:bg-white dark:hover:bg-white/[0.04] md:grid-cols-12"
              >
                <div className="md:col-span-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase ${
                      ev.status === "LIVE NOW"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                        : "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300"
                    }`}
                  >
                    {ev.status}
                  </span>
                  <div className="mt-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                    {ev.dateLabel}
                  </div>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    {ev.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {ev.description}
                  </p>
                </div>

                <div className="flex flex-col items-start justify-between gap-2 md:col-span-3 md:items-end">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-50"
                  >
                    {ev.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: VOICES & CONVERSION CTA */}
      <section className="border-t border-slate-200 bg-[#FAF9F5] py-20 text-slate-900 transition-colors dark:border-white/10 dark:bg-[#060913] dark:text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              05 · Voices Across the Ecosystem
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
              Trusted by Students, Faculty &amp; Industry Juries
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1222]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {t.category}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-white/10">
                  <div className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>

          {/* High-Contrast Final CTA Banner */}
          <div className="mt-16 overflow-hidden rounded-3xl bg-[#070B16] p-8 text-white shadow-2xl dark:border dark:border-white/15 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="font-mono-code text-xs uppercase tracking-widest text-amber-400">
                  Ready to step up?
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                  Bring InteractUp to Your Campus, Career, or Brand.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Join 5,000+ ambitious peers across 45+ colleges—whether you&apos;re conquering
                  stage fright, planning a 2–7 day New Delhi Immersion, or sponsoring a national
                  case track.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      type: "cohort",
                      title: "Join InteractUp Ecosystem",
                      subtitle: "Cohorts, Immersions, Summits & Partnerships",
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500 lg:w-auto"
                >
                  Open Request Desk
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-6 py-3 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20 lg:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Join Official WhatsApp Group
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FloatingDock />
    </div>
  );
}
