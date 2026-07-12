import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code, ChevronRight, X, AlertTriangle, Github, MessageSquare } from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { BLUEPRINT_PROJECTS } from "../blueprintsData";
import { getCategoryColors } from "../constants";
import type { Project } from "../types";

interface ProjectsTabProps {
  selectedProjCategory: string;
  setSelectedProjCategory: (cat: string) => void;
  selectedProject: Project | null;
  setSelectedProject: (proj: Project | null) => void;
  projectsViewMode: "deployed" | "blueprints";
  setProjectsViewMode: (mode: "deployed" | "blueprints") => void;
  onAskAi: (prompt: string) => void;
}

const CORE_CATEGORIES = ["ALL", "AI", "Automation", "Data Science", "Cybersecurity", "Networking", "CRM", "Utilities", "Research"];
const BLUEPRINT_CATEGORIES = ["ALL", "Full-Stack & Web Systems", "Artificial Intelligence & ML", "Cybersecurity & Networking", "Mobile App Development", "Internet of Things & Cloud", "Generative AI & NLP", "Data Science & Analytics", "Cloud & DevOps Automation", "MarTech & B2B Funnels"];

export default function ProjectsTab({
  selectedProjCategory,
  setSelectedProjCategory,
  selectedProject,
  setSelectedProject,
  projectsViewMode,
  setProjectsViewMode,
  onAskAi
}: ProjectsTabProps) {
  const currentProjects = projectsViewMode === "deployed" ? PROJECTS_DATA : BLUEPRINT_PROJECTS;
  const categories = projectsViewMode === "deployed" ? CORE_CATEGORIES : BLUEPRINT_CATEGORIES;

  const filteredProjects = currentProjects.filter(
    (p) => selectedProjCategory === "ALL" || p.category === selectedProjCategory
  );

  return (
    <div id="projects-tab" className="space-y-8">
      {/* View Mode Toggle Sub-Header */}
      <div className="flex border-b border-white/5 pb-2 gap-6">
        <button
          onClick={() => {
            setProjectsViewMode("deployed");
            setSelectedProjCategory("ALL");
          }}
          className={`pb-2 px-1 text-xs md:text-sm font-mono tracking-wider transition-all border-b-2 outline-none cursor-pointer ${
            projectsViewMode === "deployed"
              ? "border-blue-500 text-white font-bold"
              : "border-transparent text-slate-500 hover:text-slate-300"
          }`}
        >
          CORE DEPLOYED SYSTEMS ({PROJECTS_DATA.length})
        </button>
        <button
          onClick={() => {
            setProjectsViewMode("blueprints");
            setSelectedProjCategory("ALL");
          }}
          className={`pb-2 px-1 text-xs md:text-sm font-mono tracking-wider transition-all border-b-2 outline-none cursor-pointer ${
            projectsViewMode === "blueprints"
              ? "border-purple-500 text-white font-bold"
              : "border-transparent text-slate-500 hover:text-slate-300"
          }`}
        >
          DOMAINS & INNOVATION INDEX ({BLUEPRINT_PROJECTS.length} BLUEPRINTS)
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs text-sky-400 font-mono tracking-widest uppercase">
            {projectsViewMode === "deployed" ? "CATALOGUE" : "BLUEPRINT INVENTORY"}
          </span>
          <h2 className="text-3xl font-display font-bold text-white mt-1">
            {projectsViewMode === "deployed" ? "Project Universe" : "Domain Innovation Index"}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {projectsViewMode === "deployed"
              ? "Fully implemented, active engineering repositories with structured architectures."
              : "Comprehensive collection of design patterns, technical stacks, and modular pipelines across core domains."}
          </p>
        </div>

        {/* Dynamic Categories filter */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedProjCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all focus:outline-none cursor-pointer ${
                selectedProjCategory === cat
                  ? projectsViewMode === "deployed"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "bg-purple-600 text-white shadow-lg shadow-purple-500/20"
                  : "bg-slate-900/80 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid with Staggered Entrance */}
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.04 } }
        }}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {filteredProjects.map((project) => {
          const colors = getCategoryColors(project.category);
          return (
            <motion.div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
              }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`group premium-card p-5 rounded-2xl flex flex-col justify-between h-[255px] cursor-pointer ${colors.border}`}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-[8px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full uppercase ${colors.badge}`}>
                    {project.category}
                  </span>
                  <Code className={`w-3.5 h-3.5 text-slate-500 transition-colors duration-300 ${colors.iconColor}`} />
                </div>
                <h3 className="text-base font-bold text-slate-200 group-hover:text-white transition-colors duration-300 line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-3 mt-2 font-light leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-[9px] font-mono text-slate-500 bg-slate-900/40 px-1.5 py-0.5 rounded border border-white/5">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-[9px] font-mono text-slate-500 bg-slate-900/40 px-1.5 py-0.5 rounded border border-white/5">+{project.techStack.length - 3}</span>
                  )}
                </div>
                <div className={`text-[10px] font-mono flex items-center gap-1 group-hover:underline transition-all duration-300 ${colors.exploreColor}`}>
                  Explore Pipeline Blueprint <ChevronRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Modal for Project Pipeline Architecture with Backdrop & Zoom Animation */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col shadow-2xl"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-900 flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-sky-950 text-sky-400 rounded-md">
                    PROJECT SPECIFICATION SHEET
                  </span>
                  <h3 className="text-xl font-bold text-white mt-2">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 bg-slate-900 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6 text-sm">
                {/* Description */}
                <div>
                  <span className="text-xs font-mono text-slate-500">DESCRIPTION</span>
                  <p className="text-slate-300 mt-1 font-light leading-relaxed">{selectedProject.description}</p>
                </div>

                {/* Architecture Pipeline Flow diagram */}
                <div>
                  <span className="text-xs font-mono text-slate-500 block mb-2">SYSTEM PIPELINE ARCHITECTURE</span>
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-900 font-mono text-xs text-sky-300 overflow-x-auto whitespace-nowrap">
                    {selectedProject.architecture}
                  </div>
                </div>

                {/* Modules & Components */}
                <div>
                  <span className="text-xs font-mono text-slate-500">CORE PIPELINE MODULES</span>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {selectedProject.modules.map((mod, i) => (
                      <div key={i} className="p-2.5 bg-slate-900/40 border border-slate-900 rounded-lg flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        <span className="text-xs font-mono text-slate-300">{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engineering Challenge */}
                <div className="p-4 bg-orange-950/20 border border-orange-500/20 rounded-xl">
                  <span className="text-xs font-mono text-orange-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> CRITICAL CHALLENGE OVERCOME
                  </span>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-light">
                    {selectedProject.challenges}
                  </p>
                </div>

                {/* Tech Stack */}
                <div>
                  <span className="text-xs font-mono text-slate-500">TECHNOLOGY COMPILATION</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-slate-900 text-xs font-mono text-slate-400 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-slate-900 bg-slate-950 flex justify-between gap-4">
                <span className="text-[10px] font-mono text-slate-500 flex items-center">
                  STATUS: PRODUCTION_STABLE
                </span>
                <div className="flex gap-2">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-slate-900 text-slate-300 hover:text-white rounded-lg text-xs font-mono flex items-center gap-1.5 border border-slate-800"
                    >
                      <Github className="w-3.5 h-3.5" /> GitHub Code
                    </a>
                  )}
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      onAskAi(`Explain the architecture of ${selectedProject.title}`);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-mono flex items-center gap-1.5 hover:bg-blue-500 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Ask Ravi AI
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
