"use client";

import React, { createContext, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, Sparkles, ArrowUpRight, Copy, Check, Mail } from "lucide-react";

export interface ApplicationPreset {
  type: "cohort" | "immersion" | "partner" | "event" | "internship" | "chapter";
  title: string;
  subtitle?: string;
  preselectedOption?: string;
  summaryNote?: string;
}

interface ApplicationContextValue {
  openDrawer: (preset: ApplicationPreset) => void;
  closeDrawer: () => void;
}

const ApplicationContext = createContext<ApplicationContextValue | null>(null);

export function useApplicationDrawer() {
  const ctx = useContext(ApplicationContext);
  if (!ctx) {
    throw new Error("useApplicationDrawer must be used inside ApplicationProvider");
  }
  return ctx;
}

export function ApplicationProvider({ children }: { children: React.ReactNode }) {
  const [preset, setPreset] = useState<ApplicationPreset | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [audienceRole, setAudienceRole] = useState("Student / Young Professional");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const openDrawer = (nextPreset: ApplicationPreset) => {
    setPreset(nextPreset);
    setSubmittedRef(null);
    setNotes(nextPreset.summaryNote ?? "");
    if (nextPreset.type === "immersion") {
      setAudienceRole("College / Dean / Placement Cell");
    } else if (nextPreset.type === "partner") {
      setAudienceRole("Company / Brand / Partner");
    } else if (nextPreset.type === "chapter") {
      setAudienceRole("Community / Aspiring Chapter Lead");
    } else {
      setAudienceRole("Student / Young Professional");
    }
  };

  const closeDrawer = () => {
    setPreset(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`IU-2026-${randomDigits}`);
  };

  const handleCopyBrief = () => {
    if (!preset) return;
    const summary = [
      `InteractUp Nexus Request (${submittedRef ?? "Draft"})`,
      `Track: ${preset.title}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Organization/College: ${organization}`,
      `Role: ${audienceRole}`,
      `WhatsApp: ${whatsapp}`,
      notes ? `Details: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildMailtoHref = () => {
    if (!preset) return "mailto:connect@interactup.in";
    const subject = encodeURIComponent(`[InteractUp Nexus] ${preset.title} (${submittedRef ?? "Inquiry"})`);
    const body = encodeURIComponent(
      [
        `Reference: ${submittedRef ?? "Draft"}`,
        `Track: ${preset.title}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Organization / College: ${organization}`,
        `Role: ${audienceRole}`,
        `WhatsApp: ${whatsapp}`,
        notes ? `\nDetails:\n${notes}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:connect@interactup.in?subject=${subject}&body=${body}`;
  };

  return (
    <ApplicationContext.Provider value={{ openDrawer, closeDrawer }}>
      {children}
      <AnimatePresence>
        {preset && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-white/15 bg-[#0A1020] text-slate-100 shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-blue-300">
                    <Sparkles className="h-3 w-3" />
                    InteractUp Desk
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold text-white">
                    {preset.title}
                  </h2>
                  {preset.subtitle && (
                    <p className="mt-1 text-sm text-slate-400">{preset.subtitle}</p>
                  )}
                </div>
                <button
                  onClick={closeDrawer}
                  aria-label="Close application drawer"
                  className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-white/25 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {submittedRef ? (
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                    <div className="flex items-center gap-3 text-emerald-300">
                      <CheckCircle2 className="h-6 w-6 shrink-0" />
                      <div>
                        <p className="text-xs font-mono-code uppercase tracking-wider text-emerald-400">
                          Brief Registered · {submittedRef}
                        </p>
                        <h3 className="font-display text-lg font-bold text-white">
                          You&apos;re in the InteractUp queue
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Your details for <strong className="text-white">{preset.title}</strong> are
                      packaged cleanly. Copy your formatted brief or jump straight into the official
                      InteractUp WhatsApp community desk for rapid coordinator connect.
                    </p>

                    <div className="mt-5 flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                        {copied ? "Brief Copied to Clipboard" : "Copy Formatted Brief"}
                      </button>

                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/15 px-4 py-3 text-sm font-semibold text-blue-200 transition hover:bg-blue-500/25"
                      >
                        <Mail className="h-4 w-4" />
                        Dispatch Brief via Email
                      </a>

                      <a
                        href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                      >
                        Open Official WhatsApp Community
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Ananya Sharma"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-400"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                          WhatsApp Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                        I am applying / inquiring as
                      </label>
                      <select
                        value={audienceRole}
                        onChange={(e) => setAudienceRole(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0D1528] px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-400"
                      >
                        <option>Student / Young Professional</option>
                        <option>College / Dean / Placement Cell</option>
                        <option>Company / Brand / Partner</option>
                        <option>Community / Aspiring Chapter Lead</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                        College / Company / City *
                      </label>
                      <input
                        required
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g., Delhi University / Partner Brand / New Delhi"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                        Goals, Cohort Track, or Custom Brief
                      </label>
                      <textarea
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us what you'd like to build, explore, or co-host with InteractUp..."
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
                    >
                      Generate Official Request Brief
                    </button>
                  </form>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </ApplicationContext.Provider>
  );
}
