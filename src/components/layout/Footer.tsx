"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe2, MessageCircle } from "lucide-react";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";

export function Footer() {
  const { openDrawer } = useApplicationDrawer();

  return (
    <footer className="border-t border-white/10 bg-[#050811] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-amber-500 font-display text-sm font-extrabold text-white">
                IU
              </div>
              <span className="font-display text-xl font-bold text-white">
                Interact<span className="text-blue-400">Up</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              A registered national-level, student-led NGO empowering India&apos;s youth through
              public speaking, business casing, modular New Delhi University Immersions, and
              international summits.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Join Official WhatsApp Community
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.interactup.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <Globe2 className="h-3.5 w-3.5 text-blue-400" />
                interactup.in
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-400">
                Programs
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/programs#immersion-builder" className="hover:text-white">
                    University Immersion (2–7 Days)
                  </Link>
                </li>
                <li>
                  <Link href="/programs" className="hover:text-white">
                    Fluency & Stage Cohorts
                  </Link>
                </li>
                <li>
                  <Link href="/nutrients" className="hover:text-white">
                    Mind Nutrients (10-Min Hub)
                  </Link>
                </li>
                <li>
                  <Link href="/programs" className="hover:text-white">
                    Casing & Debate Clashes
                  </Link>
                </li>
                <li>
                  <Link href="/community#arena" className="hover:text-white">
                    Spotlight & SIGNAL Arena
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-400">
                Ecosystem
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/events" className="hover:text-white">
                    International Youth Summit
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-white">
                    Nexus National Hackathon
                  </Link>
                </li>
                <li>
                  <Link href="/community" className="hover:text-white">
                    Pan-India Chapters
                  </Link>
                </li>
                <li>
                  <Link href="/community#internships" className="hover:text-white">
                    Founder&apos;s Office Internships
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-400">
                Institutions & Brands
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/partners" className="hover:text-white">
                    Deans & IQAC Partnerships
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="hover:text-white">
                    Corporate Case Sponsorships
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openDrawer({
                        type: "immersion",
                        title: "Request Institutional Proposal",
                        subtitle: "University Immersion & Campus Chapter MOU",
                      })
                    }
                    className="text-left text-blue-400 hover:text-blue-300"
                  >
                    Submit Proposal Brief →
                  </button>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white">
                    About InteractUp NGO
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} InteractUp · Registered National-Level Youth NGO · New
            Delhi & Pan-India.
          </p>
          <p className="font-mono-code text-[11px] text-slate-400">
            Reimagined for InteractUp Nexus National Hackathon · Press{" "}
            <span className="rounded border border-white/15 px-1.5 py-0.5 text-slate-300">
              Ctrl+K
            </span>{" "}
            anywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
