import React, { useState, useEffect, useRef } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Lock,
  Play,
  RefreshCw,
  Search,
  Server,
  Shield,
  Terminal,
} from "lucide-react";
import { BLUEPRINT_PROJECTS } from "../blueprintsData";

export default function SecurityBlueprintsPanel() {
  const securityBlueprints = BLUEPRINT_PROJECTS.filter((p) => p.category === "Cybersecurity & Networking");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(securityBlueprints[0]?.id ?? "");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [activatedModules, setActivatedModules] = useState<Record<string, boolean>>({});
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const stopSimulation = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = undefined;
    }
    setIsSimulating(false);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const selectedProject = securityBlueprints.find((p) => p.id === selectedProjectId);

  const filteredBlueprints = securityBlueprints.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q));
    const matchesTech = !selectedTech || p.techStack.includes(selectedTech);
    return matchesSearch && matchesTech;
  });

  const allTechTags = Array.from(new Set(securityBlueprints.flatMap((p) => p.techStack))).slice(0, 12);

  const handleSelectProject = (id: string) => {
    stopSimulation();
    setSelectedProjectId(id);
    setSimulationLogs([]);
    setSimulationProgress(0);
    setActivatedModules({});
  };

  const startAudit = () => {
    if (!selectedProject || isSimulating) return;
    stopSimulation();
    setIsSimulating(true);
    setSimulationProgress(0);
    setSimulationLogs([`[INIT] Starting simulated audit for: ${selectedProject.title}`]);

    const nodes = selectedProject.architecture.split("->").map((s) => s.trim());
    const steps = [
      `[TOPOLOGY] Mapped ${nodes.length} pipeline segment(s): ${nodes.join(" → ")}`,
      `[DEPENDENCIES] Reviewed stack items: ${selectedProject.techStack.join(", ")}`,
      `[CONTROLS] Checking modules: ${selectedProject.modules.join(", ")}`,
      `[THREAT] Evaluating primary risk: ${selectedProject.challenges.slice(0, 90)}`,
      `[DONE] Simulated checklist complete. Apply controls in production CI before release.`,
    ];

    let idx = 0;
    intervalRef.current = setInterval(() => {
      if (idx < steps.length) {
        const line = steps[idx]!;
        setSimulationLogs((prev) => [...prev, line]);
        setSimulationProgress(((idx + 1) / steps.length) * 100);
        idx += 1;
      } else {
        stopSimulation();
      }
    }, 650);
  };

  return (
    <div id="security-blueprints-panel" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left list */}
      <div className="space-y-4 lg:col-span-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search security blueprints..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search security blueprints"
            className="w-full rounded-xl border border-white/10 bg-[#070d19]/85 py-2.5 pl-10 pr-3 font-mono text-xs text-white placeholder-slate-500 focus:border-sky-200/40 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#070d19]/70 p-3">
          <button
            type="button"
            onClick={() => setSelectedTech(null)}
            className={`cursor-pointer rounded-lg border px-2 py-1 font-mono text-[10px] transition ${
              selectedTech === null
                ? "border-white bg-white font-semibold text-[#04070d]"
                : "border-white/10 text-slate-300 hover:text-white"
            }`}
          >
            ALL
          </button>
          {allTechTags.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setSelectedTech((prev) => (prev === tech ? null : tech))}
              className={`cursor-pointer rounded-lg border px-2 py-1 font-mono text-[10px] transition ${
                selectedTech === tech
                  ? "border-white bg-white font-semibold text-[#04070d]"
                  : "border-white/10 text-slate-300 hover:text-white"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
          {filteredBlueprints.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#070d19]/60 p-8 text-center">
              <AlertTriangle className="mx-auto mb-2 h-6 w-6 text-slate-500" />
              <p className="font-mono text-xs text-slate-400">No matching blueprints.</p>
            </div>
          ) : (
            filteredBlueprints.map((bp) => {
              const isSelected = bp.id === selectedProjectId;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => handleSelectProject(bp.id)}
                  className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                    isSelected
                      ? "border-sky-200/45 bg-[#0e1b33] text-white"
                      : "border-white/10 bg-[#070d19]/75 text-slate-300 hover:border-white/25"
                  }`}
                >
                  <p className="font-mono text-xs font-semibold leading-snug text-white">{bp.title}</p>
                  <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">{bp.description}</p>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Right detail */}
      <div className="lg:col-span-8">
        {selectedProject ? (
          <div className="space-y-5 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-start">
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200">
                  Reference Security Blueprint · {selectedProject.id.toUpperCase()}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">{selectedProject.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{selectedProject.description}</p>
              </div>
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" /> Repo <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {selectedProject.techStack.map((tech) => (
                <span key={tech} className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200">
                  <Cpu className="h-3 w-3 text-sky-200" /> {tech}
                </span>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#04070d] p-4">
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Architecture Flow
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.architecture.split("->").map((node, i, arr) => (
                  <React.Fragment key={`${node}-${i}`}>
                    <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0a1324] px-3 py-2 font-mono text-[11px] text-white">
                      {i === 0 ? (
                        <Terminal className="h-3.5 w-3.5 text-sky-200" />
                      ) : i === arr.length - 1 ? (
                        <Database className="h-3.5 w-3.5 text-emerald-300" />
                      ) : (
                        <Server className="h-3.5 w-3.5 text-slate-300" />
                      )}
                      <span>{node.trim()}</span>
                    </div>
                    {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-slate-500" />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <span className="mb-2.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Module Checklist (Toggle to Arm)
                </span>
                <div className="space-y-2">
                  {selectedProject.modules.map((mod) => {
                    const armed = Boolean(activatedModules[mod]);
                    return (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => setActivatedModules((prev) => ({ ...prev, [mod]: !prev[mod] }))}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 text-left font-mono text-[11px] transition ${
                          armed ? "border-emerald-400/35 bg-emerald-500/10 text-white" : "border-white/10 bg-[#04070d]/60 text-slate-300 hover:border-white/25"
                        }`}
                      >
                        <span className="truncate">{mod}</span>
                        {armed ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" /> : <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <span className="mb-2.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Key Design Risk
                </span>
                <div className="flex gap-2.5 rounded-xl border border-white/10 bg-[#04070d]/70 p-3">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p className="text-xs leading-relaxed text-slate-300">{selectedProject.challenges}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-[#04070d] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-mono text-xs font-semibold text-white">
                  <Shield className="h-4 w-4 text-sky-200" /> Sandbox Audit Walkthrough (Simulation)
                </span>
                <button
                  type="button"
                  onClick={startAudit}
                  disabled={isSimulating}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-[#04070d] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSimulating ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                  {isSimulating ? "Running..." : "Run Audit"}
                </button>
              </div>
              {simulationProgress > 0 && (
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full bg-sky-200 transition-all duration-300" style={{ width: `${simulationProgress}%` }} />
                </div>
              )}
              <div className="max-h-40 space-y-1.5 overflow-y-auto font-mono text-[11px] text-slate-300">
                {simulationLogs.length === 0 ? (
                  <p className="text-slate-500">Click “Run Audit” to step through this blueprint’s checklist.</p>
                ) : (
                  simulationLogs.map((line, i) => <div key={`${i}-${line.slice(0, 10)}`}>{line}</div>)
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#070d19]/60 p-16 text-center font-mono text-xs text-slate-400">
            Select a security blueprint to inspect it.
          </div>
        )}
      </div>
    </div>
  );
}
