import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  Copy,
  Download,
  Mic,
  Pin,
  PinOff,
  RotateCcw,
  Search,
  Send,
  Settings,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AI_CHAT_SUGGESTIONS, SOCIAL_LINKS } from "../constants";
import type { Message } from "../types";
import MarkdownContent from "./MarkdownContent";

interface AiChatPanelProps {
  isAiOpen: boolean;
  setIsAiOpen: (open: boolean) => void;
  aiInput: string;
  setAiInput: (input: string) => void;
  isAiTyping: boolean;
  aiChatHistory: Message[];
  handleSendMessage: (e?: React.FormEvent, customPrompt?: string) => void;
  handleClearChat: () => void;
  isThinkingEnabled: boolean;
  setIsThinkingEnabled: (enabled: boolean) => void;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " code snippet ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_#>\[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function AiChatPanel({
  isAiOpen,
  setIsAiOpen,
  aiInput,
  setAiInput,
  isAiTyping,
  aiChatHistory,
  handleSendMessage,
  handleClearChat,
  isThinkingEnabled,
  setIsThinkingEnabled,
}: AiChatPanelProps) {
  const endRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [avatarFailed, setAvatarFailed] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

  const lastSpokenRef = useRef<string>("");

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiChatHistory, isAiTyping]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!isAiOpen) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsAiOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAiOpen, setIsAiOpen]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setActiveSpeechId(null);
  }, []);

  const speakMessage = useCallback(
    (msg: Message) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (activeSpeechId === msg.id) {
        stopSpeech();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(msg.content));
      utterance.rate = 0.96;
      utterance.onend = () => setActiveSpeechId(null);
      utterance.onerror = () => setActiveSpeechId(null);
      setActiveSpeechId(msg.id);
      window.speechSynthesis.speak(utterance);
    },
    [activeSpeechId, stopSpeech]
  );

  useEffect(() => {
    if (!isVoiceEnabled || isAiTyping || aiChatHistory.length === 0) return;
    const latest = aiChatHistory[aiChatHistory.length - 1];
    if (latest && latest.role === "assistant" && latest.content && lastSpokenRef.current !== latest.id) {
      lastSpokenRef.current = latest.id;
      speakMessage(latest);
    }
  }, [aiChatHistory, isAiTyping, isVoiceEnabled, speakMessage]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) {
      setSpeechError("Voice input is not supported in this browser.");
      return;
    }
    try {
      const rec = new Ctor();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";
      rec.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };
      rec.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript;
        if (transcript) setAiInput(transcript);
      };
      rec.onerror = (event) => {
        if (event.error !== "no-speech") {
          setSpeechError(`Mic error: ${event.error}`);
        }
        setIsListening(false);
      };
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      rec.start();
    } catch {
      setSpeechError("Unable to access microphone.");
      setIsListening(false);
    }
  };

  const handleCopy = async (id: string, content: string) => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  const handleExport = () => {
    const lines = aiChatHistory.map((m) => `[${m.timestamp}] ${m.role.toUpperCase()}:\n${m.content}\n`);
    const blob = new Blob([lines.join("\n---\n\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ravios-chat-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return aiChatHistory;
    return aiChatHistory.filter((m) => m.content.toLowerCase().includes(q));
  }, [aiChatHistory, searchQuery]);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6 print:hidden">
      <AnimatePresence>
        {isAiOpen && (
          <motion.section
            aria-label="Ravi AI assistant"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="mb-3 flex h-[min(520px,calc(100vh-110px))] w-[calc(100vw-32px)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#060c18]/96 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#081020] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <div>
                  <h3 className="font-mono text-xs font-bold text-white">Ravi AI</h3>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                    {isAiTyping ? "Responding..." : "Portfolio Assistant"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsThinkingEnabled(!isThinkingEnabled)}
                  aria-pressed={isThinkingEnabled}
                  aria-label="Toggle deeper reasoning mode"
                  title="Deeper reasoning mode (uses Pro model when available)"
                  className={`cursor-pointer rounded-lg border p-1.5 transition ${
                    isThinkingEnabled
                      ? "border-sky-200/40 bg-sky-200/15 text-sky-100"
                      : "border-transparent text-slate-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = !isVoiceEnabled;
                    setIsVoiceEnabled(next);
                    if (!next) stopSpeech();
                  }}
                  aria-pressed={isVoiceEnabled}
                  aria-label={isVoiceEnabled ? "Disable voice output" : "Enable voice output"}
                  className={`cursor-pointer rounded-lg border p-1.5 transition ${
                    isVoiceEnabled
                      ? "border-sky-200/40 bg-sky-200/15 text-sky-100"
                      : "border-transparent text-slate-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {isVoiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings((v) => !v)}
                  aria-expanded={showSettings}
                  aria-label="Toggle chat tools"
                  className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <Settings className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAiOpen(false)}
                  aria-label="Close chat"
                  className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Collapsible tools bar */}
            {showSettings && (
              <div className="space-y-2.5 border-b border-white/10 bg-[#050a14] p-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search conversation..."
                    aria-label="Search chat messages"
                    className="w-full rounded-lg border border-white/10 bg-[#0a1324] py-1.5 pl-8 pr-2 font-mono text-[11px] text-white placeholder-slate-500 focus:border-sky-200/40 focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 py-1.5 font-mono text-[10px] text-slate-200 hover:bg-white/10"
                  >
                    <Download className="h-3 w-3" /> Export
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setPinnedIds([]);
                      handleClearChat();
                    }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-rose-400/25 bg-rose-500/10 py-1.5 font-mono text-[10px] text-rose-200 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-3 w-3" /> Clear
                  </button>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {filteredMessages.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-slate-500">No messages match your search.</p>
              ) : (
                filteredMessages.map((msg) => {
                  const pinned = pinnedIds.includes(msg.id);
                  const isUser = msg.role === "user";
                  return (
                    <div key={msg.id} className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                      <div
                        className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          isUser
                            ? "rounded-tr-sm bg-white text-[#04070d]"
                            : "rounded-tl-sm border border-white/10 bg-[#0b1426] text-slate-100"
                        } ${pinned ? "ring-1 ring-sky-200/60" : ""}`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        ) : msg.content ? (
                          <MarkdownContent content={msg.content} />
                        ) : (
                          <span className="font-mono text-[11px] text-slate-400">Thinking...</span>
                        )}

                        {msg.fallback && (
                          <span className="mt-2 inline-block rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
                            Offline knowledge base
                          </span>
                        )}

                        {msg.error && msg.retryPrompt && (
                          <button
                            type="button"
                            onClick={() => handleSendMessage(undefined, msg.retryPrompt)}
                            className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#04070d]"
                          >
                            <RotateCcw className="h-3 w-3" /> Retry
                          </button>
                        )}
                      </div>

                      <div className="mt-1 flex items-center gap-1.5 px-1 font-mono text-[9px] text-slate-500">
                        <span>{msg.timestamp}</span>
                        {!isUser && msg.content && (
                          <>
                            <button
                              type="button"
                              onClick={() => speakMessage(msg)}
                              aria-label="Read message aloud"
                              className="cursor-pointer hover:text-white"
                            >
                              {activeSpeechId === msg.id ? <Volume2 className="h-3 w-3 text-sky-200" /> : <VolumeX className="h-3 w-3" />}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setPinnedIds((prev) =>
                                  prev.includes(msg.id) ? prev.filter((id) => id !== msg.id) : [...prev, msg.id]
                                )
                              }
                              aria-label={pinned ? "Unpin message" : "Pin message"}
                              className="cursor-pointer hover:text-white"
                            >
                              {pinned ? <Pin className="h-3 w-3 text-sky-200" /> : <PinOff className="h-3 w-3" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleCopy(msg.id, msg.content)}
                              aria-label="Copy message"
                              className="cursor-pointer hover:text-white"
                            >
                              {copiedId === msg.id ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={endRef} />
            </div>

            {/* Quick prompts */}
            <div className="scrollbar-none flex gap-1.5 overflow-x-auto border-t border-white/10 bg-[#050a14] px-3 py-2">
              {AI_CHAT_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isAiTyping}
                  onClick={() => handleSendMessage(undefined, chip)}
                  className="shrink-0 cursor-pointer rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300 transition hover:border-sky-200/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>

            {speechError && (
              <div className="border-t border-white/10 bg-rose-500/10 px-3 py-1.5 font-mono text-[10px] text-rose-200">
                {speechError}
              </div>
            )}

            {/* Composer */}
            <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-white/10 bg-[#081020] p-3">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                maxLength={1500}
                placeholder={isListening ? "Listening..." : "Ask about projects, skills, or resume..."}
                aria-label="Message Ravi AI"
                className="flex-1 rounded-xl border border-white/15 bg-[#04070d] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-200 focus:outline-none"
              />
              <button
                type="button"
                onClick={toggleListening}
                aria-label={isListening ? "Stop voice input" : "Start voice input"}
                className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition ${
                  isListening
                    ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
                    : "border-white/15 bg-white/5 text-slate-300 hover:text-white"
                }`}
              >
                <Mic className="h-4 w-4" />
              </button>
              <button
                type="submit"
                disabled={isAiTyping || !aiInput.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white text-[#04070d] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Launcher button */}
      <button
        type="button"
        onClick={() => setIsAiOpen(!isAiOpen)}
        aria-expanded={isAiOpen}
        aria-label={isAiOpen ? "Close Ravi AI assistant" : "Open Ravi AI assistant"}
        className="group flex cursor-pointer items-center gap-3 rounded-full border border-white/15 bg-[#081020]/95 p-1.5 pr-4 shadow-2xl backdrop-blur-xl transition hover:border-sky-200/45"
      >
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#04070d]">
          {avatarFailed ? (
            <div className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-white">
              R
            </div>
          ) : (
            <img
              src={SOCIAL_LINKS.avatar}
              alt="Ravi AI"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
          <span className="absolute right-0.5 bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#081020] bg-emerald-400" />
        </div>
        <div className="text-left leading-tight">
          <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-white">
            Ask Ravi AI
          </span>
          <span className="block font-mono text-[9px] text-slate-400">
            {isAiTyping ? "Thinking..." : isListening ? "Listening..." : "Online"}
          </span>
        </div>
      </button>
    </div>
  );
}
