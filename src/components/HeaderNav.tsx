import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  Award,
  Calendar,
  Clock,
  Code,
  Mail,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import type { ActiveTab } from "../types";
import { SOCIAL_LINKS } from "../constants";
import Magnetic from "./Magnetic";

interface HeaderNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  systemTime: string;
}

const NAV_ITEMS: Array<{ id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "terminal", label: "Overview", icon: Activity },
  { id: "projects", label: "Projects", icon: Code },
  { id: "skills", label: "Skills", icon: Award },
  { id: "timeline", label: "Experience", icon: Calendar },
  { id: "certificates", label: "Credentials", icon: ShieldCheck },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function HeaderNav({ activeTab, setActiveTab, systemTime }: HeaderNavProps) {
  const [sectionProgress, setSectionProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      setIsScrolled(window.scrollY > 20);
      const el = document.getElementById(`${activeTab}-section`);
      if (!el) {
        setSectionProgress(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const height = Math.max(1, rect.height);
      const raw = (window.scrollY + 120 - top) / height;
      setSectionProgress(Math.max(0, Math.min(1, raw)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [activeTab]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const handleSelect = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      id="nav-container"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-30 border-b backdrop-blur-xl transition-colors duration-200 ${
        isScrolled
          ? "border-white/12 bg-[#050914]/90 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.9)]"
          : "border-white/[0.06] bg-[#050914]/72"
      }`}
    >
      {/* Active section reading progress hairline */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-white/70 via-sky-200 to-blue-400 transition-[width] duration-150"
          style={{ width: `${Math.round(sectionProgress * 100)}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 md:px-8">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleSelect("terminal")}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          aria-label="Go to Overview section"
        >
          <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[#0b1324]">
            {avatarFailed ? (
              <span className="font-display text-xs font-bold text-white">R</span>
            ) : (
              <img
                src={SOCIAL_LINKS.avatar}
                alt="Ravi Ranjan Singh"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                onError={() => setAvatarFailed(true)}
              />
            )}
          </div>
          <span className="font-display text-sm font-bold tracking-wider text-white">
            Ravi<span className="text-sky-300">OS</span>
          </span>
        </button>

        {/* Desktop navigation */}
        <nav
          aria-label="Portfolio sections"
          className="hidden items-center gap-1 rounded-2xl border border-white/10 bg-[#080f1e]/80 p-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <Magnetic key={item.id} range={28} strength={0.18}>
                <button
                  id={`nav-tab-${item.id}`}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative isolate flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium tracking-[-0.01em] transition-colors ${
                    isActive ? "font-semibold text-[#04070d]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 z-0 rounded-xl bg-white shadow-sm"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              </Magnetic>
            );
          })}
        </nav>

        {/* Right utilities: Clock (xl+) & Mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-[#080f1e]/80 px-3 py-1.5 font-mono text-[10px] text-slate-300 xl:flex">
            <Clock className="h-3.5 w-3.5 text-sky-300" />
            <span className="tabular-nums">{systemTime || "UTC"}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
          >
            {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile portfolio navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-[#050914]/96 backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                      isActive
                        ? "border-white bg-white text-[#04070d]"
                        : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            {systemTime && (
              <div className="flex items-center justify-center gap-2 border-t border-white/5 px-4 py-2 font-mono text-[10px] text-slate-400">
                <Clock className="h-3 w-3 text-sky-300" />
                <span>{systemTime}</span>
              </div>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
