import React, { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "motion/react";
import type { Message, Project, ActiveTab } from "./types";
import { ParticleBackground } from "./components/ParticleBackground";
import HeaderNav from "./components/HeaderNav";
import FooterSection from "./components/FooterSection";
import DashboardTab from "./components/DashboardTab";
import ProjectsTab from "./components/ProjectsTab";
import TimelineTab from "./components/TimelineTab";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import AiChatPanel from "./components/AiChatPanel";
import CustomCursor from "./components/CustomCursor";
import ErrorBoundary from "./components/ErrorBoundary";

const NetSecHub = React.lazy(() => import("./components/NetSecHub"));
const DataScienceTab = React.lazy(() => import("./components/DataScienceTab"));
const SkillHubPanel = React.lazy(() => import("./components/SkillHubPanel"));

const SECTION_IDS: ActiveTab[] = [
  "terminal",
  "projects",
  "security",
  "datascience",
  "skills",
  "timeline",
  "certificates",
  "contact",
];

function createWelcomeMessage(): Message {
  return {
    id: `msg-welcome-${Date.now()}`,
    role: "assistant",
    content:
      "Welcome to **RaviOS**. I can walk you through **Ravi Ranjan Singh**'s projects (**ShiVi**, **NCC-CMAS**, **ShiVi AI**, **BioTrack 4D**), internships (**PravRaha**, **BSNL**, **Cognifyz**), **AWS & Cisco credentials**, or resume.",
    timestamp: new Date().toLocaleTimeString(),
  };
}

function SectionLoader({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-[#070d19]/60 p-14">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/20 border-t-sky-200" />
      <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">{label}</span>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("terminal");
  const isScrollingRef = useRef(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const chatAbortRef = useRef<AbortController | null>(null);

  const [systemTime, setSystemTime] = useState("");
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [isThinkingEnabled, setIsThinkingEnabled] = useState(false);
  const [aiChatHistory, setAiChatHistory] = useState<Message[]>(() => [createWelcomeMessage()]);
  const historyRef = useRef<Message[]>(aiChatHistory);

  useEffect(() => {
    historyRef.current = aiChatHistory;
  }, [aiChatHistory]);

  const [selectedProjCategory, setSelectedProjCategory] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectsViewMode, setProjectsViewMode] = useState<"deployed" | "blueprints">("deployed");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });

  const handleTabChange = useCallback((tab: ActiveTab) => {
    setActiveTab(tab);
    isScrollingRef.current = true;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);

    const el = document.getElementById(`${tab}-section`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    }

    scrollTimerRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 900);
  }, []);

  // Scroll-spy using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("-section", "") as ActiveTab;
            if (SECTION_IDS.includes(id)) setActiveTab(id);
          }
        }
      },
      { root: null, rootMargin: "-25% 0px -58% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(`${id}-section`);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // UTC system clock
  useEffect(() => {
    const tick = () => setSystemTime(new Date().toUTCString().slice(17, 25) + " UTC");
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      chatAbortRef.current?.abort();
    };
  }, []);

  const handleClearChat = useCallback(() => {
    chatAbortRef.current?.abort();
    setIsAiTyping(false);
    setAiChatHistory([createWelcomeMessage()]);
  }, []);

  const handleSendMessage = useCallback(
    async (e?: React.FormEvent, customPrompt?: string) => {
      if (e) e.preventDefault();
      if (isAiTyping) return;

      const text = (customPrompt ?? aiInput).trim();
      if (!text) return;

      const draftBackup = customPrompt ? aiInput : text;
      const userMsg: Message = {
        id: `msg-u-${Date.now()}`,
        role: "user",
        content: text,
        timestamp: new Date().toLocaleTimeString(),
      };
      const assistantId = `msg-a-${Date.now()}`;
      const assistantPlaceholder: Message = {
        id: assistantId,
        role: "assistant",
        content: "",
        timestamp: new Date().toLocaleTimeString(),
      };

      const requestHistory = [...historyRef.current, userMsg];
      setAiInput("");
      setIsAiTyping(true);
      setIsAiOpen(true);
      setAiChatHistory((prev) => [...prev, userMsg, assistantPlaceholder]);

      chatAbortRef.current?.abort();
      const controller = new AbortController();
      chatAbortRef.current = controller;
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      let accumulated = "";
      let usedFallback = false;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: requestHistory.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              content: m.content,
            })),
            enableThinking: isThinkingEnabled,
            stream: true,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          const errPayload = (await response.json().catch(() => ({}))) as { error?: string };
          throw new Error(errPayload.error || `Server returned ${response.status}.`);
        }

        if (!response.body) {
          throw new Error("Streaming response body missing.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let done = false;

        while (!done) {
          const { value, done: streamDone } = await reader.read();
          done = streamDone;
          if (value) {
            buffer += decoder.decode(value, { stream: !done });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";

            for (const rawLine of lines) {
              const line = rawLine.trim();
              if (!line.startsWith("data: ")) continue;
              const payloadStr = line.slice(6);
              if (payloadStr === "[DONE]") {
                done = true;
                break;
              }
              try {
                const parsed = JSON.parse(payloadStr) as {
                  text?: string;
                  fallback?: boolean;
                  error?: string;
                };
                if (parsed.fallback) {
                  usedFallback = true;
                }
                if (parsed.error) {
                  throw new Error(parsed.error);
                }
                if (parsed.text) {
                  accumulated += parsed.text;
                  setAiChatHistory((prev) =>
                    prev.map((m) =>
                      m.id === assistantId ? { ...m, content: accumulated, fallback: usedFallback } : m
                    )
                  );
                }
              } catch (parseErr) {
                if (parseErr instanceof SyntaxError) continue;
                throw parseErr;
              }
            }
          }
        }

        if (!accumulated) {
          throw new Error("Empty response received.");
        }
      } catch (err) {
        const message =
          err instanceof DOMException && err.name === "AbortError"
            ? "Request timed out. Your message is preserved—please retry."
            : err instanceof Error
            ? err.message
            : "Connection failed. Please retry.";

        if (!customPrompt) {
          setAiInput(draftBackup);
        }

        setAiChatHistory((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: accumulated || `Unable to reach the assistant (${message})`,
                  error: true,
                  retryPrompt: text,
                }
              : m
          )
        );
      } finally {
        clearTimeout(timeoutId);
        if (chatAbortRef.current === controller) {
          setIsAiTyping(false);
        }
      }
    },
    [aiInput, isAiTyping, isThinkingEnabled]
  );

  const handleAskAi = useCallback(
    (prompt: string) => {
      setIsAiOpen(true);
      void handleSendMessage(undefined, prompt);
    },
    [handleSendMessage]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#04070d] font-sans text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#04070d] focus:shadow-xl"
        >
          Skip to main content
        </a>

        {/* Global scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-white/70 via-sky-200 to-blue-400 print:hidden"
        />

        <div className="print:hidden">
          <CustomCursor />
          <ParticleBackground activeTab={activeTab} />
        </div>

        {/* Subtle dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-[0.07] print:hidden"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="print:hidden">
          <HeaderNav activeTab={activeTab} setActiveTab={handleTabChange} systemTime={systemTime} />
        </div>

        <main
          id="main-content"
          className="relative z-10 mx-auto w-full max-w-[1600px] flex-1 space-y-24 px-4 pt-24 pb-20 md:space-y-32 md:px-8 md:pt-28"
        >
          <section id="terminal-section" className="scroll-mt-24 print:hidden">
            <ErrorBoundary sectionName="Overview">
              <DashboardTab setActiveTab={handleTabChange} setIsAiOpen={setIsAiOpen} />
            </ErrorBoundary>
          </section>

          <section id="projects-section" className="scroll-mt-24 print:hidden">
            <ErrorBoundary sectionName="Projects">
              <ProjectsTab
                selectedProjCategory={selectedProjCategory}
                setSelectedProjCategory={setSelectedProjCategory}
                selectedProject={selectedProject}
                setSelectedProject={setSelectedProject}
                projectsViewMode={projectsViewMode}
                setProjectsViewMode={setProjectsViewMode}
                onAskAi={handleAskAi}
              />
            </ErrorBoundary>
          </section>

          <section id="security-section" className="scroll-mt-24 print:hidden">
            <ErrorBoundary sectionName="Networking & Security">
              <Suspense fallback={<SectionLoader label="Loading Networking & Security Lab..." />}>
                <NetSecHub />
              </Suspense>
            </ErrorBoundary>
          </section>

          <section id="datascience-section" className="scroll-mt-24 print:hidden">
            <ErrorBoundary sectionName="Data Science">
              <Suspense fallback={<SectionLoader label="Loading Data Science Simulator..." />}>
                <DataScienceTab onAskAi={handleAskAi} />
              </Suspense>
            </ErrorBoundary>
          </section>

          <section id="skills-section" className="scroll-mt-24 print:hidden">
            <ErrorBoundary sectionName="Skills Matrix">
              <Suspense fallback={<SectionLoader label="Loading Skills Matrix..." />}>
                <SkillHubPanel />
              </Suspense>
            </ErrorBoundary>
          </section>

          <section id="timeline-section" className="scroll-mt-24">
            <ErrorBoundary sectionName="Experience & Resume">
              <TimelineTab onAskAi={handleAskAi} />
            </ErrorBoundary>
          </section>

          <section id="certificates-section" className="scroll-mt-24 print:hidden">
            <ErrorBoundary sectionName="Certifications">
              <CertificatesSection />
            </ErrorBoundary>
          </section>

          <section id="contact-section" className="scroll-mt-24 print:hidden">
            <ErrorBoundary sectionName="Contact">
              <ContactSection />
            </ErrorBoundary>
          </section>
        </main>

        <AiChatPanel
          isAiOpen={isAiOpen}
          setIsAiOpen={setIsAiOpen}
          aiInput={aiInput}
          setAiInput={setAiInput}
          isAiTyping={isAiTyping}
          aiChatHistory={aiChatHistory}
          handleSendMessage={(e, custom) => void handleSendMessage(e, custom)}
          handleClearChat={handleClearChat}
          isThinkingEnabled={isThinkingEnabled}
          setIsThinkingEnabled={setIsThinkingEnabled}
        />

        <FooterSection onOpenAiChat={() => setIsAiOpen(true)} />
      </div>
    </MotionConfig>
  );
}
