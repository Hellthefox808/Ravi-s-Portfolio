import React, { useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, Code2, Cpu, ExternalLink, Github } from "lucide-react";
import type { Project } from "../types";

export interface ProjectCardProps {
  project: Project;
  imageUrl: string;
  onClick: () => void;
  onCompileSpec?: (project: Project) => void;
  index?: number;
  isCarousel?: boolean;
  tiltAngle?: number;
  cardThemeMode?: "dark" | "light";
}

function getCardBadge(project: Project): string {
  const t = project.title.toLowerCase();
  if (t.includes("shivi") && !t.includes("ai")) return "OFFLINE MESH";
  if (t.includes("ncc") || t.includes("cmas")) return "COMMAND PLATFORM";
  if (t.includes("shivi ai")) return "MULTILINGUAL AI";
  if (t.includes("biotrack")) return "4D KINEMATICS";
  if (t.includes("estate")) return "ML VALUATION";
  if (t.includes("pravraha")) return "AI REVOPS";
  if (t.includes("vogo")) return "ENCRYPTED VAULT";
  if (t.includes("bsnl")) return "TELECOM GPON";
  if (t.includes("cisco") || t.includes("ospf")) return "NETWORK LAB";
  if (t.includes("aws")) return "CLOUD SECURITY";
  return project.category.toUpperCase();
}

function isRealExternalUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export default function ProjectCard({
  project,
  imageUrl,
  onClick,
  onCompileSpec,
  index = 0,
  isCarousel = true,
  tiltAngle = 0,
  cardThemeMode = "dark",
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isLight = cardThemeMode === "light";
  const badge = getCardBadge(project);
  const showLiveDemo = isRealExternalUrl(project.demoUrl) && project.demoUrl !== project.githubUrl;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      onClick={onClick}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${project.title}`}
      animate={{
        y: prefersReducedMotion ? 0 : isHovered ? -6 : 0,
        rotate: prefersReducedMotion ? 0 : isHovered ? 0 : isCarousel ? tiltAngle : 0,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border p-5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
        isLight
          ? index % 2 === 0
            ? "border-slate-200 bg-[#f4f7fb] text-[#091224] shadow-xl hover:border-slate-400"
            : "border-slate-200 bg-white text-[#091224] shadow-xl hover:border-slate-400"
          : "card-specular border-white/[0.09] bg-gradient-to-b from-[#0d172c]/92 to-[#050a14]/96 text-slate-100 hover:border-sky-200/35"
      } ${
        isCarousel
          ? "h-[430px] w-[280px] min-w-[280px] sm:h-[450px] sm:w-[316px] sm:min-w-[316px]"
          : "h-[430px] w-full"
      }`}
    >
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
              isLight ? "text-slate-600" : "text-sky-200/85"
            }`}
          >
            {badge}
          </span>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${isLight ? "bg-[#0d1c36]" : "bg-sky-200/70"}`}
          />
        </div>
        <h3
          className={`line-clamp-2 font-display text-lg font-bold leading-snug tracking-tight ${
            isLight ? "text-[#060f20]" : "text-white"
          }`}
        >
          {project.title}
        </h3>
      </div>

      {/* Media container with resilient fallback */}
      <div
        className={`relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-2xl border ${
          isLight ? "border-slate-200 bg-slate-100" : "border-white/10 bg-[#050b16]"
        }`}
      >
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0b1528] to-[#04070d] p-4 text-center">
            <Code2 className="h-7 w-7 text-sky-200/80" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-300">
              {project.category}
            </span>
          </div>
        ) : (
          <img
            src={imageUrl}
            alt={`${project.title} preview`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070d]/55 via-transparent to-transparent" />

        {/* Quick actions */}
        <div className="absolute right-2 bottom-2 flex items-center gap-1.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          {isRealExternalUrl(project.githubUrl) && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${project.title} on GitHub`}
              title="View on GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#04070d]/90 text-white backdrop-blur-md transition hover:bg-white hover:text-[#04070d]"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          )}
          {showLiveDemo && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open live demo for ${project.title}`}
              title="Live demo"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#04070d]/90 text-white backdrop-blur-md transition hover:bg-white hover:text-[#04070d]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {onCompileSpec && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCompileSpec(project);
              }}
              aria-label={`Compile technical spec for ${project.title}`}
              title="Compile spec"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#04070d]/90 text-sky-200 backdrop-blur-md transition hover:bg-sky-200 hover:text-[#04070d]"
            >
              <Cpu className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Description */}
      <p
        className={`mt-2 line-clamp-2 text-xs leading-relaxed ${
          isLight ? "text-slate-600" : "text-slate-300/90"
        }`}
      >
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {project.techStack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${
              isLight
                ? "border-slate-200 bg-slate-100 text-slate-700"
                : "border-white/10 bg-white/[0.04] text-slate-300"
            }`}
          >
            {tech}
          </span>
        ))}
        {project.techStack.length > 3 && (
          <span
            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
              isLight ? "text-slate-500" : "text-slate-400"
            }`}
          >
            +{project.techStack.length - 3}
          </span>
        )}
      </div>

      {/* Footer action */}
      <div className={`mt-2 border-t pt-2.5 text-center ${isLight ? "border-slate-200" : "border-white/10"}`}>
        <span
          className={`inline-flex items-center justify-center gap-1 text-xs font-semibold ${
            isLight ? "text-[#0b1f44]" : "text-sky-200 group-hover:text-white"
          }`}
        >
          View architecture <ChevronDown className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.div>
  );
}
