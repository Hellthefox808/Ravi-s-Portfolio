import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  Copy,
  Download,
  Mic,
  MicOff,
  Pin,
  PinOff,
  Play,
  RotateCcw,
  Search,
  Send,
  Settings,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AI_CHAT_SUGGESTIONS, SOCIAL_LINKS } from "../constants";
import type { Message } from "../types";
import {
  chunkTextForSpeech,
  formatSpeechError,
  formatTtsError,
  isSpeechRecognitionAvailable,
  pickPreferredVoice,
  unlockSpeechSynthesis,
  VOICE_LANG_OPTIONS,
  VOICE_TEST_PHRASES,
  type VoiceLang,
} from "../utils/voiceEngine";
import MarkdownContent from "./MarkdownContent";

interface AiChatPanelProps {
  isAiOpen: boolean;
  setIsAiOpen: (open: boolean) => void;
  aiInput: string;
  setAiInput: (input: string) => void;
  isAiTyping: boolean;
  aiChatHistory: Message[];
  handleSendMessage: (e?: React.FormEvent, customPrompt?: string) => void;
  handleStopGeneration: () => void;
  handleClearChat: () => void;
  isThinkingEnabled: boolean;
  setIsThinkingEnabled: (enabled: boolean) => void;
}

interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    length: number;
    [index: number]: { transcript: string };
  }>;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

type PipelineStatus = "checking" | "live" | "offline" | "unreachable";

function readStoredVoiceLang(): VoiceLang {
  try {
    const val = window.localStorage.getItem("ravios_voice_lang");
    if (val === "en-IN" || val === "hi-IN" || val === "en-US") return val;
  } catch {
    // Ignore storage errors
  }
  return "en-IN";
}

function readStoredBool(key: string, fallback: boolean): boolean {
  try {
    const val = window.localStorage.getItem(key);
    if (val === "1") return true;
    if (val === "0") return false;
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

export default function AiChatPanel({
  isAiOpen,
  setIsAiOpen,
  aiInput,
  setAiInput,
  isAiTyping,
  aiChatHistory,
  handleSendMessage,
  handleStopGeneration,
  handleClearChat,
  isThinkingEnabled,
  setIsThinkingEnabled,
}: AiChatPanelProps) {
  const endRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const speakDelayTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const speechSessionRef = useRef(0);
  const latestFinalRef = useRef("");
  const latestInterimRef = useRef("");
  const lastSpokenRef = useRef<string>("");
  const triggeredByVoiceRef = useRef(false);

  const [avatarFailed, setAvatarFailed] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState<boolean>(() =>
    typeof window !== "undefined" ? readStoredBool("ravios_voice_enabled", true) : true
  );
  const [voiceLang, setVoiceLang] = useState<VoiceLang>(() =>
    typeof window !== "undefined" ? readStoredVoiceLang() : "en-IN"
  );
  const [autoSendVoice, setAutoSendVoice] = useState<boolean>(() =>
    typeof window !== "undefined" ? readStoredBool("ravios_voice_autosend", true) : true
  );
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState<string>(() => {
    try {
      return window.localStorage.getItem("ravios_voice_uri") || "";
    } catch {
      return "";
    }
  });
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [pipelineStatus, setPipelineStatus] = useState<PipelineStatus>("checking");

  // Always keep latest callbacks/flags in refs for SpeechRecognition async event handlers
  const autoSendVoiceRef = useRef(autoSendVoice);
  const isAiTypingRef = useRef(isAiTyping);
  const handleSendRef = useRef(handleSendMessage);
  useEffect(() => {
    autoSendVoiceRef.current = autoSendVoice;
    isAiTypingRef.current = isAiTyping;
    handleSendRef.current = handleSendMessage;
  }, [autoSendVoice, isAiTyping, handleSendMessage]);

  const speechSupported = useMemo(() => isSpeechRecognitionAvailable(), []);
  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  const activeVoice = useMemo(() => {
    if (selectedVoiceUri) {
      const explicit = voices.find((v) => v.voiceURI === selectedVoiceUri);
      if (explicit) return explicit;
    }
    return pickPreferredVoice(voices, voiceLang);
  }, [voices, voiceLang, selectedVoiceUri]);

  // Load browser TTS voices asynchronously (required in Chrome/Edge)
  useEffect(() => {
    if (!ttsSupported) return;
    const synth = window.speechSynthesis;
    const syncVoices = () => setVoices(synth.getVoices());
    syncVoices();
    synth.addEventListener?.("voiceschanged", syncVoices);
    // Secondary delayed refresh handles Windows SAPI voices loaded lazily
    const refreshTimer = setTimeout(syncVoices, 600);
    return () => {
      clearTimeout(refreshTimer);
      synth.removeEventListener?.("voiceschanged", syncVoices);
    };
  }, [ttsSupported]);

  // Probe live backend AI status once per drawer open
  useEffect(() => {
    if (!isAiOpen) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    setPipelineStatus("checking");
    fetch("/api/health", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { aiConfigured?: boolean }) => {
        setPipelineStatus(data.aiConfigured ? "live" : "offline");
      })
      .catch(() => {
        if (!controller.signal.aborted) setPipelineStatus("unreachable");
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isAiOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiChatHistory, isAiTyping]);

  useEffect(() => {
    return () => {
      speechSessionRef.current += 1;
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (speakDelayTimerRef.current) clearTimeout(speakDelayTimerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.abort();
    };
  }, []);

  const stopSpeech = useCallback(() => {
    speechSessionRef.current += 1;
    if (speakDelayTimerRef.current) {
      clearTimeout(speakDelayTimerRef.current);
      speakDelayTimerRef.current = undefined;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
    }
    setActiveSpeechId(null);
  }, []);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore already-stopped instance
    }
    setIsListening(false);
    setInterimTranscript("");
  }, []);

  useEffect(() => {
    if (!isAiOpen) {
      stopListening();
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showSettings) setShowSettings(false);
        else setIsAiOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAiOpen, setIsAiOpen, showSettings, stopListening]);

  /**
   * Reliable chunked TTS playback:
   * - Delays speak() by 80ms after cancel() to dodge Chromium's silent-drop bug
   * - Calls synth.resume() before speaking
   * - Prefers local OS voices over remote network voices
   * - Splits long responses into <=175-char sentence chunks (English & Hindi danda)
   */
  const speakText = useCallback(
    (id: string, rawText: string) => {
      if (!ttsSupported) {
        setSpeechError("Text-to-speech is not supported in this browser. Try Chrome or Edge.");
        return;
      }
      if (activeSpeechId === id) {
        stopSpeech();
        return;
      }

      stopListening();
      const synth = window.speechSynthesis;
      const needsCancelDelay = synth.speaking || synth.pending;
      stopSpeech();

      const chunks = chunkTextForSpeech(rawText, 175);
      if (chunks.length === 0) return;

      const session = speechSessionRef.current;

      setSpeechError(null);
      setVoiceNotice(null);
      setActiveSpeechId(id);

      const startQueue = () => {
        if (session !== speechSessionRef.current) return;
        const available = synth.getVoices();
        if (available.length > 0 && voices.length === 0) setVoices(available);
        const pool = available.length > 0 ? available : voices;
        const chosen =
          (selectedVoiceUri ? pool.find((v) => v.voiceURI === selectedVoiceUri) : undefined) ||
          pickPreferredVoice(pool, voiceLang);

        if (pool.length === 0) {
          setActiveSpeechId(null);
          setSpeechError("No system voices found in this browser. Check OS speech settings or try Edge/Chrome.");
          return;
        }

        if (synth.paused) {
          synth.resume();
        }

        let index = 0;
        let sawStart = false;
        const speakNext = () => {
          if (session !== speechSessionRef.current) return;
          if (index >= chunks.length) {
            setActiveSpeechId(null);
            if (id === "voice-test" && sawStart && chosen) {
              setVoiceNotice(`Voice test played via ${chosen.name}.`);
            }
            return;
          }
          const utterance = new SpeechSynthesisUtterance(chunks[index]!);
          utterance.lang = chosen?.lang || voiceLang;
          if (chosen) utterance.voice = chosen;
          utterance.rate = voiceLang === "hi-IN" ? 0.96 : 1.0;
          utterance.pitch = 1.0;
          utterance.volume = 1.0;

          utterance.onstart = () => {
            sawStart = true;
          };

          utterance.onend = () => {
            if (session !== speechSessionRef.current) return;
            index += 1;
            if (index < chunks.length) {
              speakDelayTimerRef.current = setTimeout(speakNext, 60);
            } else {
              setActiveSpeechId(null);
              if (id === "voice-test" && chosen) {
                setVoiceNotice(
                  sawStart
                    ? `Voice test played via ${chosen.name}.`
                    : `Voice command sent to ${chosen.name}. If silent, check system volume/output device.`
                );
              }
            }
          };

          utterance.onerror = (ev) => {
            if (session !== speechSessionRef.current) return;
            const msg = formatTtsError(ev.error);
            if (msg) {
              setSpeechError(msg);
            } else if (id === "voice-test") {
              setVoiceNotice(`Playback stopped (${ev.error}). Click Test again.`);
            }
            setActiveSpeechId(null);
          };

          try {
            synth.speak(utterance);
            if (synth.paused) synth.resume();
          } catch {
            setActiveSpeechId(null);
            setSpeechError("Audio playback failed. Click Listen again to retry.");
          }
        };

        speakNext();
      };

      // Run synchronously inside the user click gesture when idle so browsers preserve autoplay activation.
      // Only wait 80ms after cancel() to dodge Chromium's silent-drop bug when interrupting active speech.
      if (needsCancelDelay) {
        speakDelayTimerRef.current = setTimeout(startQueue, 80);
      } else {
        startQueue();
      }
    },
    [activeSpeechId, selectedVoiceUri, stopListening, stopSpeech, ttsSupported, voiceLang, voices]
  );

  // Auto-speak completed assistant replies when voice output is ON or the prompt came via microphone
  useEffect(() => {
    if (isAiTyping || isListening || aiChatHistory.length <= 1) return;
    const latest = aiChatHistory[aiChatHistory.length - 1];
    if (!latest || latest.role !== "assistant" || !latest.content || latest.error) return;
    if (lastSpokenRef.current === latest.id) return;

    const shouldSpeak = isVoiceEnabled || triggeredByVoiceRef.current;
    if (!shouldSpeak) return;

    lastSpokenRef.current = latest.id;
    triggeredByVoiceRef.current = false;
    speakText(latest.id, latest.content);
  }, [aiChatHistory, isAiTyping, isListening, isVoiceEnabled, speakText]);

  const handleVoiceEnabledToggle = () => {
    setIsVoiceEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("ravios_voice_enabled", next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      if (!next) {
        stopSpeech();
        setVoiceNotice("Auto-speak replies turned off. You can still click Listen on any reply.");
      } else {
        unlockSpeechSynthesis();
        const lastMsg = aiChatHistory[aiChatHistory.length - 1];
        if (lastMsg) lastSpokenRef.current = lastMsg.id;
        setVoiceNotice("Auto-speak ON — answers will be read aloud automatically.");
      }
      return next;
    });
  };

  const handleVoiceLangChange = (nextLang: VoiceLang) => {
    setVoiceLang(nextLang);
    try {
      window.localStorage.setItem("ravios_voice_lang", nextLang);
    } catch {
      // Ignore storage errors
    }
    if (isListening) stopListening();
    if (activeSpeechId) stopSpeech();
    setVoiceNotice(null);
    setSpeechError(null);
  };

  const handleAutoSendToggle = () => {
    setAutoSendVoice((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("ravios_voice_autosend", next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isVoiceEnabled) unlockSpeechSynthesis();
    handleSendRef.current(e);
  };

  const handleQuickPrompt = (chip: string) => {
    if (isVoiceEnabled) unlockSpeechSynthesis();
    handleSendRef.current(undefined, chip);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) {
      setSpeechError("Voice input requires Chrome or Edge. You can still type and click Listen on replies.");
      return;
    }

    // Unlock TTS on this user gesture so the spoken answer plays right after you finish talking
    stopSpeech();
    unlockSpeechSynthesis();
    latestFinalRef.current = "";
    latestInterimRef.current = "";
    setInterimTranscript("");
    setVoiceNotice(null);
    setSpeechError(null);

    try {
      const rec = new Ctor();
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.lang = voiceLang;

      rec.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      rec.onresult = (event) => {
        let finalText = "";
        let interimText = "";
        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = result?.[0]?.transcript ?? "";
          if (result?.isFinal) {
            finalText += `${text} `;
          } else {
            interimText += `${text} `;
          }
        }
        finalText = finalText.trim();
        interimText = interimText.trim();

        latestFinalRef.current = finalText;
        latestInterimRef.current = interimText;

        const combined = `${finalText} ${interimText}`.trim();
        if (combined) {
          setAiInput(combined);
          setInterimTranscript(interimText);
        }
      };

      rec.onerror = (event) => {
        const friendly = formatSpeechError(event.error);
        if (friendly) setSpeechError(friendly);
        setIsListening(false);
        setInterimTranscript("");
      };

      rec.onend = () => {
        setIsListening(false);
        setInterimTranscript("");
        // Promote interim words if Chrome ended before finalizing the last utterance
        const spoken = (latestFinalRef.current || latestInterimRef.current).trim();
        latestFinalRef.current = "";
        latestInterimRef.current = "";
        if (!spoken) return;

        setAiInput(spoken);
        triggeredByVoiceRef.current = true;
        if (autoSendVoiceRef.current && !isAiTypingRef.current) {
          handleSendRef.current(undefined, spoken);
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      setSpeechError("Unable to start microphone. Check browser mic permissions and try again.");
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

  const statusMeta =
    pipelineStatus === "live"
      ? { dot: "bg-emerald-400", label: "Live Gemini AI" }
      : pipelineStatus === "offline"
      ? { dot: "bg-sky-300", label: "Offline Knowledge Base" }
      : pipelineStatus === "unreachable"
      ? { dot: "bg-amber-400", label: "Reconnecting..." }
      : { dot: "bg-slate-400", label: "Checking status..." };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6 print:hidden">
      <AnimatePresence>
        {isAiOpen && (
          <motion.section
            aria-label="Ravi AI assistant"
            data-cursor="native"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="card-specular relative mb-3 flex h-[min(600px,calc(100vh-110px))] w-[calc(100vw-32px)] max-w-[404px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#060c18]/96 shadow-2xl backdrop-blur-xl"
          >
            {/* Header with truthful live/offline pipeline status */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#081020] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className={`h-2.5 w-2.5 rounded-full ${statusMeta.dot}`} aria-hidden="true" />
                <div>
                  <h3 className="font-mono text-xs font-bold text-white">Ravi AI</h3>
                  <p className="font-mono text-[9.5px] uppercase tracking-wider text-slate-300/80">
                    {isAiTyping
                      ? "Responding..."
                      : isListening
                      ? `Listening (${voiceLang})...`
                      : activeSpeechId
                      ? `Speaking (${voiceLang})...`
                      : statusMeta.label}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsThinkingEnabled(!isThinkingEnabled)}
                  aria-pressed={isThinkingEnabled}
                  aria-label="Toggle deeper reasoning mode"
                  title="Deeper reasoning mode (uses Pro model when Gemini key is active)"
                  className={`cursor-pointer rounded-lg border p-1.5 transition ${
                    isThinkingEnabled
                      ? "border-sky-200/40 bg-sky-200/15 text-sky-100"
                      : "border-transparent text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleVoiceEnabledToggle}
                  aria-pressed={isVoiceEnabled}
                  aria-label={isVoiceEnabled ? "Disable auto voice output" : "Enable auto voice output"}
                  title={isVoiceEnabled ? "Auto-speak replies: ON" : "Auto-speak replies: OFF"}
                  className={`cursor-pointer rounded-lg border p-1.5 transition ${
                    isVoiceEnabled
                      ? "border-sky-200/40 bg-sky-200/15 text-sky-100"
                      : "border-transparent text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {isVoiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings((v) => !v)}
                  aria-expanded={showSettings}
                  aria-label="Toggle chat and voice settings"
                  title="Voice language & chat tools"
                  className={`cursor-pointer rounded-lg p-1.5 transition ${
                    showSettings ? "bg-white/15 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Settings className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAiOpen(false)}
                  aria-label="Close chat"
                  className="cursor-pointer rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Floating settings overlay (never crushes messages) */}
            <AnimatePresence>
              {showSettings && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowSettings(false)}
                    className="absolute inset-x-0 top-[61px] bottom-0 z-10 bg-black/50 backdrop-blur-[2px]"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-[61px] z-20 space-y-3 border-b border-white/12 bg-[#070d1b]/98 p-3.5 shadow-2xl backdrop-blur-xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-300">
                        Voice Language
                      </span>
                      <div className="flex gap-1">
                        {VOICE_LANG_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleVoiceLangChange(opt.id)}
                            title={opt.hint}
                            className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/60 ${
                              voiceLang === opt.id
                                ? "border-white bg-white text-[#04070d]"
                                : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Active voice diagnostic + picker + 1-click Test Voice */}
                    <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 font-mono text-[9.5px] leading-snug">
                          <span className="block truncate text-slate-200">
                            {activeVoice ? activeVoice.name : "No TTS voice detected"}
                          </span>
                          <span className="block text-slate-400">
                            {activeVoice
                              ? `${activeVoice.lang} · ${activeVoice.localService ? "Local OS" : "Network"} (${voices.length} installed)`
                              : ttsSupported
                              ? "Try Chrome/Edge or enable OS speech packs"
                              : "Speech synthesis unsupported"}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText("voice-test", VOICE_TEST_PHRASES[voiceLang])}
                          className="inline-flex min-h-[30px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-sky-200/35 bg-sky-200/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-100 transition hover:bg-sky-200/25"
                        >
                          {activeSpeechId === "voice-test" ? (
                            <>
                              <Square className="h-2.5 w-2.5 fill-current" /> Stop
                            </>
                          ) : (
                            <>
                              <Play className="h-2.5 w-2.5 fill-current" /> Test
                            </>
                          )}
                        </button>
                      </div>
                      {voices.length > 1 && (
                        <select
                          aria-label="Choose speaking voice"
                          value={selectedVoiceUri}
                          onChange={(e) => {
                            const nextUri = e.target.value;
                            setSelectedVoiceUri(nextUri);
                            try {
                              window.localStorage.setItem("ravios_voice_uri", nextUri);
                            } catch {
                              // Ignore storage errors
                            }
                            if (activeSpeechId) stopSpeech();
                          }}
                          className="min-h-[32px] w-full rounded-lg border border-white/12 bg-[#04070d] px-2 font-mono text-[10px] text-slate-200 focus:border-sky-200 focus:outline-none focus-visible:outline-none"
                        >
                          <option value="">Auto ({voiceLang} best match)</option>
                          {voices.map((v) => (
                            <option key={v.voiceURI} value={v.voiceURI}>
                              {v.name} ({v.lang}{v.localService ? " · Local" : ""})
                            </option>
                          ))}
                        </select>
                      )}
                      {voiceNotice && !speechError && (
                        <p className="font-mono text-[9px] text-sky-200">{voiceNotice}</p>
                      )}
                      {speechError && (
                        <p role="alert" className="font-mono text-[9px] text-rose-200">{speechError}</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                      <span id="autosend-label" className="font-mono text-[10.5px] text-slate-200">
                        Auto-send after speaking
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={autoSendVoice}
                        aria-labelledby="autosend-label"
                        onClick={handleAutoSendToggle}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/70 ${
                          autoSendVoice ? "border-sky-200/70 bg-sky-300" : "border-white/20 bg-white/10"
                        }`}
                      >
                        <span
                          className={`inline-block h-3.5 w-3.5 rounded-full shadow-sm transition-transform ${
                            autoSendVoice ? "translate-x-[18px] bg-[#04070d]" : "translate-x-[3px] bg-slate-200"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search conversation..."
                        aria-label="Search chat messages"
                        className="min-h-[36px] w-full rounded-xl border border-white/12 bg-[#04070d] py-1.5 pl-8.5 pr-3 font-mono text-[11px] text-white placeholder-slate-400 transition focus:border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-200/20 focus-visible:outline-none"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          handleExport();
                          setShowSettings(false);
                        }}
                        className="inline-flex min-h-[34px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] py-1.5 font-mono text-[10px] font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/10"
                      >
                        <Download className="h-3.5 w-3.5" /> Export
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeech();
                          stopListening();
                          lastSpokenRef.current = "";
                          triggeredByVoiceRef.current = false;
                          setPinnedIds([]);
                          setSpeechError(null);
                          setVoiceNotice(null);
                          setShowSettings(false);
                          handleClearChat();
                        }}
                        className="inline-flex min-h-[34px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-400/25 bg-rose-500/10 py-1.5 font-mono text-[10px] font-medium text-rose-200 transition hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Clear
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Active speech status strip */}
            {activeSpeechId && (
              <div className="flex items-center justify-between border-b border-sky-200/20 bg-sky-200/10 px-3 py-1.5 font-mono text-[10px] text-sky-100">
                <span className="flex items-center gap-1.5">
                  <Volume2 className="h-3 w-3 animate-pulse" />
                  Speaking{activeVoice ? ` · ${activeVoice.lang}` : ""}...
                </span>
                <button
                  type="button"
                  onClick={stopSpeech}
                  className="cursor-pointer rounded border border-sky-200/30 bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold text-white hover:bg-white/20"
                >
                  Stop
                </button>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {filteredMessages.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-slate-400">No messages match your search.</p>
              ) : (
                filteredMessages.map((msg) => {
                  const pinned = pinnedIds.includes(msg.id);
                  const isUser = msg.role === "user";
                  const isSpeakingThis = activeSpeechId === msg.id;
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
                          <span className="font-mono text-[11px] text-slate-300">Thinking...</span>
                        )}

                        {msg.error && msg.retryPrompt && (
                          <button
                            type="button"
                            onClick={() => handleSendRef.current(undefined, msg.retryPrompt)}
                            className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#04070d]"
                          >
                            <RotateCcw className="h-3 w-3" /> Retry
                          </button>
                        )}
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-1 px-1 font-mono text-[9.5px] text-slate-400">
                        <span>{msg.timestamp}</span>
                        {msg.fallback && (
                          <span className="ml-1 rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-[1px] text-[8.5px] text-slate-400">
                            Offline KB
                          </span>
                        )}
                        {!isUser && msg.content && (
                          <div className="ml-1 flex items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => speakText(msg.id, msg.content)}
                              aria-label={isSpeakingThis ? "Stop reading message" : "Read message aloud"}
                              title={isSpeakingThis ? "Stop speaking" : "Listen to reply"}
                              className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition ${
                                isSpeakingThis
                                  ? "bg-sky-200/20 text-sky-100"
                                  : "text-slate-300 hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              {isSpeakingThis ? (
                                <Square className="h-2.5 w-2.5 fill-current" />
                              ) : (
                                <Volume2 className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setPinnedIds((prev) =>
                                  prev.includes(msg.id) ? prev.filter((id) => id !== msg.id) : [...prev, msg.id]
                                )
                              }
                              aria-label={pinned ? "Unpin message" : "Pin message"}
                              title={pinned ? "Unpin" : "Pin"}
                              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
                            >
                              {pinned ? <Pin className="h-3.5 w-3.5 text-sky-200" /> : <PinOff className="h-3.5 w-3.5" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleCopy(msg.id, msg.content)}
                              aria-label="Copy message"
                              title="Copy"
                              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
                            >
                              {copiedId === msg.id ? (
                                <Check className="h-3.5 w-3.5 text-emerald-300" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={endRef} />
            </div>

            {/* Quick prompts with clean horizontal edge fade */}
            <div className="relative border-t border-white/10 bg-[#050a14]">
              <div className="scrollbar-none flex gap-1.5 overflow-x-auto px-3 py-2 pr-8">
                {AI_CHAT_SUGGESTIONS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={isAiTyping}
                    onClick={() => handleQuickPrompt(chip)}
                    className="shrink-0 cursor-pointer rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300 transition hover:border-sky-200/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-[#050a14] to-transparent"
              />
            </div>

            {interimTranscript && (
              <div className="border-t border-sky-200/20 bg-sky-200/10 px-3 py-1.5 font-mono text-[10px] italic text-sky-100">
                Hearing: “{interimTranscript}”
              </div>
            )}

            {voiceNotice && !speechError && (
              <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9.5px] text-slate-200">
                <span>{voiceNotice}</span>
                <button
                  type="button"
                  onClick={() => setVoiceNotice(null)}
                  aria-label="Dismiss notice"
                  className="cursor-pointer rounded p-0.5 hover:bg-white/10"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}

            {speechError && (
              <div
                role="alert"
                className="flex items-center justify-between gap-2 border-t border-white/10 bg-rose-500/10 px-3 py-1.5 font-mono text-[10px] text-rose-200"
              >
                <span>{speechError}</span>
                <button
                  type="button"
                  onClick={() => setSpeechError(null)}
                  aria-label="Dismiss voice error"
                  className="cursor-pointer rounded p-0.5 hover:bg-white/10"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}

            {/* Composer */}
            <form onSubmit={handleFormSubmit} className="flex gap-2 border-t border-white/10 bg-[#081020] p-3">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                maxLength={1500}
                placeholder={isListening ? `Listening (${voiceLang})...` : "Ask about projects, experience, or resume..."}
                aria-label="Message Ravi AI"
                className="min-h-[40px] flex-1 rounded-xl border border-white/15 bg-[#04070d] px-3 py-2 text-xs text-white placeholder-slate-400 transition focus:border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-200/20 focus-visible:outline-none"
              />
              <button
                type="button"
                onClick={toggleListening}
                disabled={!speechSupported && !isListening}
                title={
                  speechSupported
                    ? isListening
                      ? "Stop listening"
                      : `Speak (${voiceLang})`
                    : "Voice input requires Chrome or Edge"
                }
                aria-label={isListening ? "Stop voice input" : `Start voice input (${voiceLang})`}
                className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  isListening
                    ? "animate-pulse border-rose-400/60 bg-rose-500/25 text-rose-100"
                    : "border-white/15 bg-white/5 text-slate-200 hover:text-white"
                }`}
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>
              {isAiTyping ? (
                <button
                  type="button"
                  onClick={handleStopGeneration}
                  aria-label="Stop generating"
                  title="Stop response"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-rose-500 text-white transition hover:bg-rose-400"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!aiInput.trim()}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white text-[#04070d] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                </button>
              )}
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating launcher hides cleanly while drawer is open so it never overlaps controls */}
      <AnimatePresence>
        {!isAiOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.16 }}
            onClick={() => setIsAiOpen(true)}
            aria-expanded={false}
            aria-label="Open Ravi AI assistant"
            className="card-specular group flex cursor-pointer items-center gap-3 rounded-full border border-white/15 bg-[#081020]/95 p-1.5 pr-4 shadow-2xl backdrop-blur-xl transition hover:border-sky-200/45"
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
              <span
                className={`absolute right-0.5 bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#081020] ${
                  isListening
                    ? "animate-pulse bg-rose-400"
                    : activeSpeechId
                    ? "animate-pulse bg-sky-300"
                    : statusMeta.dot === "bg-emerald-400"
                    ? "bg-emerald-400"
                    : "bg-sky-300"
                }`}
              />
            </div>
            <div className="text-left leading-tight">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                Ask Ravi AI
              </span>
              <span className="block font-mono text-[9px] text-slate-300/85">
                {isAiTyping ? "Responding..." : isListening ? "Listening..." : activeSpeechId ? "Speaking..." : "Online"}
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
