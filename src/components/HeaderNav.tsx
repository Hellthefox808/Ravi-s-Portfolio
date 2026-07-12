import React from "react";
import { motion } from "motion/react";
import {
  Activity,
  Clock,
  Code,
  Award,
  Shield,
  Calendar,
  TrendingUp
} from "lucide-react";
import type { ActiveTab } from "../types";

interface HeaderNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  systemTime: string;
}

const NAV_TABS = [
  { id: "terminal" as const, label: "Dashboard", icon: Activity },
  { id: "projects" as const, label: "Project Universe", icon: Code },
  { id: "skills" as const, label: "Skills Matrix", icon: Award },
  { id: "netsec" as const, label: "Network & Security", icon: Shield },
  { id: "datascience" as const, label: "Data Science", icon: TrendingUp },
  { id: "timeline" as const, label: "Timeline & Resume", icon: Calendar }
];

const TAB_COLORS: Record<string, string> = {
  terminal: "from-pink-500/20 via-purple-500/25 to-pink-500/10 border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.2)]",
  projects: "from-amber-500/20 via-orange-500/25 to-amber-500/10 border-orange-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]",
  skills: "from-purple-500/20 via-pink-500/25 to-purple-500/10 border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]",
  netsec: "from-cyan-500/25 via-blue-500/20 to-rose-500/15 border-cyan-500/35 shadow-[0_0_15px_rgba(34,211,238,0.2)]",
  datascience: "from-indigo-500/20 via-blue-500/25 to-indigo-500/10 border-blue-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]",
  timeline: "from-emerald-500/20 via-teal-500/25 to-emerald-500/10 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
};

export default function HeaderNav({ activeTab, setActiveTab, systemTime }: HeaderNavProps) {
  return (
    <motion.header
      id="nav-container"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-30 border-b border-white/5 bg-slate-950/80 backdrop-blur-md sticky top-0 scanner-overlay"
    >
      {/* Top micro-laser visual separator */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="max-w-[1600px] 2xl:max-w-[1920px] mx-auto px-4 md:px-8 py-2.5 flex flex-col lg:flex-row justify-between items-center gap-4">
        {/* Left Branding & Mobile Clock Wrapper */}
        <div className="flex items-center justify-between w-full lg:w-auto shrink-0">
          {/* Logo brand */}
          <div className="flex items-center gap-3 select-none">
            <div className="relative w-10 h-10 flex items-center justify-center">
              {/* Spinning futuristic outer gear ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                className="absolute inset-0 rounded-xl border border-dashed border-cyan-400/40 pointer-events-none"
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.03, 1], opacity: 1 }}
                transition={{
                  scale: { repeat: Infinity, repeatType: "reverse", duration: 5, ease: "easeInOut" },
                  opacity: { duration: 0.8, ease: "easeOut" }
                }}
                className="w-8 h-8 bg-gradient-to-tr from-blue-600 via-sky-500 to-purple-600 rounded-lg flex items-center justify-center font-display font-black text-xs shadow-[0_0_20px_rgba(59,130,246,0.3)] border border-white/10 italic cursor-pointer text-white z-10"
              >
                R
              </motion.div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold tracking-wider text-xs uppercase text-white">RaviOS</span>
                <span className="bg-slate-900 border border-white/10 text-[8px] font-mono px-1 rounded text-slate-400">v1.2</span>
              </div>
              <p className="text-[8px] text-slate-500 font-mono tracking-wider font-bold">COSMIC PORTFOLIO SUITE</p>
            </div>
          </div>

          {/* Mobile Clock: only visible on smaller viewports */}
          <div className="lg:hidden flex items-center gap-2 text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-white/5 shadow-inner font-mono text-[9px] select-none">
            <Clock className="w-3 h-3 text-sky-400 animate-pulse" />
            <div>[SYS_CLK]: <span className="text-slate-300 font-bold">{systemTime || "CONNECTING..."}</span></div>
          </div>
        </div>

        {/* Dynamic Navigation Menu - single line, no wrapping, horizontal scroll on mobile */}
        <div 
          role="tablist"
          aria-label="Portfolio Sections"
          className="flex flex-row flex-nowrap max-w-full overflow-x-auto scrollbar-none gap-1 bg-slate-950/60 p-1 rounded-xl border border-white/5 shadow-inner w-full lg:w-auto"
        >
          {NAV_TABS.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`${tab.id}-tab`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-lg text-[10px] md:text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1.5 focus:outline-none relative cursor-pointer z-10 shrink-0 select-none ${
                  isActive ? "text-white font-bold" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTabPill"
                    className={`absolute inset-0 bg-gradient-to-r rounded-lg border -z-10 ${TAB_COLORS[tab.id]}`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <TabIcon className={`w-3.5 h-3.5 transition-transform duration-300 ${isActive ? "scale-110 text-white" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop Clock: hidden on smaller viewports */}
        <div className="hidden lg:flex items-center gap-2 text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-white/5 shadow-inner font-mono text-[9px] select-none">
          <Clock className="w-3 h-3 text-sky-400 animate-pulse" />
          <div>[SYS_CLK]: <span className="text-slate-300 font-bold">{systemTime || "CONNECTING..."}</span></div>
        </div>
      </div>
    </motion.header>
  );
}
