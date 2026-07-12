import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  Code,
  Database,
  Award,
  Cpu,
  Globe,
  Shield,
  Network,
  ChevronRight,
  MessageSquare,
  Github
} from "lucide-react";
import { PORTFOLIO_METRICS } from "../data";
import type { ActiveTab } from "../types";

interface DashboardTabProps {
  setActiveTab: (tab: ActiveTab) => void;
  setNetsecSubTab: (subTab: "networking" | "security" | "blueprints") => void;
  setIsAiOpen: (open: boolean) => void;
}

export default function DashboardTab({
  setActiveTab,
  setNetsecSubTab,
  setIsAiOpen
}: DashboardTabProps) {
  const [hoveredSatellite, setHoveredSatellite] = useState<"skills" | "security" | "network" | null>(null);

  return (
    <motion.div
      id="dashboard-tab"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.15 }
        }
      }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      {/* Left Column: Hero branding */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
        }}
        className="lg:col-span-5 xl:col-span-4 flex flex-col justify-center"
      >
        <span className="text-sky-500 font-mono text-xs tracking-[0.4em] mb-4 block uppercase font-bold">
          ESTABLISHED RANCHI_INDIA
        </span>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tighter leading-[1.05] mb-6">
          RAVI RANJAN{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-slate-500">
            SINGH
          </span>
        </h1>

        <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 font-light">
          I am a <strong className="text-white font-semibold">B.Tech Computer Science student</strong> specializing in <span className="text-sky-400 font-medium">Data Science</span> and <span className="text-purple-400 font-medium">Cloud Computing</span>, with a strong interest in building scalable systems, solving complex problems, and continuously learning how technology shapes the world around us.
        </p>

        {/* Enhanced Bio & Professional Statement */}
        <div className="space-y-4 mb-8">
          <p className="text-slate-400 text-[13px] leading-relaxed border-l-2 border-sky-500/40 pl-4">
            My foundation is built on <strong className="text-slate-200">Data Structures & Algorithms</strong>, which has taught me to approach challenges with structure, logic, and clarity. Over time, this has led me to explore Data Science, Artificial Intelligence, Cloud Computing, Cybersecurity, and Networking—areas where I enjoy turning ideas into practical solutions.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2">
            <div className="bg-white/3 border border-white/5 rounded-xl p-3.5 hover:border-purple-500/20 transition-all">
              <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider block mb-1">CORE INTERESTS</span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li className="flex items-start gap-1.5">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-slate-200">Data Science & AI:</strong> Using data to uncover insights and build intelligent applications.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-slate-200">Cloud Computing:</strong> Exploring scalable, reliable, and cloud-native solutions.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-slate-200">Cybersecurity & Networking:</strong> Understanding how systems communicate, operate, and stay secure.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/3 border border-white/5 rounded-xl p-3.5 hover:border-sky-400/20 transition-all">
              <span className="text-[10px] font-mono text-sky-400 uppercase tracking-wider block mb-1">CISCO & CERTIFICATIONS</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                I hold <strong className="text-slate-100">7 Cisco Networking Academy certifications</strong>, including the complete <span className="text-sky-400 font-medium">CCNA learning pathway</span>, along with certifications in Data Science, Modern AI, and Python. These certifications have strengthened both my technical knowledge and my commitment to continuous growth.
              </p>
            </div>

            <div className="bg-white/3 border border-white/5 rounded-xl p-3.5 hover:border-emerald-500/20 transition-all">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block mb-1">COLLABORATION & VALUES</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Beyond technical skills, I enjoy working with people, leading initiatives, and contributing to projects where collaboration and execution matter. I believe strong teams are built on accountability, communication, and a shared commitment to excellence.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Call to Actions */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setIsAiOpen(true)}
            className="px-6 py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-slate-200 transition-all shadow-[0_4px_20px_rgba(255,255,255,0.15)] flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Initiate AI Chat
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className="px-6 py-3 bg-white/5 border border-white/10 text-white font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Code className="w-3.5 h-3.5" /> View Project Universe
          </button>
        </div>


      </motion.div>

      <motion.div 
        variants={{
          hidden: { opacity: 0, scale: 0.95 },
          visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
        }}
        className="lg:col-span-4 xl:col-span-5 flex flex-col items-center justify-center py-6 relative"
      >
        <div className="relative w-80 h-80 rounded-full flex items-center justify-center bg-slate-950/30">
          
          {/* Holographic Radar Circular Sweeps */}
          <div className="absolute inset-0 rounded-full border border-slate-900/40 pointer-events-none z-0" />
          <div className="absolute inset-10 rounded-full border border-slate-900/30 pointer-events-none z-0" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
            className="absolute inset-16 rounded-full border border-dashed border-purple-500/5 pointer-events-none z-0"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 75, ease: "linear" }}
            className="absolute inset-24 rounded-full border border-dashed border-cyan-500/5 pointer-events-none z-0"
          />

          {/* SVG Connector Pathways */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" viewBox="0 0 320 320">
            <defs>
              <linearGradient id="cyan-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="rose-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="blue-gradient" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Skills Galaxy Line */}
            <motion.path
              d="M 160,160 L 160,25"
              stroke={hoveredSatellite === "skills" ? "url(#cyan-gradient)" : "rgba(255,255,255,0.06)"}
              strokeWidth={hoveredSatellite === "skills" ? "2.5" : "1"}
              strokeDasharray={hoveredSatellite === "skills" ? "6,4" : "2,6"}
              animate={hoveredSatellite === "skills" ? { strokeDashoffset: [0, -20] } : { strokeDashoffset: 0 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              fill="none"
            />
            {/* Skills Galaxy Data Signal Pulse */}
            <motion.path
              d="M 160,160 L 160,25"
              stroke="#22d3ee"
              strokeWidth="2"
              strokeDasharray="6, 160"
              animate={{ strokeDashoffset: [160, 0] }}
              transition={{ repeat: Infinity, duration: hoveredSatellite === "skills" ? 0.8 : 2.5, ease: "linear" }}
              fill="none"
              strokeLinecap="round"
              opacity={hoveredSatellite === "skills" ? 1 : 0.3}
            />

            {/* Cyber Sec Line */}
            <motion.path
              d="M 160,160 Q 220,180 270,255"
              stroke={hoveredSatellite === "security" ? "url(#rose-gradient)" : "rgba(255,255,255,0.06)"}
              strokeWidth={hoveredSatellite === "security" ? "2.5" : "1"}
              strokeDasharray={hoveredSatellite === "security" ? "6,4" : "2,6"}
              animate={hoveredSatellite === "security" ? { strokeDashoffset: [0, -20] } : { strokeDashoffset: 0 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              fill="none"
            />
            {/* Cyber Sec Data Signal Pulse */}
            <motion.path
              d="M 160,160 Q 220,180 270,255"
              stroke="#f43f5e"
              strokeWidth="2"
              strokeDasharray="6, 200"
              animate={{ strokeDashoffset: [200, 0] }}
              transition={{ repeat: Infinity, duration: hoveredSatellite === "security" ? 0.8 : 2.5, ease: "linear" }}
              fill="none"
              strokeLinecap="round"
              opacity={hoveredSatellite === "security" ? 1 : 0.3}
            />

            {/* Cisco Net Line */}
            <motion.path
              d="M 160,160 Q 100,180 50,255"
              stroke={hoveredSatellite === "network" ? "url(#blue-gradient)" : "rgba(255,255,255,0.06)"}
              strokeWidth={hoveredSatellite === "network" ? "2.5" : "1"}
              strokeDasharray={hoveredSatellite === "network" ? "6,4" : "2,6"}
              animate={hoveredSatellite === "network" ? { strokeDashoffset: [0, -20] } : { strokeDashoffset: 0 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              fill="none"
            />
            {/* Cisco Net Data Signal Pulse */}
            <motion.path
              d="M 160,160 Q 100,180 50,255"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="6, 200"
              animate={{ strokeDashoffset: [200, 0] }}
              transition={{ repeat: Infinity, duration: hoveredSatellite === "network" ? 0.8 : 2.5, ease: "linear" }}
              fill="none"
              strokeLinecap="round"
              opacity={hoveredSatellite === "network" ? 1 : 0.3}
            />
          </svg>

          {/* Central Multi-Layered Core System */}
          <div className="relative w-52 h-52 flex items-center justify-center z-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-white/5 pointer-events-none"
              style={{ borderWidth: "1.5px" }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-3 rounded-full border border-white/10 border-t-white/30 border-b-white/30 pointer-events-none"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="absolute inset-6 rounded-full border border-dashed border-white/15 pointer-events-none"
            />

            <motion.div
              whileHover={{ scale: 1.05 }}
              animate={{
                borderColor: hoveredSatellite === "skills" 
                  ? "rgba(34,211,238,0.5)" 
                  : hoveredSatellite === "security" 
                  ? "rgba(244,63,94,0.5)" 
                  : hoveredSatellite === "network" 
                  ? "rgba(59,130,246,0.5)" 
                  : "rgba(255,255,255,0.1)",
                boxShadow: hoveredSatellite === "skills" 
                  ? "0 0 50px rgba(34,211,238,0.3), inset 0 0 25px rgba(34,211,238,0.15)" 
                  : hoveredSatellite === "security" 
                  ? "0 0 50px rgba(244,63,94,0.3), inset 0 0 25px rgba(244,63,94,0.15)" 
                  : hoveredSatellite === "network" 
                  ? "0 0 50px rgba(59,130,246,0.3), inset 0 0 25px rgba(59,130,246,0.15)" 
                  : "0 0 30px rgba(255,255,255,0.02), inset 0 0 15px rgba(255,255,255,0.02)"
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-9 rounded-full bg-gradient-to-b from-slate-900/90 via-slate-950/95 to-black border flex flex-col items-center justify-center shadow-2xl cursor-pointer group"
            >
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/20" />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/20" />
              
              <motion.div
                animate={hoveredSatellite ? {
                  scale: [1, 1.08, 1],
                  rotate: [0, 3, -3, 0],
                } : {
                  scale: 1,
                  rotate: 0,
                }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <Cpu className={`w-10 h-10 transition-all duration-300 ${
                  hoveredSatellite === "skills" ? "text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]" :
                  hoveredSatellite === "security" ? "text-rose-400 drop-shadow-[0_0_12px_rgba(244,63,94,0.6)]" :
                  hoveredSatellite === "network" ? "text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]" :
                  "text-slate-400 group-hover:text-slate-300"
                }`} />
              </motion.div>
              <span className="text-[8px] font-mono mt-1.5 tracking-[0.2em] text-slate-500 font-bold uppercase select-none">
                {hoveredSatellite ? `${hoveredSatellite}_core` : "skills_core"}
              </span>
            </motion.div>
          </div>

          {/* Floating Node 1: SKILLS MATRIX */}
          <motion.button
            id="skills-matrix-btn"
            onClick={() => {
              setActiveTab("skills");
            }}
            onMouseEnter={() => setHoveredSatellite("skills")}
            onMouseLeave={() => setHoveredSatellite(null)}
            whileHover={{ scale: 1.05, y: -4 }}
            animate={{ y: [0, -3, 0] }}
            transition={{
              y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
              default: { duration: 0.2 }
            }}
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-950/85 border border-cyan-500/30 px-4 py-2.5 rounded-xl text-[10px] font-mono text-cyan-400 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] backdrop-blur-md transition-all flex items-center gap-2 z-20 cursor-pointer shadow-xl group/btn"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <Globe className="w-3.5 h-3.5 group-hover/btn:rotate-45 transition-transform duration-500" />
            <span className="font-bold tracking-wider">SKILLS MATRIX</span>
            <ChevronRight className="w-3 h-3 text-cyan-500/50 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
          </motion.button>

          {/* Floating Node 2: CYBER SEC */}
          <motion.button
            id="cyber-sec-btn"
            onClick={() => {
              setActiveTab("netsec");
              setNetsecSubTab("security");
            }}
            onMouseEnter={() => setHoveredSatellite("security")}
            onMouseLeave={() => setHoveredSatellite(null)}
            whileHover={{ scale: 1.05, y: -4 }}
            animate={{ y: [0, 3, 0] }}
            transition={{
              y: { repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 },
              default: { duration: 0.2 }
            }}
            className="absolute bottom-6 right-0 translate-x-1/3 bg-slate-950/85 border border-rose-500/30 px-4 py-2.5 rounded-xl text-[10px] font-mono text-rose-400 hover:text-white hover:border-rose-400 hover:shadow-[0_0_25px_rgba(244,63,94,0.4)] backdrop-blur-md transition-all flex items-center gap-2 z-20 cursor-pointer shadow-xl group/btn"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-400"></span>
            </span>
            <Shield className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform duration-300" />
            <span className="font-bold tracking-wider">CYBER_SEC</span>
            <ChevronRight className="w-3 h-3 text-rose-500/50 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
          </motion.button>

          {/* Floating Node 3: CISCO NET */}
          <motion.button
            id="cisco-net-btn"
            onClick={() => {
              setActiveTab("netsec");
              setNetsecSubTab("networking");
            }}
            onMouseEnter={() => setHoveredSatellite("network")}
            onMouseLeave={() => setHoveredSatellite(null)}
            whileHover={{ scale: 1.05, y: -4 }}
            animate={{ y: [0, 3, 0] }}
            transition={{
              y: { repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.5 },
              default: { duration: 0.2 }
            }}
            className="absolute bottom-6 left-0 -translate-x-1/3 bg-slate-950/85 border border-blue-500/30 px-4 py-2.5 rounded-xl text-[10px] font-mono text-blue-400 hover:text-white hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] backdrop-blur-md transition-all flex items-center gap-2 z-20 cursor-pointer shadow-xl group/btn"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span>
            </span>
            <Network className="w-3.5 h-3.5 group-hover/btn:rotate-90 transition-transform duration-500" />
            <span className="font-bold tracking-wider">CISCO_NET</span>
            <ChevronRight className="w-3 h-3 text-blue-500/50 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
          </motion.button>

        </div>

        {/* Telemetry Dossier Panel overlay on hover */}
        <div className="text-center mt-8 min-h-[64px] max-w-xs flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {hoveredSatellite === "skills" && (
              <motion.div
                key="skills-text"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-1"
              >
                <p className="text-xs text-cyan-400 uppercase tracking-widest font-mono font-bold flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  EXPLORE SKILLS MATRIX
                </p>
                <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                  Map and visualize 25+ key tools: Python, Machine Learning, Data Structures, React, and Backend scale frameworks.
                </p>
              </motion.div>
            )}
            {hoveredSatellite === "security" && (
              <motion.div
                key="security-text"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-1"
              >
                <p className="text-xs text-rose-400 uppercase tracking-widest font-mono font-bold flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                  EXPLORE SOC SECURITY
                </p>
                <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                  Simulate live intrusion alerts, configure firewall routing policies, and audit dynamic risk indices in real-time.
                </p>
              </motion.div>
            )}
            {hoveredSatellite === "network" && (
              <motion.div
                key="network-text"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-1"
              >
                <p className="text-xs text-blue-400 uppercase tracking-widest font-mono font-bold flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  EXPLORE CISCO NETWORK LAB
                </p>
                <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                  Inspect OSPF configurations, simulate packet propagation speeds, and view full CCNA pathway structures.
                </p>
              </motion.div>
            )}
            {!hoveredSatellite && (
              <motion.div
                key="default-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-1"
              >
                <p className="text-xs text-sky-400 uppercase tracking-widest font-mono font-bold">
                  SYSTEM_INTEGRATION_CORE
                </p>
                <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                  Hi, I'm Ravi Ranjan Singh. I build secure full-stack apps, Cisco network topologies, and AI-driven telemetry decks. Select any satellite above to boot a module.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Right Column: Premium Metric Indicators */}
      <motion.div 
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
        }}
        className="lg:col-span-3 xl:col-span-3 flex flex-col gap-4"
      >
        <div
          onClick={() => setActiveTab("projects")}
          className="p-5 rounded-2xl premium-card hover:border-blue-500/30 cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-mono text-blue-400 uppercase tracking-wider">
              COMPREHENSIVE_PROJECTS
            </span>
            <Code className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-extrabold font-mono text-white">{PORTFOLIO_METRICS.projects}+</h3>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">DEPLOYED</span>
          </div>
        </div>

        <div
          onClick={() => {
            setActiveTab("skills");
          }}
          className="p-5 rounded-2xl premium-card hover:border-purple-500/30 cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider">
              TECH_STACK_DENSITY
            </span>
            <Database className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-extrabold font-mono text-white">{PORTFOLIO_METRICS.technologies}+</h3>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">LANGUAGES</span>
          </div>
        </div>

        <div
          onClick={() => {
            setActiveTab("netsec");
            setNetsecSubTab("networking");
          }}
          className="p-5 rounded-2xl premium-card hover:border-sky-400/30 cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-mono text-sky-400 uppercase tracking-wider">
              ACCREDITED_CERTIFICATIONS
            </span>
            <Award className="w-4 h-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-extrabold font-mono text-white">{PORTFOLIO_METRICS.ciscoCertifications}+</h3>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">Cisco & Cloud</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Learning Commitment</p>
            <p className="text-sm font-mono text-slate-200 font-bold">{PORTFOLIO_METRICS.learningHours}+ Engineering Hours</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center border border-pink-500/20">
            <Github className="w-5 h-5 text-pink-400" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">GitHub Repository Index</p>
            <p className="text-sm font-mono text-slate-200 font-bold">{PORTFOLIO_METRICS.githubRepos}+ Active Repos</p>
          </div>
        </div>


      </motion.div>
    </motion.div>
  );
}
