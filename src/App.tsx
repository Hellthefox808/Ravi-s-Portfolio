import React, { useState, useEffect, useCallback, Suspense } from "react";
import { motion } from "motion/react";
import { PLANETS_DATA } from "./data";
import type { Message, Planet, Project, ActiveTab } from "./types";
import { ParticleBackground } from "./components/ParticleBackground";
import HeaderNav from "./components/HeaderNav";
import FooterSection from "./components/FooterSection";
import DashboardTab from "./components/DashboardTab";
import ProjectsTab from "./components/ProjectsTab";

import SecurityTab from "./components/SecurityTab";
import DataScienceTab from "./components/DataScienceTab";
import TimelineTab from "./components/TimelineTab";
import AiChatPanel from "./components/AiChatPanel";
import ErrorBoundary from "./components/ErrorBoundary";
import { SOC_IP_POOL, SOC_ATTACK_POOL, SOC_SEVERITY_POOL, SOC_STATUS_POOL } from "./constants";

// Lazy load large sub-panels for code-splitting & performance optimizations
const SkillHubPanel = React.lazy(() => import("./components/SkillHubPanel"));
const NetworkPanel = React.lazy(() => import("./components/NetworkPanel"));
const SecurityBlueprintsPanel = React.lazy(() => import("./components/SecurityBlueprintsPanel"));

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("terminal");

  const [netsecSubTab, setNetsecSubTab] = useState<"networking" | "security" | "blueprints">("networking");

  // System States

  const [systemTime, setSystemTime] = useState("");
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [aiChatHistory, setAiChatHistory] = useState<Message[]>([
    {
      role: "assistant",
      content: "System initialized. I am Ravi AI, the neural core of RaviOS. I have securely synced with Ravi Ranjan Singh's Cisco routing topologies, SOC threat logs, machine learning pipelines, and complete full-stack portfolio. How may I assist your navigation today?",
      timestamp: "00:00:01"
    }
  ]);

  // Project Filter & Detail State
  const [selectedProjCategory, setSelectedProjCategory] = useState<string>("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectsViewMode, setProjectsViewMode] = useState<"deployed" | "blueprints">("deployed");

  // Experience Detail State
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Interactive ROC Threshold value
  const [rocThreshold, setRocThreshold] = useState<number>(0.5);



  // SOC Simulated Incident State
  const [socIncidents, setSocIncidents] = useState<Array<{
    time: string;
    source: string;
    type: string;
    severity: "HIGH" | "MEDIUM" | "LOW";
    status: string;
  }>>([
    { time: "00:15:02", source: "185.220.101.44", type: "SSH Brute-Force Attempt", severity: "HIGH", status: "BLOCKED" },
    { time: "00:14:45", source: "192.168.10.55", type: "ICMP Sweep", severity: "LOW", status: "LOGGED" },
    { time: "00:12:10", source: "102.16.55.198", type: "SQL Injection Probe", severity: "HIGH", status: "SANITIZED" },
    { time: "00:09:55", source: "Internal-LAN", type: "VLAN Hop Attempt", severity: "MEDIUM", status: "ISOLATED" }
  ]);



  // Live system clock ticking
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSystemTime(now.toUTCString().replace("GMT", "UTC"));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // SOC Incident simulator tick - conditional trigger for performance optimization
  useEffect(() => {
    if (activeTab !== "netsec" || netsecSubTab !== "security") return;
    
    const interval = setInterval(() => {
      const newIncident = {
        time: new Date().toLocaleTimeString(),
        source: SOC_IP_POOL[Math.floor(Math.random() * SOC_IP_POOL.length)],
        type: SOC_ATTACK_POOL[Math.floor(Math.random() * SOC_ATTACK_POOL.length)],
        severity: SOC_SEVERITY_POOL[Math.floor(Math.random() * SOC_SEVERITY_POOL.length)],
        status: SOC_STATUS_POOL[Math.floor(Math.random() * SOC_STATUS_POOL.length)]
      };

      setSocIncidents((prev) => [newIncident, ...prev.slice(0, 5)]);
    }, 8000);

    return () => clearInterval(interval);
  }, [activeTab, netsecSubTab]);

  const handleCopyCode = useCallback((id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2500);
  }, []);

  // AI Chat message sender
  const handleSendMessage = useCallback(async (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const messageText = customPrompt || aiInput;
    if (!messageText.trim()) return;

    const userMsg: Message = {
      role: "user",
      content: messageText,
      timestamp: new Date().toLocaleTimeString()
    };

    // Optimistically update chat history and clear input
    setAiInput("");
    setIsAiTyping(true);
    setIsAiOpen(true);
    
    let updatedHistory: Message[] = [];
    setAiChatHistory((prev) => {
      updatedHistory = [...prev, userMsg];
      return updatedHistory;
    });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...aiChatHistory, userMsg].map((msg) => ({
            role: msg.role === "assistant" ? "model" : "user",
            content: msg.content
          }))
        })
      });

      const data = await response.json();
      if (data.content) {
        setAiChatHistory((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.content,
            timestamp: new Date().toLocaleTimeString()
          }
        ]);
      } else {
        throw new Error(data.error || "Unknown server error");
      }
    } catch (err: any) {
      console.error(err);
      setAiChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "System connection bottleneck identified. However, I can confirm that Ravi Ranjan Singh is highly specialized in Cisco Networks, Next.js React client structures, server-side APIs, and cloud containerizations. Would you like me to try reconnecting?",
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    } finally {
      setIsAiTyping(false);
    }
  }, [aiInput, aiChatHistory]);

  const handleAskAi = useCallback((prompt: string) => {
    setIsAiOpen(true);
    handleSendMessage(undefined, prompt);
  }, [handleSendMessage]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="min-h-screen text-[#F9FAFB] font-sans relative overflow-x-hidden flex flex-col bg-cover bg-center bg-no-repeat bg-fixed bg-[#050505]"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(5, 5, 5, 0.91), rgba(5, 5, 5, 0.97)), url('https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=2000&q=80')`
      }}
    >
      {/* Three.js Particle Constellations Canvas */}
      <ParticleBackground activeTab={activeTab} />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none z-0" style={{ backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <HeaderNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        systemTime={systemTime}
      />

      <main className="flex-1 max-w-[1600px] 2xl:max-w-[1920px] mx-auto w-full px-4 md:px-8 py-8 relative z-10">
        <ErrorBoundary>
          {activeTab === "terminal" && (
            <div id="terminal-tab" role="tabpanel" aria-labelledby="nav-tab-terminal">
              <DashboardTab
                setActiveTab={setActiveTab}
                setNetsecSubTab={setNetsecSubTab}
                setIsAiOpen={setIsAiOpen}
              />
            </div>
          )}

          {activeTab === "projects" && (
            <div id="projects-tab" role="tabpanel" aria-labelledby="nav-tab-projects">
              <ProjectsTab
                selectedProjCategory={selectedProjCategory}
                setSelectedProjCategory={setSelectedProjCategory}
                selectedProject={selectedProject}
                setSelectedProject={setSelectedProject}
                projectsViewMode={projectsViewMode}
                setProjectsViewMode={setProjectsViewMode}
                onAskAi={handleAskAi}
              />
            </div>
          )}

          {activeTab === "skills" && (
            <div id="skills-tab" role="tabpanel" aria-labelledby="nav-tab-skills" className="space-y-8 animate-fade-in">
              <Suspense fallback={
                <div className="flex flex-col items-center justify-center p-16 space-y-4 bg-slate-950/20 rounded-2xl border border-white/5">
                  <div className="w-8 h-8 rounded-full border-t-2 border-l-2 border-cyan-400 animate-spin shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                  <div className="text-[10px] font-mono text-cyan-400 tracking-[0.2em] animate-pulse font-bold">LOADING SKILLS MATRIX...</div>
                </div>
              }>
                <SkillHubPanel />
              </Suspense>
            </div>
          )}

          {activeTab === "netsec" && (
            <div id="netsec-tab" role="tabpanel" aria-labelledby="nav-tab-netsec" className="space-y-8 animate-fade-in">
              <div className="flex flex-col items-center justify-center gap-2 mb-2">
                <span className="text-[9px] font-mono tracking-[0.3em] text-slate-500 font-bold uppercase select-none">
                  COSMIC DEFENSE & NETWORKING CONSOLE
                </span>
                <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-1.5 flex flex-wrap justify-center gap-2 shadow-[0_10px_35px_rgba(0,0,0,0.6)] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
                  <button
                    id="netsec-subtab-networking"
                    onClick={() => setNetsecSubTab("networking")}
                    className={`relative px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all duration-300 focus:outline-none cursor-pointer z-10 ${
                      netsecSubTab === "networking" ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {netsecSubTab === "networking" && (
                      <motion.span
                        layoutId="activeNetsecSubTab"
                        className="absolute inset-0 bg-gradient-to-r from-cyan-600/15 via-blue-600/10 to-transparent border border-cyan-500/30 rounded-xl -z-10 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                    1. CISCO NETWORKING
                  </button>
                  <button
                    id="netsec-subtab-security"
                    onClick={() => setNetsecSubTab("security")}
                    className={`relative px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all duration-300 focus:outline-none cursor-pointer z-10 ${
                      netsecSubTab === "security" ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {netsecSubTab === "security" && (
                      <motion.span
                        layoutId="activeNetsecSubTab"
                        className="absolute inset-0 bg-gradient-to-r from-rose-600/15 via-red-600/10 to-transparent border border-rose-500/30 rounded-xl -z-10 shadow-[0_0_15px_rgba(244,63,94,0.1)]"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                    2. CYBER SECURITY
                  </button>
                  <button
                    id="netsec-subtab-blueprints"
                    onClick={() => setNetsecSubTab("blueprints")}
                    className={`relative px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all duration-300 focus:outline-none cursor-pointer z-10 ${
                      netsecSubTab === "blueprints" ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {netsecSubTab === "blueprints" && (
                      <motion.span
                        layoutId="activeNetsecSubTab"
                        className="absolute inset-0 bg-gradient-to-r from-purple-600/15 via-indigo-600/10 to-transparent border border-purple-500/30 rounded-xl -z-10 shadow-[0_0_15px_rgba(168,85,247,0.1)]"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                    3. SECURITY BLUEPRINTS
                  </button>
                </div>
              </div>

              {netsecSubTab === "networking" && (
                <Suspense fallback={
                  <div className="flex flex-col items-center justify-center p-16 space-y-4 bg-slate-950/20 rounded-2xl border border-white/5">
                    <div className="w-8 h-8 rounded-full border-t-2 border-l-2 border-blue-400 animate-spin shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                    <div className="text-[10px] font-mono text-blue-400 tracking-[0.2em] animate-pulse font-bold">LOADING CISCO TOPOLOGY...</div>
                  </div>
                }>
                  <NetworkPanel />
                </Suspense>
              )}

              {netsecSubTab === "security" && (
                <SecurityTab socIncidents={socIncidents} />
              )}

              {netsecSubTab === "blueprints" && (
                <Suspense fallback={
                  <div className="flex flex-col items-center justify-center p-16 space-y-4 bg-slate-950/20 rounded-2xl border border-white/5">
                    <div className="w-8 h-8 rounded-full border-t-2 border-l-2 border-purple-400 animate-spin shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                    <div className="text-[10px] font-mono text-purple-400 tracking-[0.2em] animate-pulse font-bold">LOADING BLUEPRINTS...</div>
                  </div>
                }>
                  <SecurityBlueprintsPanel />
                </Suspense>
              )}
            </div>
          )}

          {activeTab === "datascience" && (
            <div id="datascience-tab" role="tabpanel" aria-labelledby="nav-tab-datascience">
              <DataScienceTab
                rocThreshold={rocThreshold}
                setRocThreshold={setRocThreshold}
              />
            </div>
          )}

          {activeTab === "timeline" && (
            <div id="timeline-tab" role="tabpanel" aria-labelledby="nav-tab-timeline">
              <TimelineTab
                copiedCodeId={copiedCodeId}
                onCopyCode={handleCopyCode}
                onAskAi={handleAskAi}
              />
            </div>
          )}
        </ErrorBoundary>
      </main>



      <AiChatPanel
        isAiOpen={isAiOpen}
        setIsAiOpen={setIsAiOpen}
        aiInput={aiInput}
        setAiInput={setAiInput}
        isAiTyping={isAiTyping}
        aiChatHistory={aiChatHistory}
        handleSendMessage={handleSendMessage}
      />

      <FooterSection onOpenAiChat={() => setIsAiOpen(true)} />
    </motion.div>
  );
}
