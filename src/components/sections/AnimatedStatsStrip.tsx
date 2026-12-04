"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 5000, suffix: "+", label: "Students & Young Professionals Empowered" },
  { target: 45, suffix: "+", label: "Premier Colleges & Institutions Connected" },
  { target: 120, suffix: "+", label: "Public Speaking & Debate Showcases" },
  { target: 400, suffix: "+", label: "Business Casing Outlines Solved" },
  { target: 300, suffix: "+", label: "Students Guided Past Stage Anxiety" },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const totalFrames = 36;
    const id = setInterval(() => {
      frame += 1;
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
      setVal(Math.round(target * eased));
      if (frame >= totalFrames) {
        setVal(target);
        clearInterval(id);
      }
    }, 24);
    return () => clearInterval(id);
  }, [active, target]);

  return (
    <span>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function AnimatedStatsStrip() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div
      ref={ref}
      className="mt-12 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:backdrop-blur-md sm:mt-16 sm:grid-cols-3 lg:grid-cols-5"
    >
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="border-slate-200 dark:border-white/10 lg:border-r lg:pr-4 lg:last:border-r-0"
        >
          <div className="font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
            <CountUp target={stat.target} suffix={stat.suffix} active={inView} />
          </div>
          <div className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
