"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Mic,
  MicOff,
  Brain,
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Shuffle,
  Award,
  Download,
  AlertTriangle,
  FileText,
  Rocket,
} from "lucide-react";

type ArenaMode = "spotlight" | "signal" | "founder";

interface PromptItem {
  id: string;
  mode: ArenaMode;
  category: string;
  prompt: string;
  framework: string[];
}

const ARENA_PROMPTS: PromptItem[] = [
  {
    id: "sp-1",
    mode: "spotlight",
    category: "Spotlight Arena · Stage Presence",
    prompt: "Is AI making young professionals better communicators—or just faster sound-alikes?",
    framework: [
      "Hook (0–10s): Take a sharp, unmistakable stance.",
      "Insight (10–30s): Contrast speed vs. authentic conviction.",
      "Example (30–50s): Cite a college, interview, or founder scenario.",
      "Close (50–60s): Land a memorable one-sentence takeaway.",
    ],
  },
  {
    id: "sp-2",
    mode: "spotlight",
    category: "Spotlight Arena · Leadership",
    prompt: "What is one unwritten rule of real networking that classrooms never teach?",
    framework: [
      "Hook (0–10s): Call out transactional 'card-swapping' culture.",
      "Insight (10–30s): Frame value-first curiosity over asking for favors.",
      "Example (30–50s): Share a real outreach or community lesson.",
      "Close (50–60s): Challenge the listener to build genuine relationships.",
    ],
  },
  {
    id: "sig-1",
    mode: "signal",
    category: "SIGNAL · Rapid Crisis Case",
    prompt:
      "A tier-2 university wants 100% placement readiness in 45 days with zero extra budget. Design the 3-lever turnaround.",
    framework: [
      "Diagnose (0–15s): Separate skill gap vs. exposure gap.",
      "Lever 1–2 (15–35s): Peer speaking cohorts + live mock interviews.",
      "Lever 3 (35–50s): Alumni & corporate micro-case sprints.",
      "Metric (50–60s): Define how you measure week-4 readiness.",
    ],
  },
  {
    id: "sig-2",
    mode: "signal",
    category: "SIGNAL · Market Strategy",
    prompt:
      "Your student-led brand has 5,000 campus members across 45 colleges. How do you attract 5 national enterprise partners in 60 days?",
    framework: [
      "Value Prop (0–15s): Sell vetted talent signal, not banner ads.",
      "Product (15–35s): Pitch co-branded SIGNAL sprints & PPI pipelines.",
      "Proof (35–50s): Use showcase metrics & past case outcomes.",
      "Ask (50–60s): Propose a low-friction 1-campus pilot.",
    ],
  },
  {
    id: "fd-1",
    mode: "founder",
    category: "Founder Pitch · Aspiring Entrepreneurs",
    prompt:
      "Pitch a zero-capital campus venture solving student career readiness in 60 seconds to an InteractUp angel mentor.",
    framework: [
      "Problem (0–15s): Pinpoint one acute pain students face today.",
      "Wedge (15–30s): Explain your unfair campus distribution channel.",
      "Traction (30–45s): Show what 50 test users proved this week.",
      "Ask (45–60s): State the exact mentorship or partner intro you need.",
    ],
  },
];

const RUBRICS = [
  { id: "hook", label: "Sharp Opening Hook" },
  { id: "structure", label: "Structured Flow (MECE / Story)" },
  { id: "clarity", label: "Vocal Calm & Zero Filler" },
  { id: "close", label: "Decisive Closing Line" },
];

const FILLER_WORDS = ["um", "uh", "like", "basically", "actually", "literally", "sort of", "kind of"];

export function SpotlightArena({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<ArenaMode>("spotlight");
  const [promptIndex, setPromptIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [checkedRubrics, setCheckedRubrics] = useState<string[]>([]);
  const [candidateName, setCandidateName] = useState("");
  const [pitchDraft, setPitchDraft] = useState("");
  const [micActive, setMicActive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const filteredPrompts = ARENA_PROMPTS.filter((p) => p.mode === mode);
  const currentPrompt = filteredPrompts[promptIndex % filteredPrompts.length];

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [running, secondsLeft]);

  const stopMic = () => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
    }
    audioCtxRef.current = null;
    setMicActive(false);
    setMicLevel(0);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const toggleMic = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioContextCtor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const updateLevel = () => {
        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((acc, v) => acc + v, 0) / dataArray.length;
        setMicLevel(Math.min(100, Math.round((avg / 128) * 100)));
        rafRef.current = requestAnimationFrame(updateLevel);
      };
      updateLevel();
    } catch {
      setMicError("Mic unavailable or blocked — you can still use the 60s timer & pitch analyzer below.");
      setMicActive(false);
    }
  };

  const switchMode = (nextMode: ArenaMode) => {
    setMode(nextMode);
    setPromptIndex(0);
    setRunning(false);
    setSecondsLeft(60);
    setCheckedRubrics([]);
  };

  const nextPrompt = () => {
    setPromptIndex((prev) => (prev + 1) % filteredPrompts.length);
    setRunning(false);
    setSecondsLeft(60);
    setCheckedRubrics([]);
  };

  const toggleRubric = (id: string) => {
    setCheckedRubrics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const pitchStats = useMemo(() => {
    const trimmed = pitchDraft.trim();
    if (!trimmed) {
      return { words: 0, estimatedSeconds: 0, fillersFound: [] as { word: string; count: number }[] };
    }
    const words = trimmed.split(/\s+/).length;
    const estimatedSeconds = Math.round((words / 135) * 60);
    const lower = trimmed.toLowerCase();
    const fillersFound = FILLER_WORDS.map((fw) => {
      const regex = new RegExp(`\\b${fw}\\b`, "gi");
      const matches = lower.match(regex);
      return { word: fw, count: matches ? matches.length : 0 };
    }).filter((item) => item.count > 0);
    return { words, estimatedSeconds, fillersFound };
  }, [pitchDraft]);

  const progress = (secondsLeft / 60) * 100;
  const readinessScore = Math.round((checkedRubrics.length / RUBRICS.length) * 100);

  const downloadReadinessCard = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 1080, 600);
    grad.addColorStop(0, "#060913");
    grad.addColorStop(0.55, "#0D1529");
    grad.addColorStop(1, "#0B1120");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 600);

    // Border frame
    ctx.strokeStyle = "rgba(59, 130, 246, 0.45)";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 1032, 552);

    // Header badge
    ctx.fillStyle = "#F59E0B";
    ctx.font = "bold 20px monospace";
    ctx.fillText("INTERACTUP NEXUS · STAGE & SIGNAL READINESS CARD", 64, 88);

    // Candidate name
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText(candidateName.trim() || "InteractUp Challenger", 64, 165);

    ctx.fillStyle = "#94A3B8";
    ctx.font = "22px sans-serif";
    ctx.fillText(`Track: ${currentPrompt.category}`, 64, 210);

    // Prompt wrap
    ctx.fillStyle = "#E2E8F0";
    ctx.font = "italic 24px sans-serif";
    const words = `"${currentPrompt.prompt}"`.split(" ");
    let line = "";
    let y = 278;
    for (const w of words) {
      const test = line + w + " ";
      if (ctx.measureText(test).width > 920) {
        ctx.fillText(line, 64, y);
        line = w + " ";
        y += 34;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 64, y);

    // Score Box
    ctx.fillStyle = "rgba(16, 185, 129, 0.14)";
    ctx.fillRect(64, 415, 290, 115);
    ctx.strokeStyle = "#10B981";
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 415, 290, 115);

    ctx.fillStyle = "#34D399";
    ctx.font = "bold 48px sans-serif";
    ctx.fillText(`${readinessScore}%`, 92, 478);
    ctx.fillStyle = "#CBD5E1";
    ctx.font = "18px monospace";
    ctx.fillText("SELF-CHECK SCORE", 92, 510);

    // Pitch metrics box
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fillRect(380, 415, 636, 115);
    ctx.fillStyle = "#93C5FD";
    ctx.font = "bold 22px monospace";
    ctx.fillText(`DRAFT WORDS: ${pitchStats.words}  ·  EST. PACE: ~${pitchStats.estimatedSeconds}s`, 408, 462);
    ctx.fillStyle = "#94A3B8";
    ctx.font = "18px sans-serif";
    ctx.fillText("Practiced on interactup.in · National Youth Leadership Movement", 408, 505);

    const link = document.createElement("a");
    link.download = `InteractUp-${mode}-Readiness-Card.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div
      id="arena"
      className={`overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0D1426] via-[#090F1E] to-[#060913] text-white shadow-2xl ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      }`}
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-rose-300">
            <Sparkles className="h-3 w-3" />
            Interactive Speech &amp; Case Analyzer
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            Spotlight &amp; SIGNAL 60s Arena
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Speak live with the mic meter, draft &amp; scan your pitch for filler words, and export
            a Readiness Card.
          </p>
        </div>

        <div className="flex flex-wrap rounded-2xl border border-white/10 bg-white/5 p-1">
          <button
            type="button"
            onClick={() => switchMode("spotlight")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === "spotlight" ? "bg-amber-400 text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            <Mic className="h-3.5 w-3.5" />
            Spotlight Stage
          </button>
          <button
            type="button"
            onClick={() => switchMode("signal")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === "signal" ? "bg-blue-500 text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            <Brain className="h-3.5 w-3.5" />
            SIGNAL Case
          </button>
          <button
            type="button"
            onClick={() => switchMode("founder")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === "founder" ? "bg-emerald-400 text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            <Rocket className="h-3.5 w-3.5" />
            Founder Pitch
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Prompt + Timer + Speech Analyzer */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-amber-300">
                {currentPrompt.category}
              </span>
              <button
                type="button"
                onClick={nextPrompt}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <Shuffle className="h-3 w-3" />
                New Prompt
              </button>
            </div>
            <p className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
              &ldquo;{currentPrompt.prompt}&rdquo;
            </p>
          </div>

          {/* Timer Bar + Live Mic Meter */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#060913]/80 p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/15">
                  <span className="font-mono-code text-lg font-extrabold text-white">
                    {secondsLeft}s
                  </span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">
                    {running
                      ? "Live Round In Progress — Deliver With Conviction"
                      : secondsLeft === 0
                      ? "Time! Review your pace & rubric on the right."
                      : "Hit Start 60s Sprint or test your mic projection"}
                  </div>
                  <div className="mt-2 h-1.5 w-48 overflow-hidden rounded-full bg-white/10 sm:w-64">
                    <div
                      className={`h-full transition-all duration-500 ${
                        secondsLeft <= 15 ? "bg-rose-500" : "bg-emerald-400"
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMic}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                    micActive
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                      : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                  title="Local browser mic projection meter (no audio recorded)"
                >
                  {micActive ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                  {micActive ? "Mic Live" : "Test Mic"}
                </button>

                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
                >
                  <Play className="h-3.5 w-3.5" />
                  {running ? "Pause" : secondsLeft === 0 ? "Restart" : "Start 60s"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(60);
                  }}
                  className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            {micActive && (
              <div className="flex items-center gap-3 border-t border-white/10 pt-3">
                <span className="font-mono-code text-[11px] uppercase text-emerald-300">
                  Vocal Projection
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-75"
                    style={{ width: `${micLevel}%` }}
                  />
                </div>
                <span className="font-mono-code text-xs text-slate-300">{micLevel}%</span>
              </div>
            )}

            {micError && (
              <p className="text-[11px] text-amber-300">{micError}</p>
            )}
          </div>

          {/* Live Pitch Scratchpad & Filler Analyzer */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-wider text-blue-300">
                <FileText className="h-3.5 w-3.5" />
                Pitch Scratchpad &amp; Filler-Word Scanner
              </span>
              <span className="font-mono-code text-[11px] text-slate-400">
                {pitchStats.words} words · ~{pitchStats.estimatedSeconds}s @ 135 WPM
              </span>
            </div>
            <textarea
              rows={3}
              value={pitchDraft}
              onChange={(e) => setPitchDraft(e.target.value)}
              placeholder="Outline your opening hook and 60s pitch here to check speaking duration and filler words (e.g., um, like, basically, actually)..."
              className="mt-2.5 w-full rounded-xl border border-white/10 bg-[#060913]/80 px-3.5 py-2.5 text-xs leading-relaxed text-white placeholder-slate-500 outline-none focus:border-blue-400"
            />
            {pitchStats.fillersFound.length > 0 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>Filler alerts:</span>
                {pitchStats.fillersFound.map((f) => (
                  <span
                    key={f.word}
                    className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 font-mono-code"
                  >
                    &ldquo;{f.word}&rdquo; ×{f.count}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 4-Step Structure Guide */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {currentPrompt.framework.map((step, i) => (
              <div
                key={step}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-slate-300"
              >
                <span className="font-mono-code font-bold text-blue-400">0{i + 1}. </span>
                {step}
              </div>
            ))}
          </div>
        </div>

        {/* Self-Score Rubric & Readiness Card Export */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-wider text-slate-400">
                Arena Self-Check Rubric
              </span>
              <span className="font-mono-code text-sm font-bold text-emerald-400">
                {readinessScore}% Ready
              </span>
            </div>

            <div className="mt-4">
              <label className="block font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                Your Name (for Scorecard Export)
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="e.g., Riya Verma"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060913]/80 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-400"
              />
            </div>

            <div className="mt-4 space-y-2.5">
              {RUBRICS.map((r) => {
                const checked = checkedRubrics.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => toggleRubric(r.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition ${
                      checked
                        ? "border-emerald-400/50 bg-emerald-500/15 text-white"
                        : "border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span>{r.label}</span>
                    <CheckCircle2
                      className={`h-4 w-4 ${checked ? "text-emerald-400" : "text-slate-600"}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-4">
              <div className="flex items-center gap-2 text-amber-300">
                <Award className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {readinessScore === 100
                    ? "Stage Ready · Share Your Card"
                    : "InteractUp Coaching Tip"}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {readinessScore === 100
                  ? "Strong clarity! Export your Readiness Card below and bring this energy into our Fluency Circles."
                  : "Top InteractUp finalists pause for 2 seconds before answering—silence signals executive composure."}
              </p>
            </div>

            <button
              type="button"
              onClick={downloadReadinessCard}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-blue-50"
            >
              <Download className="h-4 w-4" />
              Download Readiness Card (PNG)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
