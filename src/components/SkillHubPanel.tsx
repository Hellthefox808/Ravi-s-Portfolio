import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Layers,
  Cpu,
  Shield,
  Activity,
  Code,
  Cloud,
  TrendingUp,
  Sliders,
  Sparkles,
  Search,
  MessageSquare,
  BookOpen,
  Clock,
  FileText,
  Check,
  Award,
  Copy,
  HelpCircle,
  Terminal,
  RefreshCw,
  AlertTriangle,
  ChevronRight,
  Zap,
  Info,
  X
} from "lucide-react";
import {
  SKILL_CATEGORIES_DATA,
  TECH_STACKS_DATA,
  SELECTION_MATRIX_DATA,
  EVALUATION_CRITERIA_DATA,
  SPEC_TEMPLATE_MARKDOWN,
  ProjectIdea,
  IdeaCategory
} from "../skillHubData";

export default function SkillHubPanel() {
  const [activeSubTab, setActiveSubTab] = useState<"catalog" | "stacks" | "matrix" | "criteria">("catalog");
  const [selectedCategory, setSelectedCategory] = useState<string>("fullstack");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("ALL");
  const [selectedIdea, setSelectedIdea] = useState<ProjectIdea | null>(null);
  
  // Spec Compiler states
  const [compiledSpec, setCompiledSpec] = useState<string>("");
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compilationStep, setCompilationStep] = useState<number>(0);
  const [copiedSpec, setCopiedSpec] = useState<boolean>(false);

  // Matrix difficulty tab
  const [matrixDifficulty, setMatrixDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");

  // Mock thinking steps for high-thinking compiler transition
  const THINKING_STEPS = [
    "Activating gemini-3.1-pro-preview High-Reasoning Core...",
    "Retrieving system architecture boundaries and parameters...",
    "Formulating database schema relationships and relational entity integrity...",
    "Injecting Ravi's specialized Full-Stack and SOC security modules...",
    "Validating secure JWT and AES-256 envelope cryptography guards...",
    "Constructing CI/CD pipelines & Docker orchestration specifications...",
    "Rendering compiled premium systems blueprint proposal..."
  ];

  useEffect(() => {
    let interval: any;
    if (isCompiling) {
      setCompilationStep(0);
      interval = setInterval(() => {
        setCompilationStep((prev) => {
          if (prev < THINKING_STEPS.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            return prev;
          }
        });
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isCompiling]);

  // Handle Spec Compilation
  const handleCompileSpec = async () => {
    if (!selectedIdea) return;
    setIsCompiling(true);
    setCompiledSpec("");
    setCopiedSpec(false);

    try {
      const response = await fetch("/api/generate-spec", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: selectedIdea.title,
          desc: selectedIdea.desc,
          difficulty: selectedIdea.difficulty
        })
      });

      if (!response.ok) {
        throw new Error("Failed to compile specification proposal.");
      }

      const data = await response.json();
      setCompiledSpec(data.spec);
    } catch (err: any) {
      console.error(err);
      setCompiledSpec(`### Compilation Error\nAn error occurred while compiling the specification via Gemini.\n\nDetails: ${err.message || String(err)}\n\nPlease ensure your workspace is active and retry compiling the selected node.`);
    } finally {
      setIsCompiling(false);
    }
  };

  // Inline markdown renderer helper
  const parseInlineMarkdown = (text: string) => {
    const parts = text.split("**");
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-semibold text-white bg-white/5 px-1 rounded">{part}</strong>;
      }
      const codeParts = part.split("`");
      return codeParts.map((cp, j) => {
        if (j % 2 === 1) {
          return <code key={j} className="font-mono text-xs text-sky-400 bg-sky-950/50 border border-sky-800/30 px-1.5 py-0.5 rounded font-medium">{cp}</code>;
        }
        return cp;
      });
    });
  };

  // Document Markdown parser to react
  const renderMarkdown = (md: string) => {
    if (!md) return null;
    const lines = md.split("\n");
    let inCodeBlock = false;
    let codeContent: string[] = [];

    return lines.map((line, idx) => {
      if (line.trim().startsWith("```")) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const displayCode = codeContent.join("\n");
          codeContent = [];
          return (
            <div key={idx} className="my-3 bg-black/80 p-4 rounded-xl border border-white/5 font-mono text-[11px] text-emerald-400 overflow-x-auto relative">
              <span className="absolute top-2 right-3 text-[9px] font-mono text-slate-500 uppercase tracking-widest">BLUEPRINT</span>
              <pre className="leading-relaxed">{displayCode}</pre>
            </div>
          );
        } else {
          inCodeBlock = true;
          return null;
        }
      }

      if (inCodeBlock) {
        codeContent.push(line);
        return null;
      }

      // Headers
      if (line.startsWith("#### ")) {
        return <h5 key={idx} className="text-xs font-bold text-slate-200 mt-3 mb-1.5 uppercase font-mono tracking-wider flex items-center gap-1.5"><ChevronRight className="w-3 h-3 text-sky-400" /> {line.replace("#### ", "")}</h5>;
      }
      if (line.startsWith("### ")) {
        return <h4 key={idx} className="text-sm font-bold text-sky-400 mt-5 mb-2 font-mono uppercase tracking-wider border-b border-white/5 pb-1 flex items-center gap-2"><Sparkles className="w-3.5 h-3.5" /> {line.replace("### ", "")}</h4>;
      }
      if (line.startsWith("## ")) {
        return <h3 key={idx} className="text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-400 to-purple-400 mt-6 mb-3 font-display">{line.replace("## ", "")}</h3>;
      }
      if (line.startsWith("# ")) {
        return <h2 key={idx} className="text-lg font-extrabold text-white mt-7 mb-4 font-display uppercase tracking-tight">{line.replace("# ", "")}</h2>;
      }

      // Bullets
      if (line.startsWith("- ") || line.startsWith("* ")) {
        const text = line.substring(2);
        return (
          <div key={idx} className="flex items-start gap-2 my-1 text-slate-300 text-xs pl-2">
            <span className="text-sky-500 mt-1 shrink-0">•</span>
            <span className="leading-relaxed">{parseInlineMarkdown(text)}</span>
          </div>
        );
      }

      // Numbered List
      if (/^\d+\.\s/.test(line)) {
        const text = line.replace(/^\d+\.\s/, "");
        const num = line.match(/^\d+/)?.[0];
        return (
          <div key={idx} className="flex items-start gap-2 my-1.5 text-slate-300 text-xs pl-2">
            <span className="font-mono text-purple-400 text-[9px] bg-purple-950/50 px-1.5 py-0.5 rounded border border-purple-800/30 font-bold shrink-0">{num}</span>
            <span className="leading-relaxed">{parseInlineMarkdown(text)}</span>
          </div>
        );
      }

      if (line.trim() === "") {
        return <div key={idx} className="h-2" />;
      }

      return <p key={idx} className="text-xs text-slate-400 leading-relaxed my-1.5">{parseInlineMarkdown(line)}</p>;
    });
  };

  // Copy Spec to clipboard
  const copyToClipboard = () => {
    if (!compiledSpec) return;
    navigator.clipboard.writeText(compiledSpec);
    setCopiedSpec(true);
    setTimeout(() => setCopiedSpec(false), 2000);
  };

  // Category Icon resolver
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Layers": return <Layers className="w-4 h-4" />;
      case "Cpu": return <Cpu className="w-4 h-4" />;
      case "Shield": return <Shield className="w-4 h-4" />;
      case "Activity": return <Activity className="w-4 h-4" />;
      case "Code": return <Code className="w-4 h-4" />;
      case "Cloud": return <Cloud className="w-4 h-4" />;
      case "TrendingUp": return <TrendingUp className="w-4 h-4" />;
      case "Sliders": return <Sliders className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  // Filter Ideas
  const allIdeas = SKILL_CATEGORIES_DATA.reduce((acc, cat) => {
    return [...acc, ...cat.ideas.map(id => ({ ...id, catId: cat.id, catName: cat.name }))];
  }, [] as any[]);

  const filteredIdeas = searchQuery.trim() !== ""
    ? allIdeas.filter(idea => 
        (idea.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
         idea.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
         idea.catName.toLowerCase().includes(searchQuery.toLowerCase())) &&
        (difficultyFilter === "ALL" || idea.difficulty === difficultyFilter)
      )
    : SKILL_CATEGORIES_DATA.find(c => c.id === selectedCategory)?.ideas.filter(idea => 
        difficultyFilter === "ALL" || idea.difficulty === difficultyFilter
      ) || [];

  return (
    <div id="skills-hub-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Banner / Header Controls */}
      <div className="lg:col-span-12 bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/50 px-2.5 py-1 rounded-md border border-cyan-800/30 uppercase tracking-widest">
            SKILL ACQUISITION & BLUEPRINT COMPILER
          </span>
          <h2 className="text-2xl font-bold text-white mt-2.5 font-display tracking-tight">Technology Projects Catalog</h2>
          <p className="text-slate-400 text-xs mt-1.5 max-w-2xl leading-relaxed">
            Browse through 100+ production-grade project ideas curated to elevate Ravi's full-stack, machine learning, networking, and cybersecurity specialties. Select any node to compile a comprehensive, multi-layered technical blueprint.
          </p>
        </div>

        {/* Sub-tab Selectors */}
        <div className="flex bg-slate-950/60 p-1 rounded-xl border border-slate-800/80 w-full md:w-auto overflow-x-auto shrink-0">
          {[
            { id: "catalog", label: "Idea Catalog", icon: BookOpen },
            { id: "stacks", label: "Tech Stacks", icon: Layers },
            { id: "matrix", label: "Selection Matrix", icon: Sliders },
            { id: "criteria", label: "Grading Criteria", icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono rounded-lg transition-all focus:outline-none whitespace-nowrap ${
                  activeSubTab === tab.id
                    ? "bg-blue-600 text-white font-bold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Dynamic Workspace Area */}
      <div className="lg:col-span-12">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: IDEA CATALOG */}
          {activeSubTab === "catalog" && (
            <motion.div
              key="catalog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* Left Column: Category selector and search */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Search & Difficulty Filter Box */}
                <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl space-y-4">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Search & Filter</h3>
                  
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search keywords or domain..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800/80 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {/* Difficulty Filters */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-slate-500 block">DIFFICULTY PREFERENCE</span>
                    <div className="grid grid-cols-4 gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-900">
                      {["ALL", "Beginner", "Intermediate", "Advanced"].map((level) => (
                        <button
                          key={level}
                          onClick={() => setDifficultyFilter(level)}
                          className={`py-1.5 rounded-lg text-[9px] font-mono text-center focus:outline-none transition-all ${
                            difficultyFilter === level
                              ? "bg-blue-600/20 text-blue-400 font-bold border border-blue-500/30"
                              : "text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Categories Stack (only if not searching broadly) */}
                {searchQuery.trim() === "" && (
                  <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl">
                    <div className="flex justify-between items-center border-b border-slate-800/80 pb-3 mb-4">
                      <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Core Categories</h3>
                      <span className="text-[9px] font-mono text-slate-500">8 DOMAINS</span>
                    </div>

                    <div className="space-y-1">
                      {SKILL_CATEGORIES_DATA.map((cat) => {
                        const isSelected = selectedCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => {
                              setSelectedCategory(cat.id);
                              setSelectedIdea(null);
                            }}
                            className={`w-full p-2.5 rounded-xl border text-left text-xs flex items-center justify-between transition-all duration-200 focus:outline-none ${
                              isSelected
                                ? "bg-blue-950/20 border-blue-500/40 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.05)]"
                                : "bg-slate-950/30 border-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 hover:border-slate-800"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <span className={`p-1.5 rounded-lg shrink-0 ${
                                isSelected ? "bg-blue-600/15 text-blue-400" : "bg-slate-900 text-slate-500"
                              }`}>
                                {getCategoryIcon(cat.icon)}
                              </span>
                              <div className="truncate">
                                <p className="font-semibold text-slate-200 truncate">{cat.name}</p>
                                <p className="text-[9px] text-slate-500 truncate mt-0.5">{cat.ideas.length} blueprints</p>
                              </div>
                            </div>
                            <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                              isSelected ? "text-blue-400 translate-x-0.5" : "text-slate-600"
                            }`} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Center Column: Ideas Grid */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-slate-900/20 border border-slate-800 p-6 rounded-2xl min-h-[500px]">
                  
                  {/* Category description box */}
                  {searchQuery.trim() === "" && (
                    <div className="mb-5 bg-slate-950/40 p-4 rounded-xl border border-slate-900/80">
                      <div className="flex items-center gap-2 text-blue-400 font-mono text-[10px]">
                        {getCategoryIcon(SKILL_CATEGORIES_DATA.find(c => c.id === selectedCategory)?.icon || "")}
                        <span className="uppercase tracking-wider">ACTIVE DOMAIN PROFILE</span>
                      </div>
                      <h4 className="text-sm font-bold text-white mt-1.5 font-display">
                        {SKILL_CATEGORIES_DATA.find(c => c.id === selectedCategory)?.name}
                      </h4>
                      <p className="text-slate-400 text-[11px] leading-relaxed mt-1.5 font-light">
                        {SKILL_CATEGORIES_DATA.find(c => c.id === selectedCategory)?.description}
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      Select Project Blueprint ({filteredIdeas.length})
                    </span>
                    {searchQuery.trim() !== "" && (
                      <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-800/30">
                        SEARCH MODE
                      </span>
                    )}
                  </div>

                  {/* Ideas lists */}
                  <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                    {filteredIdeas.length === 0 ? (
                      <div className="h-40 flex flex-col items-center justify-center text-center p-4">
                        <AlertTriangle className="w-6 h-6 text-slate-600 mb-2" />
                        <p className="text-xs text-slate-500 font-mono">No blueprint matching the selected filters found.</p>
                      </div>
                    ) : (
                      filteredIdeas.map((idea) => {
                        const isSelected = selectedIdea?.id === idea.id;
                        let diffColor = "bg-emerald-950/20 text-emerald-400 border-emerald-900/50";
                        if (idea.difficulty === "Intermediate") diffColor = "bg-amber-950/20 text-amber-400 border-amber-900/50";
                        if (idea.difficulty === "Advanced") diffColor = "bg-rose-950/20 text-rose-400 border-rose-900/50";

                        return (
                          <button
                            key={idea.id}
                            onClick={() => {
                              setSelectedIdea(idea);
                              setCompiledSpec("");
                            }}
                            className={`w-full p-3.5 rounded-xl border text-left flex flex-col gap-2 transition-all duration-200 focus:outline-none ${
                              isSelected
                                ? "bg-blue-950/15 border-blue-500 text-white shadow-[0_0_12px_rgba(59,130,246,0.1)]"
                                : "bg-slate-950/30 border-slate-900/80 text-slate-300 hover:text-white hover:border-slate-800 hover:bg-slate-900/20"
                            }`}
                          >
                            <div className="flex justify-between items-start gap-3 w-full">
                              <h4 className="text-xs font-bold font-display leading-snug">{idea.title}</h4>
                              <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${diffColor}`}>
                                {idea.difficulty}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed font-light">
                              {idea.desc}
                            </p>
                            {searchQuery.trim() !== "" && (
                              <span className="text-[8px] font-mono text-slate-500 mt-1 block uppercase">
                                Category: {idea.catName}
                              </span>
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Spec Generator with High Thinking */}
              <div className="lg:col-span-4">
                <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-2xl min-h-[500px] flex flex-col justify-between">
                  
                  {/* If no project is selected */}
                  {!selectedIdea ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 my-auto">
                      <Terminal className="w-10 h-10 text-slate-700 mb-3" />
                      <h4 className="text-sm font-semibold text-slate-400">Spec Compiler Standby</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed mt-2 max-w-[240px]">
                        Select any technology project idea from the middle grid to unlock the high-reasoning blueprint generator.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 flex-1 flex flex-col justify-between">
                      
                      {/* Active blueprint banner */}
                      <div>
                        <div className="flex items-center gap-1.5 text-[9px] font-mono text-blue-400">
                          <Terminal className="w-3.5 h-3.5" />
                          <span className="uppercase">ACTIVE BLUEPRINT COMPILER TARGET</span>
                        </div>
                        <h3 className="text-md font-bold text-white mt-1.5 font-display">{selectedIdea.title}</h3>
                        <p className="text-[11px] text-slate-400 font-light mt-1.5 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-900">
                          {selectedIdea.desc}
                        </p>

                        {/* Tech competency badge checklist */}
                        <div className="mt-4 space-y-2">
                          <span className="text-[9px] font-mono text-slate-500 block uppercase">REQUIRED CAPABILITIES</span>
                          <div className="flex flex-wrap gap-1.5">
                            <span className="text-[9px] font-mono bg-blue-950/30 text-blue-400 px-2 py-0.5 rounded border border-blue-900/30">React Client</span>
                            <span className="text-[9px] font-mono bg-purple-950/30 text-purple-400 px-2 py-0.5 rounded border border-purple-900/30">Node.js API</span>
                            <span className="text-[9px] font-mono bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-slate-800">Secure Audit</span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive compiling / compiled panel */}
                      <div className="flex-1 flex flex-col justify-end mt-6">
                        <AnimatePresence mode="wait">
                          
                          {/* Case 1: Is Compiling */}
                          {isCompiling && (
                            <motion.div
                              key="compiling"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="bg-black/40 border border-slate-900 p-4 rounded-xl flex flex-col gap-3.5 text-center items-center justify-center min-h-[180px]"
                            >
                              <div className="relative w-9 h-9">
                                <RefreshCw className="w-9 h-9 text-blue-500 animate-spin opacity-40" />
                                <Sparkles className="w-4 h-4 text-cyan-400 absolute inset-0 m-auto animate-pulse" />
                              </div>
                              <div className="space-y-1.5">
                                <p className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest animate-pulse">COMPILING BLUEPRINT SPEC</p>
                                <p className="text-[10px] text-slate-400 leading-normal font-mono h-[32px] max-w-[250px] mx-auto italic">
                                  "{THINKING_STEPS[compilationStep]}"
                                </p>
                              </div>
                              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900/80">
                                <div 
                                  className="bg-gradient-to-r from-blue-500 via-sky-400 to-purple-500 h-full transition-all duration-700"
                                  style={{ width: `${((compilationStep + 1) / THINKING_STEPS.length) * 100}%` }}
                                />
                              </div>
                            </motion.div>
                          )}

                          {/* Case 2: Spec is Compiled */}
                          {!isCompiling && compiledSpec && (
                            <motion.div
                              key="compiled"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-slate-950/60 p-4 rounded-xl border border-slate-900 flex flex-col justify-between min-h-[180px]"
                            >
                              <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
                                <span className="text-[10px] font-mono text-emerald-400 uppercase flex items-center gap-1.5">
                                  <Check className="w-4 h-4 text-emerald-500" /> Compiled Successfully
                                </span>
                                <div className="flex gap-1.5">
                                  <button
                                    onClick={copyToClipboard}
                                    title="Copy Specification to Clipboard"
                                    className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg hover:text-white transition-colors"
                                  >
                                    {copiedSpec ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                                  </button>
                                  <button
                                    onClick={() => setCompiledSpec("")}
                                    title="Close Specification Panel"
                                    className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <div className="text-left max-h-[220px] overflow-y-auto mt-3 pr-1 text-slate-300">
                                {renderMarkdown(compiledSpec)}
                              </div>
                            </motion.div>
                          )}

                          {/* Case 3: Idle / Ready to compile */}
                          {!isCompiling && !compiledSpec && (
                            <motion.div
                              key="idle"
                              className="space-y-3"
                            >
                              <div className="bg-blue-950/10 border border-blue-950/40 p-4 rounded-xl flex gap-3 text-left">
                                <Zap className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                                <div className="space-y-1">
                                  <h4 className="text-xs font-bold text-slate-200">High thinking spec builder</h4>
                                  <p className="text-[10px] text-slate-400 leading-normal">
                                    Compiles standard schemas, deployment pipelines, database architectures, and step-by-step roadmaps. Powered by gemini-3.1-pro-preview.
                                  </p>
                                </div>
                              </div>

                              <button
                                onClick={handleCompileSpec}
                                className="w-full py-3 bg-gradient-to-r from-blue-600 via-sky-500 to-purple-600 text-white font-semibold text-xs uppercase tracking-wider rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.15)] focus:outline-none"
                              >
                                <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Initiate AI spec compilation
                              </button>
                            </motion.div>
                          )}

                        </AnimatePresence>
                      </div>

                    </div>
                  )}

                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 2: TECH STACKS */}
          {activeSubTab === "stacks" && (
            <motion.div
              key="stacks"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {TECH_STACKS_DATA.map((stack, idx) => (
                <div key={idx} className="bg-slate-900/30 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between min-h-[350px] relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-2 h-full bg-blue-500/20 group-hover:bg-blue-500/60 transition-colors" />
                  <div>
                    <span className="text-[9px] font-mono text-blue-400 uppercase tracking-widest block mb-2">RECOMMENDED STACK</span>
                    <h3 className="text-md font-bold text-white font-display leading-tight">{stack.name}</h3>
                    <p className="text-slate-400 text-xs mt-1.5 leading-relaxed font-light">{stack.subtitle}</p>

                    <div className="mt-5 space-y-2 border-t border-slate-900 pt-4">
                      {stack.items.map((item, id) => (
                        <div key={id} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed font-mono text-[11px]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-slate-500 font-mono text-[9px]">
                    <Info className="w-3.5 h-3.5" /> Production Ready Configuration
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* TAB 3: SELECTION MATRIX */}
          {activeSubTab === "matrix" && (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl max-w-4xl mx-auto space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800/80 pb-4 gap-4">
                <div>
                  <h3 className="text-base font-bold text-white font-display">Target Learning Project Matrix</h3>
                  <p className="text-slate-400 text-xs mt-1 font-light">
                    Filter standard, high-impact recommendations by complexity tier.
                  </p>
                </div>
                
                {/* Level selectors */}
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-900">
                  {(["Beginner", "Intermediate", "Advanced"] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setMatrixDifficulty(level)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono focus:outline-none transition-all ${
                        matrixDifficulty === level
                          ? "bg-blue-600 text-white font-bold"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommended Matrix Listing */}
              <div className="space-y-3.5">
                {SELECTION_MATRIX_DATA[matrixDifficulty].map((item, idx) => {
                  const [title, desc] = item.split(": ");
                  return (
                    <div 
                      key={idx} 
                      className="p-4 bg-slate-950/50 border border-slate-900 rounded-xl hover:border-slate-800 transition-colors flex items-start gap-3 group"
                    >
                      <span className="w-6 h-6 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center font-mono text-[10px] text-blue-400 font-bold shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-200 font-display group-hover:text-white transition-colors">{title}</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed font-light">{desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Specification template card */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900/80 mt-8 space-y-3">
                <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block">PORTFOLIO STRATEGY STANDARD</span>
                <h4 className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider">Default Project Specification Template</h4>
                <p className="text-slate-400 text-xs leading-relaxed font-light">
                  Ravi adheres to a rigorous specification checklist before deploying any repository. Use our high-thinking AI Spec Compiler above to dynamically populate this exact structure for any catalog node:
                </p>
                <div className="bg-black/60 p-4 rounded-xl border border-white/5 max-h-[140px] overflow-y-auto font-mono text-[10px] text-slate-500">
                  <pre className="whitespace-pre-wrap leading-relaxed">{SPEC_TEMPLATE_MARKDOWN}</pre>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: GRADING CRITERIA */}
          {activeSubTab === "criteria" && (
            <motion.div
              key="criteria"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto"
            >
              
              {/* Grading criteria bars */}
              <div className="lg:col-span-7 bg-slate-900/30 border border-slate-800 p-6 rounded-3xl space-y-6">
                <div>
                  <h3 className="text-base font-bold text-white font-display">Suggested Evaluation Criteria</h3>
                  <p className="text-slate-400 text-xs mt-1 font-light">
                    How enterprise-ready projects are scored in academic and job environments.
                  </p>
                </div>

                <div className="space-y-4">
                  {EVALUATION_CRITERIA_DATA.map((item, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-200 font-medium">{item.metric}</span>
                        <span className="text-blue-400 font-bold">{item.percent}</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900">
                        <div 
                          className="bg-blue-500 h-full rounded-full"
                          style={{ width: item.percent }}
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 leading-normal font-light">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Responsible projects and portfolio tips */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Responsible AI Guidelines */}
                <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl relative overflow-hidden">
                  <span className="text-[9px] font-mono text-amber-400 uppercase tracking-widest block mb-2">RESPONSIBILITY FRAMEWORK</span>
                  <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">Responsible Project Guidelines</h3>
                  
                  <div className="mt-4 space-y-3.5 text-xs text-slate-300">
                    <div className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1.5" />
                      <p className="leading-relaxed font-light">
                        <strong>Ethics & Compliance:</strong> Always audit data processing compliance (such as GDPR, COPPA) for personal apps.
                      </p>
                    </div>
                    <div className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1.5" />
                      <p className="leading-relaxed font-light">
                        <strong>Security Default:</strong> Validate input vectors against OWASP Top 10 guidelines; encrypt parameters.
                      </p>
                    </div>
                    <div className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1.5" />
                      <p className="leading-relaxed font-light">
                        <strong>Real groundings:</strong> Avoid simulated database interfaces; prioritize live relational integrations.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recommended Presentation */}
                <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl relative overflow-hidden">
                  <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block mb-2">PRESENTATION STANDARD</span>
                  <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">Portfolio Showcase Tips</h3>
                  
                  <div className="mt-4 space-y-3.5 text-xs text-slate-300">
                    <div className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0 mt-1.5" />
                      <p className="leading-relaxed font-light">
                        <strong>Video Demonstration:</strong> Supplement repositories with brief (2 min) screen records explaining workflows.
                      </p>
                    </div>
                    <div className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0 mt-1.5" />
                      <p className="leading-relaxed font-light">
                        <strong>Live Deployment links:</strong> Host live previews of databases/frontends with clear authentication instructions.
                      </p>
                    </div>
                    <div className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0 mt-1.5" />
                      <p className="leading-relaxed font-light">
                        <strong>Architecture Blueprints:</strong> Publish clear folder trees, API routes descriptions, and database schema diagrams.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
