import React from "react";
import type { Project } from "../types";

interface ProjectVisualProps {
  project: Pick<Project, "id" | "title" | "category" | "techStack">;
  variant?: "card" | "banner";
  isLight?: boolean;
}

type Motif = "mesh" | "command" | "ai" | "matrix" | "network" | "security" | "data" | "ledger" | "code";

function resolveMotif(project: Pick<Project, "title" | "category">): Motif {
  const t = project.title.toLowerCase();
  const c = project.category.toLowerCase();

  if (t.includes("shivi") && !t.includes("ai")) return "mesh";
  if (t.includes("ncc") || t.includes("cmas") || t.includes("academic") || t.includes("portal")) return "command";
  if (t.includes("biotrack") || t.includes("cell") || t.includes("movie")) return "matrix";
  if (t.includes("bsnl") || t.includes("gpon") || t.includes("ospf") || t.includes("network") || c.includes("network")) return "network";
  if (t.includes("vogo") || t.includes("cisco sdsi") || t.includes("aws") || c.includes("cyber") || c.includes("security")) return "security";
  if (t.includes("ledger") || t.includes("estate") || t.includes("shortener") || t.includes("expense")) return "ledger";
  if (c.includes("data") || t.includes("analytics") || t.includes("eda")) return "data";
  if (c.includes("ai") || t.includes("llm") || t.includes("notes") || t.includes("pravraha") || t.includes("shivi ai")) return "ai";
  return "code";
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Cohesive, deterministic architectural preview graphic for every project card and modal banner.
 * Replaces off-topic or duplicated stock photos with zero-latency domain-accurate schematics.
 */
export default function ProjectVisual({ project, variant = "card", isLight = false }: ProjectVisualProps) {
  const motif = resolveMotif(project);
  const seed = hashSeed(project.id + project.title);
  const offsetA = (seed % 26) - 13;
  const offsetB = ((seed >> 4) % 18) - 9;

  const bg = isLight
    ? "from-[#e9eff8] via-[#f4f7fc] to-[#dde7f6]"
    : "from-[#0a1428] via-[#060d1b] to-[#04070f]";
  const gridStroke = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(148, 163, 184, 0.09)";
  const accent = isLight ? "#1e3a8a" : "#bae6fd";
  const accentSoft = isLight ? "rgba(30, 58, 138, 0.22)" : "rgba(147, 197, 253, 0.28)";
  const nodeFill = isLight ? "#0f172a" : "#e2e8f0";
  const mutedLine = isLight ? "rgba(30, 41, 59, 0.25)" : "rgba(148, 163, 184, 0.22)";

  const idLabel = project.id.toUpperCase();
  const isBanner = variant === "banner";

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${bg}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <pattern id={`grid-${project.id}-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={gridStroke} strokeWidth="1" />
          </pattern>
          <radialGradient id={`glow-${project.id}-${variant}`} cx="62%" cy="42%" r="60%">
            <stop offset="0%" stopColor={accent} stopOpacity={isLight ? 0.14 : 0.18} />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="320" height="200" fill={`url(#grid-${project.id}-${variant})`} />
        <rect width="320" height="200" fill={`url(#glow-${project.id}-${variant})`} />

        {motif === "mesh" && (
          <g>
            <path d={`M 58,${120 + offsetB} L 122,${74 + offsetB} L 194,${108 - offsetB} L 262,${62 + offsetB} M 122,${74 + offsetB} L 154,${152} L 236,${144 + offsetB} L 194,${108 - offsetB}`} stroke={accentSoft} strokeWidth="1.5" fill="none" />
            <circle cx={122} cy={74 + offsetB} r="24" fill="none" stroke={accent} strokeOpacity="0.24" strokeDasharray="4 4" />
            <circle cx={194} cy={108 - offsetB} r="36" fill="none" stroke={accent} strokeOpacity="0.16" strokeDasharray="3 5" />
            {[
              [58, 120 + offsetB],
              [122, 74 + offsetB],
              [194, 108 - offsetB],
              [262, 62 + offsetB],
              [154, 152],
              [236, 144 + offsetB],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={i === 2 ? 5.5 : 4} fill={i === 2 ? accent : nodeFill} />
            ))}
          </g>
        )}

        {motif === "command" && (
          <g>
            <rect x="42" y="34" width="236" height="132" rx="10" fill="none" stroke={mutedLine} strokeWidth="1.2" />
            <line x1="42" y1="60" x2="278" y2="60" stroke={mutedLine} strokeWidth="1" />
            <rect x="58" y="44" width="44" height="6" rx="3" fill={accent} fillOpacity="0.6" />
            <rect x="58" y="76" width="66" height="72" rx="6" fill={accentSoft} fillOpacity="0.35" stroke={mutedLine} />
            <rect x="136" y="76" width="126" height="22" rx="5" fill={accentSoft} fillOpacity="0.25" />
            <rect x="136" y="106" width="126" height="12" rx="4" fill={mutedLine} />
            <rect x="136" y="124" width="96" height="12" rx="4" fill={mutedLine} />
            <rect x="136" y="142" width="112" height="6" rx="3" fill={accent} fillOpacity="0.55" />
          </g>
        )}

        {motif === "ai" && (
          <g>
            <circle cx={160 + offsetA * 0.4} cy="100" r="46" fill="none" stroke={accent} strokeOpacity="0.2" />
            <circle cx={160 + offsetA * 0.4} cy="100" r="28" fill="none" stroke={accent} strokeOpacity="0.4" strokeDasharray="5 4" />
            <circle cx={160 + offsetA * 0.4} cy="100" r="9" fill={accent} fillOpacity="0.9" />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x = 160 + offsetA * 0.4 + Math.cos(rad) * 72;
              const y = 100 + Math.sin(rad) * 52;
              return (
                <g key={deg}>
                  <line x1={160 + offsetA * 0.4} y1="100" x2={x} y2={y} stroke={accentSoft} strokeWidth="1.2" />
                  <circle cx={x} cy={y} r="4" fill={nodeFill} />
                </g>
              );
            })}
          </g>
        )}

        {motif === "matrix" && (
          <g>
            <path d={`M 38,${138 + offsetB} C 92,${62 - offsetB}, 148,${144 + offsetB}, 212,${72 - offsetB} S 276,${92}, 288,${56}`} fill="none" stroke={accent} strokeWidth="2" strokeOpacity="0.8" />
            <path d={`M 42,${156} C 110,${112 + offsetB}, 178,${78 - offsetB}, 276,${124}`} fill="none" stroke={mutedLine} strokeWidth="1.5" strokeDasharray="4 4" />
            {[
              [62, 108 + offsetB],
              [122, 100],
              [184, 108 - offsetB],
              [248, 72 + offsetB],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="9" fill={accent} fillOpacity="0.16" />
                <circle cx={cx} cy={cy} r="3.5" fill={accent} />
              </g>
            ))}
          </g>
        )}

        {motif === "network" && (
          <g>
            <rect x="134" y="34" width="52" height="24" rx="6" fill={accentSoft} stroke={accent} strokeOpacity="0.6" />
            {[74, 160, 246].map((x) => (
              <g key={x}>
                <line x1="160" y1="58" x2={x} y2="104" stroke={accentSoft} strokeWidth="1.5" />
                <rect x={x - 24} y="104" width="48" height="20" rx="5" fill="none" stroke={mutedLine} strokeWidth="1.4" />
                <line x1={x} y1="124" x2={x - 18} y2="156" stroke={mutedLine} strokeWidth="1.2" />
                <line x1={x} y1="124" x2={x + 18} y2="156" stroke={mutedLine} strokeWidth="1.2" />
                <circle cx={x - 18} cy="156" r="3.5" fill={nodeFill} />
                <circle cx={x + 18} cy="156" r="3.5" fill={nodeFill} />
              </g>
            ))}
          </g>
        )}

        {motif === "security" && (
          <g>
            <path d="M 160,34 L 222,56 L 214,114 C 206,144 184,160 160,170 C 136,160 114,144 106,114 L 98,56 Z" fill={accentSoft} fillOpacity="0.22" stroke={accent} strokeWidth="1.6" strokeOpacity="0.7" />
            <path d="M 160,54 L 202,69 L 196,109 C 190,130 176,142 160,150 C 144,142 130,130 124,109 L 118,69 Z" fill="none" stroke={mutedLine} strokeDasharray="3 4" />
            <rect x="148" y="96" width="24" height="20" rx="4" fill={accent} fillOpacity="0.85" />
            <path d="M 153,96 V 89 A 7,7 0 0 1 167,89 V 96" fill="none" stroke={accent} strokeWidth="2.5" />
          </g>
        )}

        {motif === "data" && (
          <g>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const barH = 26 + (((seed + i * 29) % 72));
              const x = 58 + i * 32;
              return (
                <rect
                  key={i}
                  x={x}
                  y={162 - barH}
                  width="18"
                  height={barH}
                  rx="4"
                  fill={i === 4 || i === 5 ? accent : accentSoft}
                  fillOpacity={i === 4 || i === 5 ? 0.85 : 0.45}
                />
              );
            })}
            <line x1="44" y1="162" x2="278" y2="162" stroke={mutedLine} strokeWidth="1.4" />
          </g>
        )}

        {motif === "ledger" && (
          <g>
            {[0, 1, 2, 3].map((row) => (
              <g key={row} transform={`translate(46, ${42 + row * 31})`}>
                <rect width="228" height="22" rx="6" fill={row === 1 ? accentSoft : mutedLine} fillOpacity={row === 1 ? 0.36 : 0.22} stroke={mutedLine} />
                <circle cx="14" cy="11" r="3.5" fill={row === 1 ? accent : nodeFill} />
                <rect x="28" y="8" width={82 + ((seed + row * 19) % 36)} height="6" rx="3" fill={nodeFill} fillOpacity="0.45" />
                <rect x="184" y="8" width="32" height="6" rx="3" fill={accent} fillOpacity={row === 1 ? 0.9 : 0.45} />
              </g>
            ))}
          </g>
        )}

        {motif === "code" && (
          <g>
            <rect x="44" y="34" width="232" height="132" rx="10" fill={accentSoft} fillOpacity="0.14" stroke={mutedLine} />
            <circle cx="62" cy="50" r="3" fill={mutedLine} />
            <circle cx="74" cy="50" r="3" fill={mutedLine} />
            <circle cx="86" cy="50" r="3" fill={mutedLine} />
            {[0, 1, 2, 3, 4].map((line) => (
              <rect
                key={line}
                x={62 + (line === 1 || line === 2 ? 16 : 0)}
                y={72 + line * 17}
                width={64 + (((seed + line * 37) % 110))}
                height="6"
                rx="3"
                fill={line === 0 || line === 3 ? accent : nodeFill}
                fillOpacity={line === 0 || line === 3 ? 0.72 : 0.35}
              />
            ))}
          </g>
        )}
      </svg>

      {!isBanner && (
        <div
          className={`pointer-events-none absolute top-2.5 left-2.5 rounded-md border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider backdrop-blur-md ${
            isLight
              ? "border-slate-300/80 bg-white/75 text-slate-700"
              : "border-white/12 bg-[#04070d]/70 text-slate-300"
          }`}
        >
          {idLabel}
        </div>
      )}
    </div>
  );
}
