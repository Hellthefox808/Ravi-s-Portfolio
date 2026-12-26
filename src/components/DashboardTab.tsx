import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Activity,
  Award,
  Briefcase,
  Calendar,
  Check,
  ChevronRight,
  Code,
  Copy,
  Cpu,
  Database,
  FileDown,
  Github,
  Globe,
  Linkedin,
  MessageSquare,
} from "lucide-react";
import { PORTFOLIO_METRICS } from "../data";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../constants";
import type { ActiveTab } from "../types";
import TiltCard from "./TiltCard";

interface DashboardTabProps {
  setActiveTab: (tab: ActiveTab) => void;
  setIsAiOpen: (open: boolean) => void;
}

export default function DashboardTab({ setActiveTab, setIsAiOpen }: DashboardTabProps) {
  const [hoveredSatellite, setHoveredSatellite] = useState<"skills" | "projects" | "timeline" | null>(null);
  const [orbitHovered, setOrbitHovered] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();

  const orbitPaused = orbitHovered || hoveredSatellite !== null || Boolean(prefersReducedMotion);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handlePrintResume = () => {
    setActiveTab("timeline");
    window.setTimeout(() => window.print(), 250);
  };

  return (
    <motion.div
      id="dashboard-tab"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
    >
      {/* Left column: Identity, concise natural bio, and primary CTAs */}
      <div className="flex flex-col justify-center lg:col-span-5 xl:col-span-4">
        <div className="mb-4 flex items-center gap-2">
          <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="whitespace-nowrap rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-200 sm:tracking-[0.22em]">
            <span className="sm:hidden">Ranchi, India · Open to Work</span>
            <span className="hidden sm:inline">Ranchi, India · Open to Internships &amp; Roles</span>
          </span>
        </div>

        {/* Profile photo card with dark vignette blending and subtle 3D tilt */}
        <div className="group relative mb-6 h-40 w-40 sm:h-44 sm:w-44">
          <TiltCard className="h-full w-full rounded-3xl border border-white/15 bg-[#0a1222]/90 p-1.5 shadow-2xl">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[18px] border border-white/10 bg-[#050a14]">
              {avatarFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-center font-mono">
                  <span className="font-display text-4xl font-bold text-white">R</span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-400">Ravi Singh</span>
                </div>
              ) : (
                <img
                  src={SOCIAL_LINKS.avatar}
                  alt="Portrait of Ravi Ranjan Singh"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top brightness-[0.94] contrast-[1.05] transition-transform duration-500 group-hover:scale-105"
                  onError={() => setAvatarFailed(true)}
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[18px] shadow-[inset_0_0_28px_rgba(4,7,13,0.55)] bg-gradient-to-t from-[#04070d]/80 via-[#04070d]/10 to-[#04070d]/25"
              />
              <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 rounded-md border border-white/15 bg-[#04070d]/88 px-2 py-0.5 font-mono text-[9px] font-semibold text-slate-200 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>23.34° N</span>
              </div>
            </div>
          </TiltCard>
        </div>

        <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl xl:text-[56px]">
          Ravi Ranjan
          <span className="block text-sky-200">Singh</span>
        </h1>

        <p className="mt-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300">
          Software Engineering · Applied AI · Cloud Computing
        </p>

        <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-slate-200/90">
          B.Tech Computer Science student at Sarala Birla University focused on building reliable
          full-stack software, offline-first AI systems, and secure cloud and network architectures.
        </p>

        <p className="mt-3.5 max-w-[48ch] border-l-2 border-sky-300/45 pl-3.5 text-xs leading-relaxed text-slate-300/85">
          Grounded in Data Structures &amp; Algorithms with hands-on experience across React 19,
          TypeScript, Node.js, Python, Cisco CCNA labs, and BSNL optical telecom infrastructure.
        </p>

        {/* Primary calls to action */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setIsAiOpen(true)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-white px-4.5 py-2.5 text-xs font-semibold text-[#04070d] shadow-lg transition hover:bg-slate-200 active:scale-[0.98]"
          >
            <MessageSquare className="h-3.5 w-3.5" /> Ask Ravi AI
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-sky-300/45 hover:bg-white/[0.11] active:scale-[0.98]"
          >
            <Code className="h-3.5 w-3.5 text-sky-200" /> View Projects
          </button>
          <button
            type="button"
            onClick={handlePrintResume}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-white/12 bg-transparent px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/[0.04] hover:text-white active:scale-[0.98]"
          >
            <FileDown className="h-3.5 w-3.5" /> Resume PDF
          </button>
        </div>

        {/* Instant recruiter links */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] text-slate-300 transition hover:border-white/25 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" /> GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] text-slate-300 transition hover:border-white/25 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" /> LinkedIn
          </a>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            aria-label="Copy email address"
            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] text-slate-300 transition hover:border-white/25 hover:text-white"
          >
            {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedEmail ? "Email Copied" : "Copy Email"}</span>
          </button>
        </div>
      </div>

      {/* Center column: Responsive 3D-feel orbital constellation (pauses cleanly on hover anywhere inside ring) */}
      <div className="flex flex-col items-center justify-center py-2 lg:col-span-4 xl:col-span-5">
        <div
          onMouseEnter={() => setOrbitHovered(true)}
          onMouseLeave={() => setOrbitHovered(false)}
          className="flex h-[250px] w-full items-center justify-center sm:h-[310px] md:h-[340px]"
        >
          <div
            className={`relative h-80 w-80 shrink-0 origin-center scale-[0.74] rounded-full sm:scale-90 md:scale-100 ${
              orbitPaused ? "" : "animate-orbit-cw"
            }`}
            style={{ animationPlayState: orbitPaused ? "paused" : "running" }}
          >
            {/* Concentric orbital rings */}
            <div className="pointer-events-none absolute inset-0 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute inset-9 rounded-full border border-dashed border-white/10" />
            <div className="pointer-events-none absolute inset-[34px] rounded-full border border-sky-200/15" />

            {/* Connector lines */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 320 320" aria-hidden="true">
              <path
                d="M 160,160 L 160,34"
                stroke={hoveredSatellite === "skills" ? "rgba(186,230,253,0.95)" : "rgba(147,197,253,0.28)"}
                strokeWidth={hoveredSatellite === "skills" ? "2" : "1.2"}
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M 160,160 L 54,234"
                stroke={hoveredSatellite === "projects" ? "rgba(186,230,253,0.95)" : "rgba(147,197,253,0.28)"}
                strokeWidth={hoveredSatellite === "projects" ? "2" : "1.2"}
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M 160,160 L 266,234"
                stroke={hoveredSatellite === "timeline" ? "rgba(186,230,253,0.95)" : "rgba(147,197,253,0.28)"}
                strokeWidth={hoveredSatellite === "timeline" ? "2" : "1.2"}
                strokeDasharray="4 4"
                fill="none"
              />
            </svg>

            {/* Central core */}
            <div
              className={`absolute top-1/2 left-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-[#0f1a30] to-[#050a14] shadow-2xl ${
                orbitPaused ? "" : "animate-orbit-ccw"
              }`}
              style={{ animationPlayState: orbitPaused ? "paused" : "running" }}
            >
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Cpu className={`h-8 w-8 transition-colors ${hoveredSatellite ? "text-sky-200" : "text-slate-300"}`} />
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                  {hoveredSatellite === "timeline" ? "experience" : hoveredSatellite ?? "ravios core"}
                </span>
              </div>
            </div>

            {/* Satellite 1: Skills */}
            <div
              className={`absolute z-20 ${orbitPaused ? "" : "animate-orbit-ccw-translated"}`}
              style={{
                left: "160px",
                top: "34px",
                transform: "translate(-50%, -50%)",
                animationPlayState: orbitPaused ? "paused" : "running",
              }}
            >
              <button
                id="skills-matrix-btn"
                type="button"
                onClick={() => setActiveTab("skills")}
                onMouseEnter={() => setHoveredSatellite("skills")}
                onMouseLeave={() => setHoveredSatellite(null)}
                onFocus={() => setHoveredSatellite("skills")}
                onBlur={() => setHoveredSatellite(null)}
                className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-[#070f1e]/95 px-3.5 py-2 font-mono text-[10px] font-semibold text-white shadow-xl backdrop-blur-md transition hover:border-sky-200 hover:bg-white hover:text-[#04070d]"
              >
                <Globe className="h-3.5 w-3.5" /> Skills <ChevronRight className="h-3 w-3 opacity-60" />
              </button>
            </div>

            {/* Satellite 2: Projects */}
            <div
              className={`absolute z-20 ${orbitPaused ? "" : "animate-orbit-ccw-translated"}`}
              style={{
                left: "54px",
                top: "234px",
                transform: "translate(-50%, -50%)",
                animationPlayState: orbitPaused ? "paused" : "running",
              }}
            >
              <button
                id="projects-universe-btn"
                type="button"
                onClick={() => setActiveTab("projects")}
                onMouseEnter={() => setHoveredSatellite("projects")}
                onMouseLeave={() => setHoveredSatellite(null)}
                onFocus={() => setHoveredSatellite("projects")}
                onBlur={() => setHoveredSatellite(null)}
                className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-[#070f1e]/95 px-3.5 py-2 font-mono text-[10px] font-semibold text-white shadow-xl backdrop-blur-md transition hover:border-sky-200 hover:bg-white hover:text-[#04070d]"
              >
                <Code className="h-3.5 w-3.5" /> Projects <ChevronRight className="h-3 w-3 opacity-60" />
              </button>
            </div>

            {/* Satellite 3: Experience */}
            <div
              className={`absolute z-20 ${orbitPaused ? "" : "animate-orbit-ccw-translated"}`}
              style={{
                left: "266px",
                top: "234px",
                transform: "translate(-50%, -50%)",
                animationPlayState: orbitPaused ? "paused" : "running",
              }}
            >
              <button
                id="experience-node-btn"
                type="button"
                onClick={() => setActiveTab("timeline")}
                onMouseEnter={() => setHoveredSatellite("timeline")}
                onMouseLeave={() => setHoveredSatellite(null)}
                onFocus={() => setHoveredSatellite("timeline")}
                onBlur={() => setHoveredSatellite(null)}
                className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-[#070f1e]/95 px-3.5 py-2 font-mono text-[10px] font-semibold text-white shadow-xl backdrop-blur-md transition hover:border-sky-200 hover:bg-white hover:text-[#04070d]"
              >
                <Calendar className="h-3.5 w-3.5" /> Experience <ChevronRight className="h-3 w-3 opacity-60" />
              </button>
            </div>
          </div>
        </div>

        {/* Status dossier */}
        <div className="card-specular mt-4 min-h-[88px] w-full max-w-sm rounded-2xl border border-white/[0.09] bg-[#070e1c]/85 p-4 text-center backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={hoveredSatellite ?? "default"}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-1"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-200">
                {hoveredSatellite === "skills" && "Skills Matrix & Blueprint Catalog"}
                {hoveredSatellite === "projects" && "Flagship Projects & Innovation Index"}
                {hoveredSatellite === "timeline" && "Experience, Timeline & Resume"}
                {!hoveredSatellite && "Interactive Portfolio Hub"}
              </p>
              <p className="text-xs leading-relaxed text-slate-300/85">
                {hoveredSatellite === "skills" &&
                  "Explore core engineering proficiencies, radar breakdown, and project blueprint ideas."}
                {hoveredSatellite === "projects" &&
                  "Browse 20 cataloged projects across Applied AI, Full-Stack, Networking, and Data Science."}
                {hoveredSatellite === "timeline" &&
                  "Review 6 verified LinkedIn roles across PravRaha, BSNL, Cognifyz, NCC Under Officer/Sergeant, and SBU Volunteer Lead."}
                {!hoveredSatellite &&
                  "Hover anywhere in the ring or focus a satellite to pause and jump directly to a section."}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right column: Derived, verified portfolio counts */}
      <div className="flex flex-col gap-3.5 lg:col-span-3">
        <TiltCard
          onClick={() => setActiveTab("projects")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("projects");
            }
          }}
          className="card-specular cursor-pointer rounded-2xl border border-white/[0.09] bg-[#081020]/85 p-5 transition hover:border-sky-200/35"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300/85">
              Cataloged Projects
            </span>
            <Code className="h-4 w-4 text-sky-200" />
          </div>
          <div className="flex items-end justify-between">
            <span className="font-display text-4xl font-bold text-white tabular-nums">{PORTFOLIO_METRICS.projects}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Repositories</span>
          </div>
        </TiltCard>

        <TiltCard
          onClick={() => setActiveTab("skills")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("skills");
            }
          }}
          className="card-specular cursor-pointer rounded-2xl border border-white/[0.09] bg-[#081020]/85 p-5 transition hover:border-sky-200/35"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300/85">
              Tools &amp; Frameworks
            </span>
            <Database className="h-4 w-4 text-sky-200" />
          </div>
          <div className="flex items-end justify-between">
            <span className="font-display text-4xl font-bold text-white tabular-nums">{PORTFOLIO_METRICS.technologies}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Unique Tags</span>
          </div>
        </TiltCard>

        <TiltCard
          onClick={() => setActiveTab("certificates")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("certificates");
            }
          }}
          className="card-specular cursor-pointer rounded-2xl border border-white/[0.09] bg-[#081020]/85 p-5 transition hover:border-sky-200/35"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300/85">
              Verified Credentials
            </span>
            <Award className="h-4 w-4 text-sky-200" />
          </div>
          <div className="flex items-end justify-between">
            <span className="font-display text-4xl font-bold text-white tabular-nums">
              {PORTFOLIO_METRICS.verifiedCredentials}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">AWS &amp; Cisco</span>
          </div>
        </TiltCard>

        <TiltCard
          onClick={() => setActiveTab("timeline")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("timeline");
            }
          }}
          className="card-specular flex cursor-pointer items-center gap-3.5 rounded-2xl border border-white/[0.09] bg-[#070e1c]/80 p-4 transition hover:border-sky-200/35"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-200">
            <Briefcase className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-300/80">Applied Roles</p>
            <p className="truncate text-xs font-semibold text-white">
              {PORTFOLIO_METRICS.experienceRoles} Internships &amp; Leadership Roles
            </p>
          </div>
        </TiltCard>

        <TiltCard
          onClick={() => setActiveTab("timeline")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("timeline");
            }
          }}
          className="card-specular flex cursor-pointer items-center gap-3.5 rounded-2xl border border-white/[0.09] bg-[#070e1c]/80 p-4 transition hover:border-sky-200/35"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-300">
            <Activity className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-300/80">Academic Track</p>
            <p className="truncate text-xs font-semibold text-white">B.Tech CSE · 2023–2027</p>
          </div>
        </TiltCard>
      </div>
    </motion.div>
  );
}
