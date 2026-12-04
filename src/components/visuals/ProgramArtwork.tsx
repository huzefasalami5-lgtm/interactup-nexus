"use client";

import React from "react";

export function ProgramArtwork({ id }: { id: string }) {
  if (id === "university-immersion") {
    return (
      <svg
        viewBox="0 0 360 88"
        className="mt-4 h-20 w-full rounded-2xl border border-white/10 bg-[#060913]/80"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="immGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <path
          d="M 28 54 Q 100 18, 180 46 T 332 34"
          fill="none"
          stroke="url(#immGrad)"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
        {[
          { x: 28, y: 54, label: "DAY 1", color: "#F59E0B" },
          { x: 128, y: 34, label: "CORP", color: "#60A5FA" },
          { x: 232, y: 52, label: "CASE", color: "#38BDF8" },
          { x: 332, y: 34, label: "STAGE", color: "#10B981" },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="7" fill={n.color} fillOpacity="0.22" />
            <circle cx={n.x} cy={n.y} r="3.5" fill={n.color} />
            <text
              x={n.x}
              y={n.y + 19}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="8"
              fontFamily="monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "fluency-cohorts") {
    const bars = [18, 34, 24, 46, 58, 36, 62, 42, 54, 28, 48, 32, 44, 22];
    return (
      <svg
        viewBox="0 0 360 88"
        className="mt-4 h-20 w-full rounded-2xl border border-slate-200 bg-slate-50"
        aria-hidden="true"
      >
        {bars.map((h, i) => (
          <rect
            key={i}
            x={28 + i * 22}
            y={44 - h / 2}
            width="10"
            height={h}
            rx="5"
            fill={i % 3 === 0 ? "#2563EB" : i % 3 === 1 ? "#0EA5E9" : "#F59E0B"}
            fillOpacity="0.85"
          />
        ))}
      </svg>
    );
  }

  if (id === "casing-debate") {
    return (
      <svg
        viewBox="0 0 360 88"
        className="mt-4 h-20 w-full rounded-2xl border border-slate-200 bg-slate-50"
        aria-hidden="true"
      >
        <rect x="26" y="20" width="90" height="48" rx="10" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="71" y="48" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="700">
          SIGNAL
        </text>
        <path d="M 116 44 L 142 44" stroke="#94A3B8" strokeWidth="2" />
        <rect x="142" y="20" width="90" height="48" rx="10" fill="#FEF3C7" stroke="#FDE68A" />
        <text x="187" y="48" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">
          MECE CASE
        </text>
        <path d="M 232 44 L 258 44" stroke="#94A3B8" strokeWidth="2" />
        <rect x="258" y="20" width="76" height="48" rx="10" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="296" y="48" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">
          PODIUM
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 88"
      className="mt-4 h-20 w-full rounded-2xl border border-slate-200 bg-slate-50"
      aria-hidden="true"
    >
      <line x1="70" y1="44" x2="180" y2="24" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="70" y1="44" x2="180" y2="64" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="180" y1="24" x2="290" y2="44" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="180" y1="64" x2="290" y2="44" stroke="#CBD5E1" strokeWidth="1.5" />
      <circle cx="70" cy="44" r="14" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="180" cy="24" r="11" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <circle cx="180" cy="64" r="11" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" />
      <circle cx="290" cy="44" r="14" fill="#E0E7FF" stroke="#6366F1" strokeWidth="2" />
      <text x="70" y="47" textAnchor="middle" fill="#1E3A8A" fontSize="8" fontWeight="700">
        YOU
      </text>
      <text x="290" y="47" textAnchor="middle" fill="#312E81" fontSize="8" fontWeight="700">
        NET
      </text>
    </svg>
  );
}
