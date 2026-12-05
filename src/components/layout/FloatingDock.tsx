"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Compass, Mic, Layers, Trophy, Sparkles } from "lucide-react";

const DOCK_ITEMS = [
  { href: "#top", label: "Globe", icon: <Compass className="h-3.5 w-3.5" /> },
  { href: "#audience-lens", label: "4 Lenses", icon: <Layers className="h-3.5 w-3.5" /> },
  { href: "#pillars", label: "Programs", icon: <Sparkles className="h-3.5 w-3.5" /> },
  { href: "#arena", label: "Arena", icon: <Mic className="h-3.5 w-3.5" /> },
  { href: "#summits", label: "Summits", icon: <Trophy className="h-3.5 w-3.5" /> },
];

export function FloatingDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 260;
      setVisible(y > 320 && !nearBottom);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 xl:flex">
      <nav
        aria-label="Section quick jump dock"
        className="pointer-events-auto flex flex-col items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/15 dark:bg-[#0B1222]/90 dark:shadow-black/40"
      >
        {DOCK_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            className="group flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition hover:bg-blue-600 hover:text-white dark:text-slate-300 dark:hover:bg-blue-600"
          >
            {item.icon}
          </Link>
        ))}
      </nav>
    </div>
  );
}
