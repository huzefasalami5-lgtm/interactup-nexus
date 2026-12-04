"use client";

import React, { useState } from "react";
import { CHAPTER_HUBS, INTERNSHIP_ROLES } from "@/data/chapters";
import { SpotlightArena } from "@/components/interactive/SpotlightArena";
import { DebateLounge } from "@/components/interactive/DebateLounge";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import {
  MapPin,
  Users,
  Rocket,
  ArrowRight,
  MessageCircle,
  ArrowUpRight,
  Briefcase,
} from "lucide-react";

export default function CommunityPage() {
  const [selectedCityId, setSelectedCityId] = useState(CHAPTER_HUBS[0].id);
  const { openDrawer } = useApplicationDrawer();
  const activeHub = CHAPTER_HUBS.find((h) => h.id === selectedCityId) ?? CHAPTER_HUBS[0];

  return (
    <div className="bg-[#FAF9F5] pb-24 pt-24 transition-colors dark:bg-[#060913] sm:pt-28">
      {/* Header & Chapters */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-700 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300">
              <Users className="h-3.5 w-3.5" />
              Pan-India &amp; Global Chapters, Internships &amp; Arena
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-950 dark:text-white sm:text-5xl">
              Built by Builders Across 45+ Campuses
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
              No card-swapping ego. Explore active city and global summit hubs, apply for
              rotational internships, or step into the Spotlight &amp; SIGNAL arena below.
            </p>
          </div>

          <a
            href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-2xl bg-emerald-500 px-5 py-3 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            Join Official WhatsApp Group
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Interactive Chapter Explorer */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {CHAPTER_HUBS.map((hub) => {
              const active = hub.id === selectedCityId;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedCityId(hub.id)}
                  className={`rounded-2xl border p-5 text-left transition ${
                    active
                      ? "border-blue-600 bg-blue-50 shadow-md dark:border-blue-400 dark:bg-blue-600/15 dark:shadow-blue-950/40"
                      : "border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-display text-base font-bold text-slate-950 dark:text-white">
                      <MapPin className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                      {hub.city}
                    </span>
                    <span className="font-mono-code text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {hub.activeMembers}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-blue-700 dark:text-blue-300">
                    {hub.role}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{hub.focus}</p>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Detail Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-gradient-to-br dark:from-[#0F172A] dark:to-[#080C17] sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Selected {activeHub.scope === "global" ? "Global Summit Node" : "Regional Hub"}
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                {activeHub.city}
              </h2>
              <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-300">
                {activeHub.role}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div>
                  <div className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                    {activeHub.collegesCount}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Connected Campuses
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    {activeHub.activeMembers}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Active Members</div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <strong className="text-slate-950 dark:text-white">Core Focus:</strong>{" "}
                {activeHub.focus}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openDrawer({
                  type: "chapter",
                  title: `Join or Lead Chapter · ${activeHub.city}`,
                  subtitle: activeHub.role,
                })
              }
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
            >
              <Rocket className="h-4 w-4" />
              Start or Join a Campus Chapter Here
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Spotlight & SIGNAL Arena */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SpotlightArena />
      </section>

      {/* Peer Circles & Topic-of-the-Day Debate Lounge */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <DebateLounge />
      </section>

      {/* Internships */}
      <section id="internships" className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Rotational Core Committees &amp; Internships
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
              Build With Core Leadership
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Hands-on remote execution across strategy, Founder&apos;s Office, social branding,
              and community—designed to produce undeniable proof-of-work.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {INTERNSHIP_ROLES.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-mono-code text-[11px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                    <Briefcase className="h-3 w-3" />
                    {role.department}
                  </span>
                  <span className="font-mono-code text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    {role.commitment}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-950 dark:text-white">
                  {role.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{role.mode}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {role.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {role.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openDrawer({
                    type: "internship",
                    title: `Apply · ${role.title}`,
                    subtitle: `${role.department} · ${role.mode}`,
                  })
                }
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600 dark:border-white/15 dark:bg-white/5 dark:hover:border-blue-500"
              >
                Apply for Track
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
