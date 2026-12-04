"use client";

import React, { useEffect, useState } from "react";
import {
  MessageSquare,
  ThumbsUp,
  ArrowUpRight,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";

interface DebateTake {
  id: string;
  author: string;
  campus: string;
  stance: "For" | "Against";
  argument: string;
  votes: number;
}

const INITIAL_TAKES: DebateTake[] = [
  {
    id: "take-1",
    author: "Kabir Malhotra",
    campus: "Delhi University · Debate Circle",
    stance: "For",
    argument:
      "Theory sets the vocabulary, but unscripted market sprints and live stage rounds expose gaps in clarity immediately—one 4-day immersion builds more confidence than ten passive lectures.",
    votes: 18,
  },
  {
    id: "take-2",
    author: "Sneha Iyer",
    campus: "Bengaluru Chapter · Product",
    stance: "Against",
    argument:
      "Replacing core lectures wholesale hurts foundational rigor. Keep deep theory in class, and make co-curricular sprints like SIGNAL mandatory weekends across placement cells.",
    votes: 12,
  },
];

const ACTIVE_CIRCLES = [
  {
    name: "Fluency & Stage Confidence Circle",
    schedule: "Weekly Live Small Groups",
    focus: "Conquering stage anxiety, vocal modulation & impromptu framing",
  },
  {
    name: "SIGNAL & Casing Prep Desk",
    schedule: "Bi-Weekly Case Sprints",
    focus: "MECE structuring, market sizing & zero-prep crisis rooms",
  },
  {
    name: "New Delhi Immersion Delegates",
    schedule: "Cohort Coordination",
    focus: "2–7 day travel, industry visit prep & Spotlight Arena scheduling",
  },
  {
    name: "Campus Chapter Leads Alliance",
    schedule: "Pan-India Core Sync",
    focus: "Launching local college chapters across 45+ institutions",
  },
];

const STORAGE_KEY = "interactup_debate_takes_v1";

export function DebateLounge() {
  const [takes, setTakes] = useState<DebateTake[]>(INITIAL_TAKES);
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [author, setAuthor] = useState("");
  const [campus, setCampus] = useState("");
  const [stance, setStance] = useState<"For" | "Against">("For");
  const [argument, setArgument] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DebateTake[];
        if (Array.isArray(parsed) && parsed.length > 0) setTakes(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistTakes = (next: DebateTake[]) => {
    setTakes(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleVote = (id: string) => {
    if (votedIds.includes(id)) return;
    setVotedIds([...votedIds, id]);
    persistTakes(takes.map((t) => (t.id === id ? { ...t, votes: t.votes + 1 } : t)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!argument.trim()) return;
    const next: DebateTake = {
      id: `take-${Date.now()}`,
      author: author.trim() || "Guest Challenger",
      campus: campus.trim() || "InteractUp Community",
      stance,
      argument: argument.trim(),
      votes: 1,
    };
    persistTakes([next, ...takes]);
    setArgument("");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Peer Circles + Direct WhatsApp Handoff */}
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222]">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            Active Community Circles
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
            Join Live WhatsApp Circles
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Real-time peer coordination happens inside our official WhatsApp community so nothing
            gets lost across disconnected forums.
          </p>

          <div className="mt-5 space-y-3">
            {ACTIVE_CIRCLES.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-950 dark:text-white">{c.name}</span>
                  <span className="font-mono-code text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                    {c.schedule}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{c.focus}</p>
              </div>
            ))}
          </div>

          <a
            href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            Enter Official WhatsApp Community
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Right: Interactive Topic-of-the-Day Debate Lounge */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#0B1222] sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <MessageSquare className="h-3.5 w-3.5" />
              Topic-of-the-Day Debate Lounge
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
              &ldquo;Should colleges replace 30% of lectures with live market sprints &amp; stage labs?&rdquo;
            </h3>
          </div>
        </div>

        {/* Post Take Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#060913]/80 dark:text-white dark:placeholder-slate-500"
            />
            <input
              type="text"
              value={campus}
              onChange={(e) => setCampus(e.target.value)}
              placeholder="College / City"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#060913]/80 dark:text-white dark:placeholder-slate-500"
            />
            <div className="flex rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-[#060913]/80">
              {(["For", "Against"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStance(s)}
                  className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
                    stance === s
                      ? s === "For"
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-rose-500 text-white"
                      : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              required
              type="text"
              value={argument}
              onChange={(e) => setArgument(e.target.value)}
              placeholder="Drop a crisp, structured 1–2 sentence stance..."
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#060913]/80 dark:text-white dark:placeholder-slate-500"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
            >
              <Send className="h-3.5 w-3.5" />
              Post Take
            </button>
          </div>
        </form>

        {/* Debate Feed */}
        <div className="mt-5 space-y-3">
          {takes.map((t) => {
            const voted = votedIds.includes(t.id);
            return (
              <div
                key={t.id}
                className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.02]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase ${
                        t.stance === "For"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300"
                      }`}
                    >
                      {t.stance}
                    </span>
                    <span className="text-xs font-bold text-slate-950 dark:text-white">
                      {t.author}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      · {t.campus}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleVote(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                      voted
                        ? "border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400/50 dark:bg-blue-500/20 dark:text-blue-300"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                    }`}
                  >
                    <ThumbsUp className="h-3 w-3" />
                    {t.votes}
                  </button>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {t.argument}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
