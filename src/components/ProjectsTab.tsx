import React, { useRef, useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  LayoutGrid,
  MessageSquare,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { BLUEPRINT_PROJECTS } from "../blueprintsData";
import type { Project } from "../types";
import { useDialogLock } from "../utils/useDialogLock";
import ProjectCard from "./ProjectCard";
import AiSpecModal from "./AiSpecModal";

interface ProjectsTabProps {
  selectedProjCategory: string;
  setSelectedProjCategory: (cat: string) => void;
  selectedProject: Project | null;
  setSelectedProject: (proj: Project | null) => void;
  projectsViewMode: "deployed" | "blueprints";
  setProjectsViewMode: (mode: "deployed" | "blueprints") => void;
  onAskAi: (prompt: string) => void;
}

const CORE_CATEGORIES = ["ALL", "AI", "CRM", "Data Science", "Cybersecurity", "Networking", "Research", "Utilities"];
const BLUEPRINT_CATEGORIES = [
  "ALL",
  "Full-Stack & Web Systems",
  "Artificial Intelligence & ML",
  "Cybersecurity & Networking",
  "Mobile App Development",
  "Internet of Things & Cloud",
  "Generative AI & NLP",
  "Data Science & Analytics",
  "Cloud & DevOps Automation",
  "MarTech & B2B Funnels",
];

function getProjectImageUrl(project: { title: string; category: string }): string {
  const title = project.title.toLowerCase();
  const category = project.category.toLowerCase();

  if (title.includes("shivi") && !title.includes("ai")) {
    return "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("ncc") || title.includes("cmas")) {
    return "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("shivi ai") || title.includes("multilingual")) {
    return "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("biotrack") || title.includes("cell")) {
    return "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("estate") || title.includes("property")) {
    return "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("pravraha") || title.includes("gtm") || title.includes("revops")) {
    return "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("vogo")) {
    return "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("cisco") || title.includes("network") || title.includes("bsnl") || title.includes("ospf")) {
    return "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("ledger") || title.includes("expense")) {
    return "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80";
  }
  if (title.includes("chat")) {
    return "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=800&q=80";
  }
  if (category.includes("ai") || category.includes("ml")) {
    return "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80";
  }
  if (category.includes("cyber") || category.includes("security")) {
    return "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80";
  }
  if (category.includes("data")) {
    return "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80";
  }
  return "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80";
}

export default function ProjectsTab({
  selectedProjCategory,
  setSelectedProjCategory,
  selectedProject,
  setSelectedProject,
  projectsViewMode,
  setProjectsViewMode,
  onAskAi,
}: ProjectsTabProps) {
  const [copied, setCopied] = useState(false);
  const [modalImgFailed, setModalImgFailed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [layoutMode, setLayoutMode] = useState<"carousel" | "grid">("grid");
  const [cardThemeMode, setCardThemeMode] = useState<"dark" | "light">("dark");
  const [activeIndex, setActiveIndex] = useState(0);
  const [specProject, setSpecProject] = useState<Project | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const currentProjects = projectsViewMode === "deployed" ? PROJECTS_DATA : BLUEPRINT_PROJECTS;
  const categories = projectsViewMode === "deployed" ? CORE_CATEGORIES : BLUEPRINT_CATEGORIES;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProjects = currentProjects.filter((p) => {
    const catOk = selectedProjCategory === "ALL" || p.category === selectedProjCategory;
    if (!catOk) return false;
    if (!normalizedQuery) return true;
    return (
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery) ||
      p.techStack.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  const scrollToCard = useCallback((index: number) => {
    if (!carouselRef.current) return;
    const step = 316 + 20;
    carouselRef.current.scrollTo({ left: index * step, behavior: "smooth" });
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    carouselRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [selectedProjCategory, projectsViewMode, normalizedQuery]);

  const selectedIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;
  const canStepPrev = selectedIndex > 0;
  const canStepNext = selectedIndex >= 0 && selectedIndex < filteredProjects.length - 1;

  const handleStepProject = useCallback(
    (delta: -1 | 1) => {
      if (selectedIndex < 0) return;
      const target = filteredProjects[selectedIndex + delta];
      if (target) setSelectedProject(target);
    },
    [filteredProjects, selectedIndex, setSelectedProject]
  );

  const projectModalRef = useDialogLock<HTMLDivElement>(
    Boolean(selectedProject),
    () => setSelectedProject(null),
    {
      onArrowLeft: canStepPrev ? () => handleStepProject(-1) : undefined,
      onArrowRight: canStepNext ? () => handleStepProject(1) : undefined,
    }
  );

  useEffect(() => {
    setModalImgFailed(false);
  }, [selectedProject?.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyBlueprint = async (text: string) => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="projects-tab" className="space-y-8">
      <div className="space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
          Selected Work
        </span>
        <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
          Project Universe
        </h2>
        <p className="max-w-2xl text-[15px] leading-[1.6] text-slate-300/85">
          Applied AI applications, offline-first platforms, full-stack management systems, telecom
          models, and security architecture blueprints built and cataloged by Ravi Ranjan Singh.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-stretch justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#070d19]/80 p-1">
          <button
            type="button"
            onClick={() => {
              setProjectsViewMode("deployed");
              setSelectedProjCategory("ALL");
            }}
            className={`cursor-pointer rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition ${
              projectsViewMode === "deployed" ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
            }`}
          >
            Core Projects ({PROJECTS_DATA.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setProjectsViewMode("blueprints");
              setSelectedProjCategory("ALL");
            }}
            className={`cursor-pointer rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition ${
              projectsViewMode === "blueprints" ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
            }`}
          >
            Blueprint Index ({BLUEPRINT_PROJECTS.length})
          </button>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setCardThemeMode((m) => (m === "dark" ? "light" : "dark"))}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-[#070d19]/80 px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-white/25"
            aria-label="Toggle project card theme"
          >
            {cardThemeMode === "dark" ? <Moon className="h-3.5 w-3.5 text-sky-200" /> : <Sun className="h-3.5 w-3.5 text-slate-200" />}
            <span>{cardThemeMode === "dark" ? "Midnight Glass" : "Editorial Light"}</span>
          </button>

          <div className="flex rounded-xl border border-white/10 bg-[#070d19]/80 p-1">
            <button
              type="button"
              onClick={() => setLayoutMode("grid")}
              aria-label="Grid layout"
              className={`cursor-pointer rounded-lg p-1.5 transition ${
                layoutMode === "grid" ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("carousel")}
              aria-label="Carousel layout"
              className={`cursor-pointer rounded-lg p-1.5 transition ${
                layoutMode === "carousel" ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Live search + match counter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects, stacks, or domains..."
            aria-label="Search projects"
            className="min-h-[42px] w-full rounded-xl border border-white/12 bg-[#070d19]/90 py-2 pr-9 pl-10 text-xs text-white placeholder-slate-400 transition focus:border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-200/25"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <span className="font-mono text-[11px] text-slate-300/80 tabular-nums">
          Showing {filteredProjects.length} of {currentProjects.length}
        </span>
      </div>

      {/* Category pills (single horizontal row on mobile to reduce vertical clutter) */}
      <div className="scrollbar-none -mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedProjCategory(cat)}
            className={`min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition ${
              selectedProjCategory === cat
                ? "border-white bg-white font-semibold text-[#04070d]"
                : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#070d19]/60 p-12 text-center">
          <p className="font-mono text-xs text-slate-300">No projects match your current search or filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedProjCategory("ALL");
              setSearchQuery("");
            }}
            className="mt-4 min-h-[38px] cursor-pointer rounded-lg border border-white/15 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/10"
          >
            Reset filters
          </button>
        </div>
      ) : layoutMode === "carousel" ? (
        <div className="space-y-4">
          <div
            ref={carouselRef}
            onScroll={() => {
              if (!carouselRef.current) return;
              const idx = Math.round(carouselRef.current.scrollLeft / 336);
              if (idx >= 0 && idx < filteredProjects.length && idx !== activeIndex) {
                setActiveIndex(idx);
              }
            }}
            className="scrollbar-none flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-1 pb-4 pt-2"
          >
            {filteredProjects.map((project, idx) => (
              <div key={project.id} className="shrink-0 snap-center">
                <ProjectCard
                  project={project}
                  imageUrl={getProjectImageUrl(project)}
                  onClick={() => setSelectedProject(project)}
                  onCompileSpec={setSpecProject}
                  index={idx}
                  isCarousel
                  tiltAngle={Math.max(-3, Math.min(3, (idx - activeIndex) * 1.4))}
                  cardThemeMode={cardThemeMode}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#081020] text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <span className="font-mono text-xs text-slate-300 tabular-nums">
              {activeIndex + 1} / {filteredProjects.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToCard(Math.min(filteredProjects.length - 1, activeIndex + 1))}
              disabled={activeIndex >= filteredProjects.length - 1}
              aria-label="Next project"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#081020] text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              imageUrl={getProjectImageUrl(project)}
              onClick={() => setSelectedProject(project)}
              onCompileSpec={setSpecProject}
              index={idx}
              isCarousel={false}
              cardThemeMode={cardThemeMode}
            />
          ))}
        </div>
      )}

      {/* Case-study detail dossier modal (portaled above HeaderNav z-30 and chat launcher z-40) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-cursor="native"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          >
            <div onClick={() => setSelectedProject(null)} className="absolute inset-0 bg-black/82 backdrop-blur-md" />
            <motion.div
              ref={projectModalRef}
              tabIndex={-1}
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="card-specular relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#060b16]/98 shadow-2xl focus:outline-none"
            >
              {/* Compact preview banner with overlay meta & close button */}
              <div className="relative shrink-0 overflow-hidden border-b border-white/10 bg-[#040812]">
                {!modalImgFailed && (
                  <img
                    src={getProjectImageUrl(selectedProject)}
                    alt={`${selectedProject.title} banner`}
                    referrerPolicy="no-referrer"
                    onError={() => setModalImgFailed(true)}
                    className="h-32 w-full object-cover opacity-35 sm:h-36"
                  />
                )}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none ${
                    modalImgFailed ? "hidden" : "absolute inset-0 bg-gradient-to-t from-[#060b16] via-[#060b16]/75 to-[#040812]/60"
                  }`}
                />
                <div
                  className={`${
                    modalImgFailed ? "relative p-5 sm:p-6" : "absolute inset-0 flex flex-col justify-between p-5 sm:px-6 sm:py-5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-sky-200/30 bg-[#070f1e]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-200 backdrop-blur-md">
                        {selectedProject.category}
                      </span>
                      <span className="rounded-md border border-white/12 bg-[#070f1e]/75 px-2 py-0.5 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                        {selectedProject.id.toUpperCase()}
                      </span>
                      {selectedIndex >= 0 && (
                        <span className="hidden rounded-md border border-white/10 bg-[#070f1e]/60 px-2 py-0.5 font-mono text-[10px] text-slate-400 tabular-nums sm:inline">
                          {selectedIndex + 1} / {filteredProjects.length}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <kbd className="hidden rounded-md border border-white/15 bg-[#070f1e]/75 px-1.5 py-0.5 font-mono text-[9px] text-slate-400 sm:inline">
                        ESC
                      </kbd>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        aria-label="Close project details"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#070f1e]/85 text-slate-200 backdrop-blur-md transition hover:border-white/30 hover:bg-white/15 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <h3
                    id="project-modal-title"
                    className={`font-display text-xl font-bold tracking-[-0.025em] text-white sm:text-2xl ${
                      modalImgFailed ? "mt-3" : ""
                    }`}
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-5 text-sm sm:p-6">
                <p className="max-w-[62ch] text-[14px] leading-[1.65] text-slate-200/90">
                  {selectedProject.description}
                </p>

                {/* Visual Architecture Node Pipeline */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                      <Terminal className="h-3.5 w-3.5 text-sky-200" /> System Architecture Flow
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopyBlueprint(selectedProject.architecture)}
                      className="inline-flex min-h-[30px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10"
                    >
                      {copied ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                      {copied ? "Copied" : "Copy flow"}
                    </button>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#03060c]/95 p-4">
                    <div className="flex flex-wrap items-center gap-y-2.5 gap-x-1.5">
                      {selectedProject.architecture
                        .split(/\s*->\s*|\s*→\s*/)
                        .filter(Boolean)
                        .map((step, idx, arr) => (
                          <React.Fragment key={`${step}-${idx}`}>
                            <span className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200/20 bg-[#0a1428] px-3 py-1.5 font-mono text-[11px] font-medium text-sky-100 shadow-sm">
                              <span className="text-[9px] text-sky-300/60 tabular-nums">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              {step}
                            </span>
                            {idx < arr.length - 1 && (
                              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-sky-300/55" />
                            )}
                          </React.Fragment>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Numbered Key Modules */}
                <div className="space-y-2.5">
                  <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                    <Layers className="h-3.5 w-3.5 text-sky-200" /> Key Modules
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selectedProject.modules.map((mod, idx) => (
                      <div
                        key={mod}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.025] px-3.5 py-3 transition hover:border-sky-200/25"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-sky-200/20 bg-sky-200/10 font-mono text-[9.5px] font-bold text-sky-200 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-[11.5px] leading-snug text-slate-100">{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Left-accent Engineering Challenge Callout */}
                <div className="rounded-2xl border border-white/10 border-l-2 border-l-sky-300/70 bg-white/[0.025] p-4">
                  <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-sky-200">
                    <AlertTriangle className="h-3.5 w-3.5" /> Engineering Challenge
                  </span>
                  <p className="mt-2 text-xs leading-[1.65] text-slate-200/90">{selectedProject.challenges}</p>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2">
                  <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                    Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer: Prev/Next deck navigation + primary actions */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 bg-[#050914] px-4 py-3.5 sm:px-5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!canStepPrev}
                    onClick={() => handleStepProject(-1)}
                    aria-label="Previous project"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[11px] text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={!canStepNext}
                    onClick={() => handleStepProject(1)}
                    aria-label="Next project"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[11px] text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  {selectedProject.demoUrl &&
                    selectedProject.demoUrl !== selectedProject.githubUrl &&
                    /^https?:\/\//i.test(selectedProject.demoUrl) && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 font-mono text-[11px] text-white transition hover:bg-white/10"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live
                      </a>
                    )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 font-mono text-[11px] text-white transition hover:bg-white/10"
                    >
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSpecProject(selectedProject)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-sky-200/30 bg-sky-200/12 px-3 font-mono text-[11px] font-semibold text-sky-100 transition hover:bg-sky-200/22"
                  >
                    <Cpu className="h-3.5 w-3.5" /> Compile Spec
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onAskAi(`Explain the architecture and key trade-offs of ${title}`);
                    }}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Ask Ravi AI
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>,
          document.body
        )}

      <AiSpecModal
        isOpen={Boolean(specProject)}
        onClose={() => setSpecProject(null)}
        project={specProject}
        onAskAi={onAskAi}
      />
    </div>
  );
}
