import React, { useState, useMemo, useRef, useEffect, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  AlertTriangle,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronRight,
  Cloud,
  Code,
  Copy,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Layout,
  Network,
  RefreshCw,
  Search,
  Shield,
  Sliders,
  Sparkles,
  Terminal,
  TrendingUp,
  X,
} from "lucide-react";
import { PLANETS_DATA } from "../data";
import {
  EVALUATION_CRITERIA_DATA,
  SELECTION_MATRIX_DATA,
  SKILL_CATEGORIES_DATA,
  SPEC_TEMPLATE_MARKDOWN,
  TECH_STACKS_DATA,
  type ProjectIdea,
} from "../skillHubData";
import type { Planet } from "../types";
import MarkdownContent from "./MarkdownContent";

const DOMAIN_ORDER: Array<Planet["domain"]> = [
  "Frontend & Full-Stack",
  "AI & Data Science",
  "Security & Networking",
  "Infrastructure & Cloud",
];

function getCatIcon(name: string) {
  switch (name) {
    case "Layers": return <Layers className="h-4 w-4" />;
    case "Cpu": return <Cpu className="h-4 w-4" />;
    case "Shield": return <Shield className="h-4 w-4" />;
    case "Activity": return <Activity className="h-4 w-4" />;
    case "Code": return <Code className="h-4 w-4" />;
    case "Cloud": return <Cloud className="h-4 w-4" />;
    case "TrendingUp": return <TrendingUp className="h-4 w-4" />;
    case "Sliders": return <Sliders className="h-4 w-4" />;
    default: return <BookOpen className="h-4 w-4" />;
  }
}

const RADAR_LABELS: Record<string, string> = {
  "p-react": "React & TS",
  "p-node": "Node.js",
  "p-ai": "Applied AI",
  "p-python": "Python",
  "p-networking": "Networking",
  "p-cybersecurity": "Security",
  "p-docker": "Docker & CI",
  "p-databases": "Databases",
};

function plural(count: number, singular: string, pluralWord = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : pluralWord}`;
}

const RadarChart = memo(function RadarChart({
  skills,
  selectedId,
  onSelect,
}: {
  skills: Planet[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 104;

  const { polygon, points, mean } = useMemo(() => {
    const step = (2 * Math.PI) / Math.max(1, skills.length);
    const pointAt = (i: number, val: number) => {
      const a = step * i - Math.PI / 2;
      const r = (val / 100) * maxR;
      return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    };
    const pts = skills.map((s, i) => ({
      skill: s,
      valuePoint: pointAt(i, s.proficiency),
      endPoint: pointAt(i, 100),
      labelPoint: pointAt(i, 128),
    }));
    const avg = Math.round(skills.reduce((acc, s) => acc + s.proficiency, 0) / Math.max(1, skills.length));
    return {
      polygon: pts.map((p) => `${p.valuePoint.x.toFixed(1)},${p.valuePoint.y.toFixed(1)}`).join(" "),
      points: pts,
      mean: avg,
    };
  }, [skills]);

  return (
    <svg
      viewBox="-34 -14 388 348"
      className="mx-auto aspect-square w-full max-w-[380px]"
      role="img"
      aria-label="Skills proficiency radar chart"
    >
      {[20, 40, 60, 80, 100].map((lvl) => (
        <circle
          key={lvl}
          cx={cx}
          cy={cy}
          r={(lvl / 100) * maxR}
          fill="none"
          stroke="rgba(148,163,184,0.16)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      ))}

      {points.map(({ skill, endPoint, labelPoint }) => {
        const selected = skill.id === selectedId;
        const shortLabel = RADAR_LABELS[skill.id] ?? skill.name.replace(/,.*$/, "");
        return (
          <g key={skill.id}>
            <line x1={cx} y1={cy} x2={endPoint.x} y2={endPoint.y} stroke="rgba(148,163,184,0.14)" strokeWidth="1" />
            <text
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor="middle"
              dominantBaseline="middle"
              onClick={() => onSelect(skill.id)}
              className={`cursor-pointer font-mono text-[9.5px] font-semibold uppercase ${selected ? "fill-white" : "fill-slate-300"}`}
            >
              {shortLabel}
            </text>
          </g>
        );
      })}

      <polygon points={polygon} fill="rgba(147,197,253,0.18)" stroke="#dce8ff" strokeWidth="2" strokeLinejoin="round" />

      {points.map(({ skill, valuePoint }) => {
        const selected = skill.id === selectedId;
        return (
          <circle
            key={`dot-${skill.id}`}
            cx={valuePoint.x}
            cy={valuePoint.y}
            r={selected ? 6.5 : 4.5}
            fill={selected ? "#ffffff" : "#93c5fd"}
            stroke="#04070d"
            strokeWidth="1.5"
            onClick={() => onSelect(skill.id)}
            className="cursor-pointer"
          />
        );
      })}

      <text x={cx} y={cy - 6} textAnchor="middle" className="fill-slate-400 font-mono text-[8px] uppercase tracking-widest">
        AVG
      </text>
      <text x={cx} y={cy + 9} textAnchor="middle" className="fill-white font-mono text-sm font-bold">
        {mean}%
      </text>
    </svg>
  );
});

export default function SkillHubPanel() {
  const [mode, setMode] = useState<"matrix" | "catalog">("matrix");
  const [matrixView, setMatrixView] = useState<"grid" | "radar">("grid");
  const [selectedSkillId, setSelectedSkillId] = useState<string>(PLANETS_DATA[0]?.id ?? "");

  const [catalogSubTab, setCatalogSubTab] = useState<"ideas" | "stacks" | "matrix" | "criteria">("ideas");
  const [selectedCategory, setSelectedCategory] = useState<string>("fullstack");
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("ALL");
  const [selectedIdea, setSelectedIdea] = useState<ProjectIdea | null>(null);
  const [matrixDifficulty, setMatrixDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");

  const [compiledSpec, setCompiledSpec] = useState("");
  const [specFallback, setSpecFallback] = useState(false);
  const [specError, setSpecError] = useState<string | null>(null);
  const [isCompiling, setIsCompiling] = useState(false);
  const [copiedSpec, setCopiedSpec] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const selectedSkill = PLANETS_DATA.find((s) => s.id === selectedSkillId) ?? PLANETS_DATA[0]!;

  const allIdeas = useMemo(
    () =>
      SKILL_CATEGORIES_DATA.flatMap((cat) =>
        cat.ideas.map((idea) => ({ ...idea, catId: cat.id, catName: cat.name }))
      ),
    []
  );

  const currentCat = SKILL_CATEGORIES_DATA.find((c) => c.id === selectedCategory);
  const filteredIdeas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = q
      ? allIdeas.filter(
          (i) =>
            i.title.toLowerCase().includes(q) ||
            i.desc.toLowerCase().includes(q) ||
            i.catName.toLowerCase().includes(q)
        )
      : (currentCat?.ideas ?? []).map((i) => ({ ...i, catId: selectedCategory, catName: currentCat?.name ?? "" }));
    return base.filter((i) => difficultyFilter === "ALL" || i.difficulty === difficultyFilter);
  }, [allIdeas, currentCat, difficultyFilter, searchQuery, selectedCategory]);

  const handleCompileIdea = async () => {
    if (!selectedIdea || isCompiling) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    setIsCompiling(true);
    setCompiledSpec("");
    setSpecError(null);
    setSpecFallback(false);

    try {
      const response = await fetch("/api/generate-spec", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: selectedIdea.title,
          desc: selectedIdea.desc,
          difficulty: selectedIdea.difficulty,
        }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => ({}))) as {
        spec?: string;
        fallback?: boolean;
        error?: string;
      };
      if (!response.ok || !data.spec) {
        throw new Error(data.error || `Failed to compile spec (${response.status}).`);
      }
      setCompiledSpec(data.spec);
      setSpecFallback(Boolean(data.fallback));
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setSpecError("Request timed out. Please try again.");
      } else {
        setSpecError(err instanceof Error ? err.message : "Unable to compile specification.");
      }
    } finally {
      clearTimeout(timeoutId);
      if (abortRef.current === controller) setIsCompiling(false);
    }
  };

  const handleCopySpec = async () => {
    if (!compiledSpec || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(compiledSpec);
      setCopiedSpec(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedSpec(false), 1800);
    } catch {
      setCopiedSpec(false);
    }
  };

  return (
    <div id="skills-hub-panel" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
            Capabilities &amp; Architecture
          </span>
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
            Skills Matrix &amp; Blueprint Catalog
          </h2>
          <p className="max-w-2xl text-[15px] leading-[1.6] text-slate-300/85">
            Core technologies mapped directly to Ravi’s repositories and verified credentials,
            plus the full engineering project idea catalog and specification compiler.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#070d19]/85 p-1">
          <button
            type="button"
            onClick={() => setMode("matrix")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition ${
              mode === "matrix" ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
            }`}
          >
            <Network className="h-3.5 w-3.5" /> Skills Matrix
          </button>
          <button
            type="button"
            onClick={() => setMode("catalog")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition ${
              mode === "catalog" ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" /> Blueprint Catalog
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === "matrix" ? (
          <motion.div
            key="skills-matrix"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Domain pills */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DOMAIN_ORDER.map((domain) => {
                const items = PLANETS_DATA.filter((p) => p.domain === domain);
                return (
                  <div key={domain} className="rounded-2xl border border-white/10 bg-[#070d19]/75 p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-200">
                      {domain}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedSkillId(item.id)}
                          className={`cursor-pointer rounded-lg border px-2 py-1 font-mono text-[10px] transition ${
                            selectedSkillId === item.id
                              ? "border-white bg-white font-semibold text-[#04070d]"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:text-white"
                          }`}
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              <div className="flex rounded-xl border border-white/10 bg-[#070d19]/85 p-1">
                <button
                  type="button"
                  onClick={() => setMatrixView("grid")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    matrixView === "grid" ? "bg-white font-semibold text-[#04070d]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Layout className="h-3.5 w-3.5" /> Grid
                </button>
                <button
                  type="button"
                  onClick={() => setMatrixView("radar")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    matrixView === "radar" ? "bg-white font-semibold text-[#04070d]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Network className="h-3.5 w-3.5" /> Radar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                {matrixView === "grid" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {PLANETS_DATA.map((skill) => {
                      const active = skill.id === selectedSkillId;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => setSelectedSkillId(skill.id)}
                          className={`rounded-2xl border p-5 text-left transition cursor-pointer ${
                            active
                              ? "border-sky-200/50 bg-[#0e1b33]"
                              : "border-white/10 bg-[#070d19]/80 hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-display text-base font-bold text-white">{skill.name}</h3>
                              <span className="mt-0.5 block font-mono text-[10px] text-slate-400">{skill.level}</span>
                            </div>
                            <span className="font-mono text-xs font-bold text-sky-200 tabular-nums">
                              {skill.proficiency}%
                            </span>
                          </div>
                          <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div className="h-full rounded-full bg-gradient-to-r from-sky-200 to-blue-400" style={{ width: `${skill.proficiency}%` }} />
                          </div>
                          <div className="mt-3 flex gap-4 font-mono text-[10px] text-slate-300/80">
                            <span>{plural(skill.projects.length, "project")}</span>
                            <span>{plural(skill.certs.length, "cert")}</span>
                            <span>{plural(skill.repositories.length, "repo")}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex min-h-[380px] items-center justify-center rounded-3xl border border-white/10 bg-[#070d19]/85 p-6">
                    <RadarChart skills={PLANETS_DATA} selectedId={selectedSkillId} onSelect={setSelectedSkillId} />
                  </div>
                )}
              </div>

              {/* Detail panel */}
              <div className="space-y-5 rounded-3xl border border-white/10 bg-[#081020]/90 p-6 lg:col-span-5">
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-sky-200">
                      {selectedSkill.domain}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">{selectedSkill.name}</h3>
                  </div>
                  <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs font-bold text-white tabular-nums">
                    {selectedSkill.proficiency}%
                  </span>
                </div>

                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    <Briefcase className="h-3.5 w-3.5 text-sky-200" /> Applied Experience
                  </p>
                  <p className="text-xs leading-relaxed text-slate-300">{selectedSkill.experience}</p>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    <Code className="h-3.5 w-3.5 text-sky-200" /> Related Projects
                  </p>
                  {selectedSkill.projects.map((p) => (
                    <div key={p} className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-2.5 text-xs text-slate-200">
                      <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-200" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    <GitBranch className="h-3.5 w-3.5 text-sky-200" /> GitHub Repositories
                  </p>
                  {selectedSkill.repositories.map((repo) => (
                    <a
                      key={repo}
                      href={`https://github.com/${repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#04070d]/70 p-2.5 font-mono text-[11px] text-slate-200 transition hover:border-sky-200/40 hover:text-white"
                    >
                      <span className="truncate">{repo}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </a>
                  ))}
                </div>

                {selectedSkill.certs.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <Award className="h-3.5 w-3.5 text-sky-200" /> Verified Credentials
                    </p>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {selectedSkill.certs.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-200" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="font-mono text-[10px] text-slate-500">
                  Proficiency percentages are self-assessed relative indicators across active coursework and projects.
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="blueprint-catalog"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="scrollbar-none flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-[#070d19]/85 p-1 sm:flex-wrap sm:overflow-visible">
              {[
                { id: "ideas" as const, label: "Idea Catalog", icon: BookOpen },
                { id: "stacks" as const, label: "Tech Stacks", icon: Layers },
                { id: "matrix" as const, label: "Selection Matrix", icon: Sliders },
                { id: "criteria" as const, label: "Grading Criteria", icon: Award },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCatalogSubTab(t.id)}
                    className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 font-mono text-xs transition ${
                      catalogSubTab === t.id ? "bg-white font-semibold text-[#04070d]" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" /> {t.label}
                  </button>
                );
              })}
            </div>

            {catalogSubTab === "ideas" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-4">
                  <div className="space-y-3 rounded-2xl border border-white/10 bg-[#070d19]/80 p-4">
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search project ideas..."
                        aria-label="Search project ideas"
                        className="w-full rounded-xl border border-white/10 bg-[#04070d] py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-sky-200/40 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-4 gap-1 rounded-xl border border-white/10 bg-[#04070d] p-1">
                      {["ALL", "Beginner", "Intermediate", "Advanced"].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setDifficultyFilter(lvl)}
                          className={`cursor-pointer rounded-lg py-1 font-mono text-[9px] transition ${
                            difficultyFilter === lvl ? "bg-white font-semibold text-[#04070d]" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {!searchQuery.trim() && (
                    <div className="space-y-1.5 rounded-2xl border border-white/10 bg-[#070d19]/80 p-3">
                      {SKILL_CATEGORIES_DATA.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat.id);
                            setSelectedIdea(null);
                            setCompiledSpec("");
                            setSpecError(null);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 text-left text-xs transition ${
                            selectedCategory === cat.id
                              ? "border-sky-200/45 bg-[#0f1d36] text-white"
                              : "border-transparent text-slate-300 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {getCatIcon(cat.icon)}
                            <span className="truncate font-medium">{cat.name}</span>
                          </span>
                          <span className="font-mono text-[10px] text-slate-400">{cat.ideas.length}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3 rounded-2xl border border-white/10 bg-[#070d19]/80 p-5 lg:col-span-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Ideas ({filteredIdeas.length})
                  </p>
                  <div className="max-h-[460px] space-y-2 overflow-y-auto pr-1">
                    {filteredIdeas.length === 0 ? (
                      <div className="py-12 text-center font-mono text-xs text-slate-400">
                        <AlertTriangle className="mx-auto mb-2 h-5 w-5 text-slate-500" />
                        No ideas match this filter.
                      </div>
                    ) : (
                      filteredIdeas.map((idea) => (
                        <button
                          key={idea.id}
                          type="button"
                          onClick={() => {
                            setSelectedIdea(idea);
                            setCompiledSpec("");
                            setSpecError(null);
                          }}
                          className={`w-full cursor-pointer rounded-xl border p-3 text-left transition ${
                            selectedIdea?.id === idea.id
                              ? "border-sky-200/50 bg-[#0f1d36] text-white"
                              : "border-white/10 bg-[#04070d]/60 text-slate-300 hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-white">{idea.title}</span>
                            <span className="shrink-0 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-sky-200">
                              {idea.difficulty}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">{idea.desc}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>

                <div className="flex min-h-[380px] flex-col rounded-2xl border border-white/10 bg-[#070d19]/85 p-5 lg:col-span-4">
                  {!selectedIdea ? (
                    <div className="m-auto text-center">
                      <Terminal className="mx-auto mb-3 h-8 w-8 text-slate-500" />
                      <p className="text-sm font-semibold text-white">Spec Compiler Ready</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Select any idea from the catalog to compile a structured architecture blueprint.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-1 flex-col gap-4">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-sky-200">
                          Selected Idea
                        </span>
                        <h4 className="mt-1 font-display text-base font-bold text-white">{selectedIdea.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{selectedIdea.desc}</p>
                      </div>

                      {isCompiling ? (
                        <div className="m-auto flex flex-col items-center gap-3 py-10 text-center">
                          <RefreshCw className="h-6 w-6 animate-spin text-sky-200" />
                          <span className="font-mono text-xs text-slate-300">Compiling blueprint...</span>
                        </div>
                      ) : specError ? (
                        <div className="space-y-3 rounded-xl border border-rose-400/25 bg-rose-500/10 p-4 text-center">
                          <p className="font-mono text-xs text-rose-200">{specError}</p>
                          <button
                            type="button"
                            onClick={() => void handleCompileIdea()}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#04070d]"
                          >
                            <RefreshCw className="h-3.5 w-3.5" /> Retry
                          </button>
                        </div>
                      ) : compiledSpec ? (
                        <div className="flex flex-1 flex-col gap-2">
                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <span className="font-mono text-[10px] text-sky-200">
                              {specFallback ? "Offline Template" : "Compiled Spec"}
                            </span>
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleCopySpec()}
                                aria-label="Copy spec"
                                className="cursor-pointer rounded border border-white/15 bg-white/5 p-1 text-slate-200 hover:bg-white/10"
                              >
                                {copiedSpec ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                              </button>
                              <button
                                type="button"
                                onClick={() => setCompiledSpec("")}
                                aria-label="Clear spec"
                                className="cursor-pointer rounded border border-white/15 bg-white/5 p-1 text-slate-200 hover:bg-white/10"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                          <div className="max-h-72 overflow-y-auto pr-1">
                            <MarkdownContent content={compiledSpec} />
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void handleCompileIdea()}
                          className="mt-auto inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white py-3 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
                        >
                          <Sparkles className="h-4 w-4" /> Compile Technical Spec
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {catalogSubTab === "stacks" && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {TECH_STACKS_DATA.map((stack) => (
                  <div key={stack.name} className="rounded-2xl border border-white/10 bg-[#070d19]/85 p-5">
                    <h4 className="font-display text-base font-bold text-white">{stack.name}</h4>
                    <p className="mt-1 text-xs text-slate-400">{stack.subtitle}</p>
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-3">
                      {stack.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 font-mono text-[11px] text-slate-200">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-200" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {catalogSubTab === "matrix" && (
              <div className="space-y-5 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <h4 className="font-display text-lg font-bold text-white">Project Selection Matrix</h4>
                  <div className="flex gap-1 rounded-xl border border-white/10 bg-[#04070d] p-1">
                    {(["Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setMatrixDifficulty(lvl)}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                          matrixDifficulty === lvl ? "bg-white font-semibold text-[#04070d]" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {SELECTION_MATRIX_DATA[matrixDifficulty].map((entry, idx) => {
                    const [title, desc] = entry.split(": ");
                    return (
                      <div key={entry} className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#04070d]/60 p-4">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-sky-200/20 bg-sky-200/10 font-mono text-[10.5px] font-bold text-sky-200 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-white">{title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300/85">{desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <details className="rounded-xl border border-white/10 bg-[#04070d]/70 p-4">
                  <summary className="cursor-pointer font-mono text-xs font-semibold text-sky-200">
                    Default Specification Template
                  </summary>
                  <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap font-mono text-[11px] text-slate-300">
                    {SPEC_TEMPLATE_MARKDOWN}
                  </pre>
                </details>
              </div>
            )}

            {catalogSubTab === "criteria" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6 lg:col-span-7">
                  <h4 className="font-display text-lg font-bold text-white">Evaluation Criteria</h4>
                  {EVALUATION_CRITERIA_DATA.map((item) => (
                    <div key={item.metric} className="space-y-1.5">
                      <div className="flex justify-between font-mono text-xs">
                        <span className="text-white">{item.metric}</span>
                        <span className="text-sky-200">{item.percent}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-sky-200" style={{ width: item.percent }} />
                      </div>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-5 lg:col-span-5">
                  <div className="space-y-4 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6">
                    <h4 className="font-display text-lg font-bold text-white">Engineering Standards</h4>
                    <ul className="space-y-3 text-xs leading-relaxed text-slate-300">
                      <li>
                        <strong className="text-white">Security by Default:</strong> Validate all inputs, enforce CSP/security headers, and keep secrets out of client bundles.
                      </li>
                      <li>
                        <strong className="text-white">Reliability:</strong> Handle loading, empty, timeout, and offline recovery paths explicitly.
                      </li>
                      <li>
                        <strong className="text-white">Maintainability:</strong> Keep single sources of truth for data, strict TypeScript contracts, and verifiable automated tests.
                      </li>
                    </ul>
                  </div>

                  <div className="flex-1 space-y-3.5 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6">
                    <h4 className="font-display text-base font-bold text-white">Release Readiness Checklist</h4>
                    <ul className="space-y-2.5 text-xs text-slate-200/90">
                      {[
                        "Strict TypeScript checks (tsc --noEmit) pass with zero warnings",
                        "Unit and HTTP integration tests run cleanly offline",
                        "Security headers (CSP, HSTS, nosniff, DENY) verified in production",
                        "Keyboard focus rings, skip link, and reduced-motion modes tested",
                        "Responsive zero-overflow sweep across 320, 390, 768, and 1440 px",
                        "Immutable previous deployment preserved for instant rollback",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
