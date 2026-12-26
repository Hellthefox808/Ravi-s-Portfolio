import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertTriangle,
  Check,
  Copy,
  Cpu,
  Download,
  MessageSquare,
  RefreshCw,
  X,
} from "lucide-react";
import type { Project } from "../types";
import { useDialogLock } from "../utils/useDialogLock";
import MarkdownContent from "./MarkdownContent";

interface AiSpecModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
  onAskAi: (prompt: string) => void;
}

type DifficultyTier = "Intermediate" | "Advanced" | "Expert";

export default function AiSpecModal({ isOpen, onClose, project, onAskAi }: AiSpecModalProps) {
  const [difficulty, setDifficulty] = useState<DifficultyTier>("Expert");
  const [isCompiling, setIsCompiling] = useState(false);
  const [specContent, setSpecContent] = useState("");
  const [isFallback, setIsFallback] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastProjectKeyRef = useRef<string | null>(null);
  const modalRef = useDialogLock<HTMLDivElement>(isOpen && Boolean(project), onClose);

  const handleCompile = useCallback(
    async (targetDifficulty: DifficultyTier) => {
      if (!project) return;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      const timeoutId = setTimeout(() => controller.abort(), 25000);

      setIsCompiling(true);
      setErrorMsg(null);
      setIsFallback(false);

      try {
        const response = await fetch("/api/generate-spec", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: project.title.slice(0, 100),
            desc: `${project.description}\n\nArchitecture: ${project.architecture}\nKey Challenge: ${project.challenges}`.slice(0, 2000),
            difficulty: targetDifficulty,
          }),
          signal: controller.signal,
        });

        const payload = (await response.json().catch(() => ({}))) as {
          spec?: string;
          fallback?: boolean;
          error?: string;
        };

        if (!response.ok) {
          throw new Error(payload.error || `Request failed (${response.status}).`);
        }
        if (!payload.spec) {
          throw new Error("Server returned an empty specification.");
        }

        setSpecContent(payload.spec);
        setIsFallback(Boolean(payload.fallback));
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          setErrorMsg("Compilation timed out or was cancelled. Please retry.");
        } else {
          setErrorMsg(err instanceof Error ? err.message : "Failed to compile technical specification.");
        }
      } finally {
        clearTimeout(timeoutId);
        if (abortRef.current === controller) {
          setIsCompiling(false);
        }
      }
    },
    [project]
  );

  // Reset and compile fresh when opening a different project or reopening after closing
  useEffect(() => {
    if (!isOpen || !project) {
      abortRef.current?.abort();
      lastProjectKeyRef.current = null;
      return;
    }

    const key = `${project.id}:${difficulty}`;
    if (lastProjectKeyRef.current !== key) {
      lastProjectKeyRef.current = key;
      setSpecContent("");
      setErrorMsg(null);
      setIsFallback(false);
      void handleCompile(difficulty);
    }
  }, [isOpen, project, difficulty, handleCompile]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (!specContent || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(specContent);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!specContent || !project) return;
    const blob = new Blob([specContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${project.id}-spec.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && project && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-spec-modal-title"
          data-cursor="native"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/84 backdrop-blur-md"
          />

          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="card-specular relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#060b16]/98 shadow-2xl focus:outline-none"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-[#050914] p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sky-200">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200">
                    Systems Specification Compiler
                  </span>
                  <h3 id="ai-spec-modal-title" className="font-display text-lg font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <div className="flex rounded-xl border border-white/10 bg-[#0b1324] p-1 font-mono text-[11px]">
                  {(["Intermediate", "Advanced", "Expert"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      disabled={isCompiling}
                      onClick={() => setDifficulty(lvl)}
                      className={`min-h-[30px] cursor-pointer rounded-lg px-2.5 py-1 transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        difficulty === lvl ? "bg-white font-semibold text-[#04070d]" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
                <kbd className="hidden rounded-md border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-slate-400 sm:inline">
                  ESC
                </kbd>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close specification modal"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {isCompiling ? (
                <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
                  <RefreshCw className="h-7 w-7 animate-spin text-sky-200" />
                  <p className="font-mono text-xs uppercase tracking-widest text-slate-300">
                    Compiling architecture proposal...
                  </p>
                </div>
              ) : errorMsg ? (
                <div className="space-y-4 py-12 text-center">
                  <AlertTriangle className="mx-auto h-8 w-8 text-amber-300" />
                  <p className="font-mono text-xs text-slate-300">{errorMsg}</p>
                  <button
                    type="button"
                    onClick={() => void handleCompile(difficulty)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Retry
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      {isFallback ? "Offline Specification Template" : "AI-Compiled Specification"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopy()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition hover:bg-white/10"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownload}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition hover:bg-white/10"
                      >
                        <Download className="h-3.5 w-3.5 text-sky-200" /> .md
                      </button>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#04070d]/85 p-5">
                    <MarkdownContent content={specContent} />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#050914] p-4">
              <span className="font-mono text-[10px] text-slate-400">
                {isFallback ? "API key unavailable — served from local architecture template." : "Generated via /api/generate-spec"}
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAskAi(`Walk me through the architecture of ${project.title}`);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
              >
                <MessageSquare className="h-3.5 w-3.5" /> Discuss with Ravi AI
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
