"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  Compass,
  Mic,
  Building2,
  Calendar,
  Users,
  Sparkles,
  Rocket,
  X,
} from "lucide-react";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";

interface CommandItem {
  id: string;
  label: string;
  category: string;
  href?: string;
  action?: () => void;
  icon: React.ReactNode;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { openDrawer } = useApplicationDrawer();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const items: CommandItem[] = [
    {
      id: "home",
      label: "Flagship Home & 3D Nexus Constellation",
      category: "Navigate",
      href: "/",
      icon: <Compass className="h-4 w-4 text-blue-400" />,
    },
    {
      id: "programs",
      label: "Programs, Fluency Cohorts & 2–7 Day Immersion Builder",
      category: "Navigate",
      href: "/programs",
      icon: <Sparkles className="h-4 w-4 text-amber-400" />,
    },
    {
      id: "nutrients",
      label: "Mind Nutrients — 10-Min Teach-Back, Circle Matches & Streak Arena",
      category: "Interactive Hub",
      href: "/nutrients",
      icon: <Sparkles className="h-4 w-4 text-amber-400" />,
    },
    {
      id: "events",
      label: "International Youth Summit, SIGNAL & Nexus Hackathon",
      category: "Navigate",
      href: "/events",
      icon: <Calendar className="h-4 w-4 text-emerald-400" />,
    },
    {
      id: "partners",
      label: "Colleges (Deans/IQAC) & Corporate Partner ROI Estimator",
      category: "Navigate",
      href: "/partners",
      icon: <Building2 className="h-4 w-4 text-purple-400" />,
    },
    {
      id: "arena",
      label: "Spotlight, SIGNAL & Founder Pitch 60s Arena",
      category: "Interactive Tool",
      href: "/community#arena",
      icon: <Mic className="h-4 w-4 text-rose-400" />,
    },
    {
      id: "community",
      label: "Pan-India Chapters, Debate Lounge & Internships",
      category: "Navigate",
      href: "/community",
      icon: <Users className="h-4 w-4 text-cyan-400" />,
    },
    {
      id: "about",
      label: "About InteractUp — Registered National Youth NGO",
      category: "Navigate",
      href: "/about",
      icon: <Compass className="h-4 w-4 text-slate-300" />,
    },
    {
      id: "apply-cohort",
      label: "Quick Action: Apply for Fluency & Speaking Cohort",
      category: "Action",
      action: () =>
        openDrawer({
          type: "cohort",
          title: "Apply for Fluency & Stage Confidence Cohort",
          subtitle: "Small-group speaking labs & impromptu framing",
        }),
      icon: <ArrowRight className="h-4 w-4 text-blue-400" />,
    },
    {
      id: "request-immersion",
      label: "Quick Action: Request College Immersion Proposal",
      category: "Action",
      action: () =>
        openDrawer({
          type: "immersion",
          title: "University Immersion Program Proposal",
          subtitle: "Modular 2–7 Day New Delhi Experiential Track",
        }),
      icon: <ArrowRight className="h-4 w-4 text-amber-400" />,
    },
    {
      id: "start-chapter",
      label: "Quick Action: Launch an InteractUp Campus Chapter",
      category: "Action",
      action: () =>
        openDrawer({
          type: "chapter",
          title: "Launch a Campus Chapter or Founder Circle",
          subtitle: "Lead InteractUp across your university or city",
        }),
      icon: <Rocket className="h-4 w-4 text-emerald-400" />,
    },
  ];

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item: CommandItem) => {
    onClose();
    setQuery("");
    if (item.action) {
      item.action();
    } else if (item.href) {
      router.push(item.href);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B1222] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to programs, immersion builder, arena, or partners..."
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
              />
              <button
                onClick={onClose}
                className="rounded-md border border-white/10 p-1 text-slate-400 hover:text-white"
                aria-label="Close command palette"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-slate-400">
                  No matching InteractUp routes or actions found.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-sm font-medium text-slate-100">{item.label}</span>
                    </div>
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
