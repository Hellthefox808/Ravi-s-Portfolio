import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield,
  Search,
  Cpu,
  ExternalLink,
  Github,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Play,
  ArrowRight,
  Lock,
  Key,
  Database,
  RefreshCw,
  Server,
  Layers
} from "lucide-react";
import { BLUEPRINT_PROJECTS } from "../blueprintsData";
import { Project } from "../types";

export default function SecurityBlueprintsPanel() {
  const securityBlueprints = BLUEPRINT_PROJECTS.filter(
    (p) => p.category === "Cybersecurity & Networking"
  );

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    securityBlueprints[0]?.id || ""
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  // Lab simulator state for the selected project
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [simulationStatus, setSimulationStatus] = useState<"idle" | "running" | "success" | "failed">("idle");

  // Activated security modules state
  const [activatedModules, setActivatedModules] = useState<Record<string, boolean>>({});

  const selectedProject = securityBlueprints.find((p) => p.id === selectedProjectId);

  // Filter projects based on search query and tech tag
  const filteredBlueprints = securityBlueprints.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTech = !selectedTech || p.techStack.includes(selectedTech);

    return matchesSearch && matchesTech;
  });

  // Get all unique tech tags for quick filtering
  const allTechTags = Array.from(
    new Set(securityBlueprints.flatMap((p) => p.techStack))
  ).slice(0, 15);

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    setIsSimulating(false);
    setSimulationLogs([]);
    setSimulationProgress(0);
    setSimulationStatus("idle");
    setActivatedModules({});
  };

  const toggleModule = (moduleName: string) => {
    setActivatedModules((prev) => ({
      ...prev,
      [moduleName]: !prev[moduleName],
    }));
  };

  const startSecurityLabSimulation = () => {
    if (!selectedProject) return;
    setIsSimulating(true);
    setSimulationStatus("running");
    setSimulationProgress(0);
    setSimulationLogs([`[INIT] Booting Secure Sandbox Lab for: ${selectedProject.title}...`]);

    const architectureNodes = selectedProject.architecture.split("->").map((s) => s.trim());
    const steps = [
      `[PROVISION] Establishing isolated container network matching node topology...`,
      ...architectureNodes.map((node) => `[ROUTE] Hardening tunnel gating endpoint: "${node}"...`),
      `[AUDIT] Compiling tech dependency stack: [${selectedProject.techStack.join(", ")}]...`,
      `[SECURITY-GATING] Verification audit: testing modules [${selectedProject.modules.join(", ")}]...`,
      `[PEN-TEST] Executing proactive vulnerability fuzzing on defined challenges...`,
      `[MITIGATION] Implementing compliance resolution policy for: "${selectedProject.challenges.slice(0, 50)}..."`,
      `[COMPLETION] Integrity verification vector complete. Status: SECURE. 100% compliance attained.`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setSimulationLogs((prev) => [...prev, steps[currentStep]]);
        setSimulationProgress(((currentStep + 1) / steps.length) * 100);
        currentStep++;
      } else {
        clearInterval(interval);
        setSimulationStatus("success");
        setIsSimulating(false);
      }
    }, 1200);
  };

  return (
    <div id="security-blueprints-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* HEADER SECTION */}
      <div className="lg:col-span-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-6">
        <div>
          <span className="text-xs text-rose-400 font-mono tracking-widest uppercase">
            ARCHITECTURAL SCHEMAS
          </span>
          <h2 className="text-3xl font-display font-bold text-white mt-1">
            Enterprise Security Blueprints
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Explore 20 production-grade threat-modeled architectures, secure network segmentations, and cryptographical pipelines.
          </p>
        </div>
        
        {/* STATS BADGE */}
        <div className="flex items-center gap-3 bg-slate-950/80 border border-slate-900 px-4 py-2.5 rounded-2xl">
          <Shield className="w-5 h-5 text-rose-500 animate-pulse" />
          <div>
            <div className="text-xs font-mono font-bold text-slate-200">
              {securityBlueprints.length} SCHEMAS ACTIVE
            </div>
            <div className="text-[10px] font-mono text-slate-500">
              AUDITED CYBERSTACKS
            </div>
          </div>
        </div>
      </div>

      {/* LEFT COLUMN: BLUEPRINT LIST & SEARCH */}
      <div className="lg:col-span-4 space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search security schemas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-900 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 font-mono placeholder-slate-600 focus:outline-none focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/20 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500 hover:text-slate-300"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Tech Filters */}
        <div className="bg-slate-950/50 border border-slate-900/60 rounded-2xl p-3">
          <span className="text-[9px] font-mono text-slate-500 block mb-2 uppercase tracking-wider">
            Filter by Technology
          </span>
          <div className="flex flex-wrap gap-1.5 max-h-[105px] overflow-y-auto pr-1">
            <button
              onClick={() => setSelectedTech(null)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-colors ${
                selectedTech === null
                  ? "bg-rose-950/60 text-rose-400 border border-rose-500/30"
                  : "bg-slate-900/40 text-slate-400 hover:bg-slate-900/60 border border-transparent"
              }`}
            >
              ALL STACKS
            </button>
            {allTechTags.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(selectedTech === tech ? null : tech)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-colors ${
                  selectedTech === tech
                    ? "bg-rose-950/60 text-rose-400 border border-rose-500/30"
                    : "bg-slate-900/40 text-slate-400 hover:bg-slate-900/60 border border-transparent"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Project List */}
        <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1.5 custom-scrollbar">
          {filteredBlueprints.length > 0 ? (
            filteredBlueprints.map((p) => {
              const isSelected = p.id === selectedProjectId;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectProject(p.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                    isSelected
                      ? "bg-slate-900/50 border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.06)]"
                      : "bg-slate-950/40 border-slate-900/80 hover:bg-slate-900/20 hover:border-slate-800"
                  }`}
                >
                  {/* Selected Accent Light */}
                  {isSelected && (
                    <div className="absolute top-0 left-0 w-1 h-full bg-rose-500" />
                  )}
                  
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <h3 className={`text-xs font-mono font-bold leading-tight transition-colors ${
                      isSelected ? "text-rose-400" : "text-slate-300 group-hover:text-slate-200"
                    }`}>
                      {p.title}
                    </h3>
                    <Shield className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected ? "text-rose-400 animate-pulse" : "text-slate-600 group-hover:text-slate-500"
                    }`} />
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed mb-2.5">
                    {p.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {p.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono px-1.5 py-0.5 bg-slate-900/80 text-slate-500 rounded border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                    {p.techStack.length > 3 && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 text-slate-600">
                        +{p.techStack.length - 3}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          ) : (
            <div className="text-center py-12 bg-slate-950/20 border border-slate-900 rounded-2xl">
              <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs font-mono text-slate-500">No security schemas match criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: DETAIL WORKSTATION */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          {selectedProject ? (
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 bg-slate-950/60 border border-slate-900 rounded-3xl p-6 lg:p-8"
            >
              {/* PRIMARY BLUEPRINT INFO */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-5 border-b border-slate-900">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono bg-rose-950/60 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">
                      VERIFIED LAB SCHEMA
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      ID: {selectedProject.id.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mt-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-slate-300 rounded-xl transition-all shadow-sm"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {/* TECH STACK CHIPS */}
              <div>
                <span className="text-[10px] font-mono text-slate-500 block mb-2 uppercase tracking-wider">
                  Technology Inventory Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <div
                      key={tech}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/60 border border-slate-800/80 rounded-lg text-xs font-mono text-slate-300"
                    >
                      <Cpu className="w-3.5 h-3.5 text-rose-400/80" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DYNAMIC ARCHITECTURE FLOW MAP */}
              <div className="p-5 bg-slate-950/80 border border-slate-900 rounded-2xl">
                <span className="text-[10px] font-mono text-slate-500 block mb-4 uppercase tracking-wider">
                  Enterprise Node Routing Architecture
                </span>
                
                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 py-3">
                  {selectedProject.architecture.split("->").map((node, index, arr) => {
                    const cleanNode = node.trim();
                    return (
                      <React.Fragment key={index}>
                        <div className="px-3.5 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center gap-2 shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:border-rose-500/30 transition-all">
                          {index === 0 && <Terminal className="w-3.5 h-3.5 text-cyan-400" />}
                          {index === arr.length - 1 && <Database className="w-3.5 h-3.5 text-emerald-400" />}
                          {index > 0 && index < arr.length - 1 && <Server className="w-3.5 h-3.5 text-rose-400" />}
                          <span className="text-xs font-mono text-slate-300 font-bold">{cleanNode}</span>
                        </div>
                        {index < arr.length - 1 && (
                          <div className="flex items-center text-slate-600 animate-pulse">
                            <ArrowRight className="w-4 h-4 text-rose-500/40" />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* SECURITY MODULE GATING & MITIGATION IN THE SAME GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* INTERACTIVE MODULE GATES */}
                <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      Module Firewall Gates
                    </span>
                    <span className="text-[9px] font-mono text-slate-600">
                      CLICK TO TAP PORT
                    </span>
                  </div>
                  <div className="space-y-2">
                    {selectedProject.modules.map((mod) => {
                      const isActivated = !!activatedModules[mod];
                      return (
                        <button
                          key={mod}
                          onClick={() => toggleModule(mod)}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                            isActivated
                              ? "bg-rose-950/20 border-rose-500/40 text-slate-200"
                              : "bg-slate-950/40 border-slate-900/80 hover:bg-slate-900/30 text-slate-400"
                          }`}
                        >
                          <span className="text-xs font-mono leading-tight pr-2">{mod}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                              isActivated ? "bg-rose-950 text-rose-400" : "bg-slate-900 text-slate-600"
                            }`}>
                              {isActivated ? "ARMED" : "BYPASSED"}
                            </span>
                            {isActivated ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
                            ) : (
                              <Lock className="w-3.5 h-3.5 text-slate-600" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* THREAT ANALYSIS BLOCK */}
                <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                        Threat Vulnerability Analysis
                      </span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 bg-amber-950/50 text-amber-500 border border-amber-500/20 rounded">
                        HIGH RISK
                      </span>
                    </div>
                    <div className="p-3 bg-amber-950/10 border border-amber-500/20 rounded-xl flex gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-mono font-bold text-amber-200">Architectural Vulnerability</h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                          {selectedProject.challenges}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>SECURITY CLASSIFICATION: CLASS 1</span>
                    <span>MITIGATED: YES</span>
                  </div>
                </div>
              </div>

              {/* SECURITY AUDIT SANDBOX LAB SIMULATOR */}
              <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-rose-500" />
                    <h4 className="text-xs font-mono font-bold text-slate-200">
                      Sandbox Compliance & Intrusion Lab Simulator
                    </h4>
                  </div>
                  
                  <button
                    onClick={startSecurityLabSimulation}
                    disabled={isSimulating}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                      isSimulating
                        ? "bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed"
                        : "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-950/50"
                    }`}
                  >
                    {isSimulating ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Simulating Audit...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Initialize Lab Penetration Audit</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Progress Bar */}
                {isSimulating && (
                  <div className="w-full bg-slate-900 h-1.5 rounded-full mb-4 overflow-hidden">
                    <motion.div
                      className="bg-rose-500 h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${simulationProgress}%` }}
                      transition={{ ease: "easeInOut" }}
                    />
                  </div>
                )}

                {/* Simulated Logs Terminal */}
                <div className="bg-slate-950/80 border border-slate-900/60 rounded-xl p-4 h-[180px] overflow-y-auto font-mono text-[10px] space-y-2.5 custom-scrollbar">
                  {simulationLogs.length > 0 ? (
                    simulationLogs.map((log, index) => {
                      let textColor = "text-slate-400";
                      if (log.startsWith("[INIT]")) textColor = "text-sky-400 font-bold";
                      else if (log.startsWith("[SECURITY-GATING]")) textColor = "text-purple-400";
                      else if (log.startsWith("[PEN-TEST]")) textColor = "text-amber-400 animate-pulse";
                      else if (log.startsWith("[COMPLETION]")) textColor = "text-emerald-400 font-bold";
                      else if (log.startsWith("[PROVISION]")) textColor = "text-slate-500";
                      
                      return (
                        <div key={index} className={`flex items-start gap-2 ${textColor}`}>
                          <span className="text-slate-600 shrink-0">[{index + 1}]</span>
                          <span className="leading-normal">{log}</span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-600">
                      <Terminal className="w-6 h-6 mb-1.5 opacity-30" />
                      <p className="text-[10px]">Audit logs idle. Ready for initialization vector.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-24 bg-slate-950/20 border border-slate-900 rounded-3xl">
              <Shield className="w-12 h-12 text-slate-700 mx-auto mb-3" />
              <p className="text-sm font-mono text-slate-500">Select a security schema to analyze architectural threat models.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
