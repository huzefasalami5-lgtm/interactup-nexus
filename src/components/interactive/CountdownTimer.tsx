"use client";

import React, { useEffect, useState } from "react";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcRemaining(targetIso: string): TimeRemaining {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ targetIso, label }: { targetIso: string; label: string }) {
  const [time, setTime] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    setTime(calcRemaining(targetIso));
    const id = setInterval(() => setTime(calcRemaining(targetIso)), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  if (!time) {
    return (
      <div className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
        {label} · Loading timer...
      </div>
    );
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 shadow-sm dark:border-white/10 dark:bg-black/30">
      <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
        {label}
      </span>
      <div className="flex items-center gap-1.5 font-mono-code text-xs font-bold text-slate-900 dark:text-white">
        <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-white/10">
          {String(time.days).padStart(2, "0")}d
        </span>
        <span>:</span>
        <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-white/10">
          {String(time.hours).padStart(2, "0")}h
        </span>
        <span>:</span>
        <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-white/10">
          {String(time.minutes).padStart(2, "0")}m
        </span>
        <span>:</span>
        <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-white/10">
          {String(time.seconds).padStart(2, "0")}s
        </span>
      </div>
    </div>
  );
}
