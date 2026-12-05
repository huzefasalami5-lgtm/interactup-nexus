"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, X, ArrowUpRight, Sparkles, Sun, Moon, Search } from "lucide-react";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { JudgeTour } from "@/components/layout/JudgeTour";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import { useTheme } from "@/components/theme/ThemeProvider";

const NAV_LINKS = [
  { href: "/programs", label: "Programs" },
  { href: "/nutrients", label: "Mind Nutrients" },
  { href: "/events", label: "Summits" },
  { href: "/partners", label: "Partners" },
  { href: "/community", label: "Chapters & Arena" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { openDrawer } = useApplicationDrawer();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 bg-[#FAF9F5]/90 py-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#060913]/85 dark:shadow-black/25"
            : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-amber-500 p-[1px] shadow-md shadow-blue-500/20">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-slate-950 font-display text-sm font-extrabold text-white">
                IU
              </div>
            </div>
            <div className="flex items-center whitespace-nowrap">
              <span className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                Interact<span className="text-blue-600 dark:text-blue-400">Up</span>
              </span>
              <span className="ml-2 hidden rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300 sm:inline-block">
                Nexus
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/80 px-1.5 py-1 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-500/30"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex shrink-0 items-center gap-1.5">
            <JudgeTour />

            {/* Desktop Quick Jump */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white/90 px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white md:inline-flex"
              title="Open Command Palette"
            >
              <Command className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono-code text-[10px] text-slate-600 dark:bg-white/10 dark:text-slate-300">
                Ctrl K
              </kbd>
            </button>

            {/* Mobile Quick Jump Icon */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm dark:border-white/15 dark:bg-white/5 dark:text-slate-200 md:hidden"
              aria-label="Open Quick Jump Search"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Theme Toggle (Editorial Light <-> Obsidian Dark) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-amber-300 dark:hover:bg-white/10"
              aria-label={theme === "light" ? "Switch to Obsidian Dark theme" : "Switch to Editorial Light theme"}
              title={theme === "light" ? "Obsidian Dark Mode" : "Editorial Light Mode"}
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() =>
                openDrawer({
                  type: "cohort",
                  title: "Join InteractUp Ecosystem",
                  subtitle: "Students, Colleges, Partners & Campus Chapters",
                })
              }
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-950 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-50 sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400 dark:text-blue-600" />
              <span>Get Involved</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-800 shadow-sm dark:border-white/15 dark:bg-white/5 dark:text-slate-200 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-[#FAF9F5]/95 px-4 py-5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#070B16]/95 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                    pathname === link.href
                      ? "bg-blue-600 text-white"
                      : "text-slate-800 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openDrawer({
                    type: "cohort",
                    title: "Join InteractUp Ecosystem",
                    subtitle: "Apply for cohorts, immersions, or partnerships",
                  });
                }}
                className="mt-2 rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-bold text-white dark:bg-white dark:text-slate-950"
              >
                Get Involved Now
              </button>
            </div>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
