"use client";

import React, { useMemo, useState } from "react";
import { IMMERSION_MODULES } from "@/data/programs";
import { useApplicationDrawer } from "@/components/interactive/ApplicationDrawer";
import {
  CalendarDays,
  Check,
  Sparkles,
  Building2,
  FileText,
  ArrowRight,
  Printer,
} from "lucide-react";

const TRACK_DURATIONS = [
  { days: 2, label: "2-Day Core Track", maxModules: 2, focus: "High-intensity Delhi Leadership Sprint" },
  { days: 4, label: "4-Day Signature", maxModules: 4, focus: "Balanced Casing, Stage & Corporate Visits" },
  { days: 7, label: "7-Day Full Immersion", maxModules: 6, focus: "Complete Delhi Circuit, Buildathon & Placement" },
];

export function ImmersionBuilder() {
  const [selectedDays, setSelectedDays] = useState<number>(4);
  const [cohortSize, setCohortSize] = useState<number>(45);
  const [discipline, setDiscipline] = useState<string>("Management & Commerce");
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([
    "spotlight-stage",
    "market-casing",
    "corporate-visits",
    "placement-clinic",
  ]);
  const { openDrawer } = useApplicationDrawer();

  const currentTrack =
    TRACK_DURATIONS.find((t) => t.days === selectedDays) ?? TRACK_DURATIONS[1];

  const handleDurationChange = (days: number, maxModules: number) => {
    setSelectedDays(days);
    if (selectedModuleIds.length > maxModules) {
      setSelectedModuleIds(selectedModuleIds.slice(0, maxModules));
    } else if (days === 7 && selectedModuleIds.length < IMMERSION_MODULES.length) {
      setSelectedModuleIds(IMMERSION_MODULES.map((m) => m.id));
    }
  };

  const toggleModule = (id: string) => {
    if (selectedModuleIds.includes(id)) {
      if (selectedModuleIds.length <= 1) return;
      setSelectedModuleIds(selectedModuleIds.filter((m) => m !== id));
    } else {
      if (selectedModuleIds.length >= currentTrack.maxModules) {
        setSelectedModuleIds([...selectedModuleIds.slice(1), id]);
      } else {
        setSelectedModuleIds([...selectedModuleIds, id]);
      }
    }
  };

  const selectedModules = useMemo(
    () => IMMERSION_MODULES.filter((m) => selectedModuleIds.includes(m.id)),
    [selectedModuleIds]
  );

  const handleRequestProposal = () => {
    const summaryNote = [
      `Track: ${currentTrack.label} (${selectedDays} Days in New Delhi)`,
      `Discipline: ${discipline}`,
      `Estimated Delegation Size: ${cohortSize} students`,
      `Selected Modules (${selectedModules.length}): ${selectedModules
        .map((m) => m.title)
        .join(" | ")}`,
    ].join("\n");

    openDrawer({
      type: "immersion",
      title: `University Immersion Proposal (${selectedDays}-Day Track)`,
      subtitle: `${discipline} · ~${cohortSize} Students`,
      summaryNote,
    });
  };

  const openPrintableDossier = () => {
    const win = window.open("", "_blank", "width=900,height=1050");
    if (!win) return;
    const rowsHtml = selectedModules
      .map(
        (m, idx) => `
        <tr>
          <td style="padding:12px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#1d4ed8;">Day ${idx + 1}</td>
          <td style="padding:12px;border-bottom:1px solid #e2e8f0;">
            <div style="font-weight:700;color:#0f172a;">${m.title}</div>
            <div style="font-size:12px;color:#475569;margin-top:4px;">${m.summary}</div>
          </td>
          <td style="padding:12px;border-bottom:1px solid #e2e8f0;font-size:12px;color:#0f172a;">${m.deliverable}</td>
        </tr>`
      )
      .join("");

    win.document.write(`<!doctype html>
<html>
<head>
  <title>InteractUp Institutional Immersion Proposal (${selectedDays}-Day Track)</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; padding: 40px; max-width: 820px; margin: 0 auto; }
    .badge { display: inline-block; background: #eff6ff; color: #1d4ed8; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }
    h1 { font-size: 28px; margin: 12px 0 6px; }
    .meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 24px 0; background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 12px; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; padding: 10px 12px; border-bottom: 2px solid #0f172a; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body>
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <span class="badge">InteractUp · Registered National Youth NGO</span>
    <button class="no-print" onclick="window.print()" style="background:#0f172a;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;">Print / Save as PDF</button>
  </div>
  <h1>New Delhi University Immersion Proposal</h1>
  <p style="color:#475569;margin-top:0;">Prepared for Deans, IQAC Heads, and Placement Cells · Modular Experiential Curriculum</p>
  <div class="meta">
    <div><div style="font-size:11px;color:#64748b;">DURATION</div><div style="font-weight:700;font-size:16px;">${selectedDays} Days (${currentTrack.label})</div></div>
    <div><div style="font-size:11px;color:#64748b;">FACULTY / DISCIPLINE</div><div style="font-weight:700;font-size:16px;">${discipline}</div></div>
    <div><div style="font-size:11px;color:#64748b;">DELEGATION SIZE</div><div style="font-weight:700;font-size:16px;">~${cohortSize} Students</div></div>
  </div>
  <table>
    <thead>
      <tr><th>Schedule</th><th>Experiential Module</th><th>Observable Outcome</th></tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>
  <div style="margin-top:28px;padding:16px;background:#fefce8;border:1px solid #fde047;border-radius:12px;font-size:13px;">
    <strong>IQAC &amp; Placement Alignment:</strong> Every delegate receives behavioral feedback, Spotlight Arena scoring, and an official InteractUp completion credential. Official community &amp; coordinator connect: <strong>interactup.in</strong>
  </div>
</body>
</html>`);
    win.document.close();
  };

  return (
    <section
      id="immersion-builder"
      className="relative border-y border-[#E4E2DC] bg-[#F8F7F4] py-20 text-slate-900 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-amber-800">
            <Building2 className="h-3.5 w-3.5" />
            Interactive Institutional Configurator
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
            Build Your 2–7 Day New Delhi Immersion
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Designed for Deans, IQAC heads, Placement Cells, and student delegations. Pick your
            track length, discipline, and experiential modules to preview or export a PDF dossier.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Duration */}
            <div className="rounded-3xl border border-[#E4E2DC] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-500">
                  1 · Select Duration
                </span>
                <span className="text-xs font-semibold text-blue-700">
                  Up to {currentTrack.maxModules} modules
                </span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TRACK_DURATIONS.map((track) => {
                  const active = track.days === selectedDays;
                  return (
                    <button
                      key={track.days}
                      type="button"
                      onClick={() => handleDurationChange(track.days, track.maxModules)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600/20"
                          : "border-slate-200 bg-slate-50/70 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-extrabold text-slate-950">
                          {track.days} Days
                        </span>
                        <CalendarDays
                          className={`h-4 w-4 ${active ? "text-blue-600" : "text-slate-400"}`}
                        />
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-600">{track.focus}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Cohort Profile */}
            <div className="grid grid-cols-1 gap-4 rounded-3xl border border-[#E4E2DC] bg-white p-6 shadow-sm sm:grid-cols-2">
              <div>
                <label className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-500">
                  2 · Faculty / Discipline
                </label>
                <select
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-600"
                >
                  <option>Management & Commerce</option>
                  <option>Engineering & Applied Tech</option>
                  <option>Law & Public Policy</option>
                  <option>Liberal Arts & Humanities</option>
                  <option>Interdisciplinary Delegation</option>
                </select>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-500">
                    3 · Delegation Size
                  </label>
                  <span className="font-mono-code text-sm font-bold text-blue-700">
                    {cohortSize} students
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={120}
                  step={5}
                  value={cohortSize}
                  onChange={(e) => setCohortSize(Number(e.target.value))}
                  className="mt-4 w-full accent-blue-600"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                  <span>15 (Boutique)</span>
                  <span>120 (Full Batch)</span>
                </div>
              </div>
            </div>

            {/* Step 3: Modules */}
            <div className="rounded-3xl border border-[#E4E2DC] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-500">
                  4 · Choose Experiential Modules ({selectedModules.length}/{currentTrack.maxModules})
                </span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {IMMERSION_MODULES.map((mod) => {
                  const chosen = selectedModuleIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                        chosen
                          ? "border-slate-950 bg-slate-950 text-white shadow-md"
                          : "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase ${
                              chosen
                                ? "bg-amber-400/20 text-amber-300"
                                : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {mod.category}
                          </span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              chosen
                                ? "border-emerald-400 bg-emerald-400 text-slate-950"
                                : "border-slate-300"
                            }`}
                          >
                            {chosen && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-sm font-bold">{mod.title}</h3>
                        <p
                          className={`mt-1 text-xs leading-relaxed ${
                            chosen ? "text-slate-300" : "text-slate-600"
                          }`}
                        >
                          {mod.summary}
                        </p>
                      </div>
                      <div
                        className={`mt-3 border-t pt-2 font-mono-code text-[10px] ${
                          chosen ? "border-white/15 text-blue-300" : "border-slate-200 text-slate-500"
                        }`}
                      >
                        Output: {mod.deliverable}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Itinerary Blueprint */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-slate-800 bg-[#0A1020] p-6 text-white shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-amber-400">
                    Live Immersion Blueprint
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    {selectedDays}-Day New Delhi Circuit
                  </h3>
                </div>
                <Sparkles className="h-5 w-5 text-amber-400" />
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-slate-300">
                  {discipline}
                </span>
                <span className="rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 font-mono-code text-blue-300">
                  ~{cohortSize} Delegates
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {selectedModules.map((mod, index) => (
                  <div
                    key={mod.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code text-[11px] font-bold text-amber-300">
                        DAY {index + 1}
                      </span>
                      <span className="text-[11px] text-slate-400">{mod.category}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">{mod.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Deliverable: {mod.deliverable}
                    </p>
                  </div>
                ))}
                {selectedDays > selectedModules.length && (
                  <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-3.5 text-xs text-slate-400">
                    <span className="font-mono-code font-bold text-emerald-400">
                      DAY {selectedModules.length + 1}–{selectedDays}:
                    </span>{" "}
                    Deep-dive debriefs, team synthesis, and International Youth / Spotlight
                    certification ceremony.
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={handleRequestProposal}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
                >
                  <FileText className="h-4 w-4" />
                  Send Custom Proposal to Coordinator
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={openPrintableDossier}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-slate-200 transition hover:bg-white/10"
                >
                  <Printer className="h-4 w-4 text-blue-400" />
                  Export Printable Institutional Dossier (PDF)
                </button>
              </div>
              <p className="mt-3 text-center text-[11px] text-slate-400">
                Includes IQAC-aligned learning outcomes &amp; customizable logistics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
