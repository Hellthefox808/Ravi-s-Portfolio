import React, { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, MessageCircle } from "lucide-react";
import { AI_CHAT_SUGGESTIONS } from "../constants";
import type { Message } from "../types";

interface AiChatPanelProps {
  isAiOpen: boolean;
  setIsAiOpen: (open: boolean) => void;
  aiInput: string;
  setAiInput: (input: string) => void;
  isAiTyping: boolean;
  aiChatHistory: Message[];
  handleSendMessage: (e?: React.FormEvent, customPrompt?: string) => void;
}

export default function AiChatPanel({
  isAiOpen,
  setIsAiOpen,
  aiInput,
  setAiInput,
  isAiTyping,
  aiChatHistory,
  handleSendMessage
}: AiChatPanelProps) {
  const messageEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to latest message on update
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [aiChatHistory, isAiTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Expanded Chat Box with AnimatePresence */}
      <AnimatePresence>
        {isAiOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 25 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="bg-slate-950 border border-slate-800 rounded-3xl w-80 md:w-96 shadow-2xl overflow-hidden flex flex-col h-[480px] mb-4 glow-blue"
          >
            {/* Header */}
            <div className="bg-slate-900/90 px-4 py-3 flex items-center justify-between border-b border-slate-950 select-none">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-mono font-bold text-slate-200">
                  Ravi AI - Living Assistant
                </span>
              </div>
              <button
                onClick={() => setIsAiOpen(false)}
                className="p-1 text-slate-500 hover:text-white rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat message stream */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin flex flex-col">
              {aiChatHistory.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white self-end rounded-tr-none"
                      : "bg-slate-900 text-slate-100 self-start rounded-tl-none border border-slate-800"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
              
              {isAiTyping && (
                <div className="bg-slate-900 text-slate-400 self-start rounded-2xl rounded-tl-none p-3 text-xs border border-slate-800 animate-pulse">
                  Ravi AI is querying model weights...
                </div>
              )}
              <div ref={messageEndRef} />
            </div>

            {/* Suggestion Chips */}
            <div className="px-4 py-2 border-t border-slate-950/80 bg-slate-900/30 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
              {AI_CHAT_SUGGESTIONS.map((chip) => (
                <motion.button
                  key={chip}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSendMessage(undefined, chip)}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-[10px] font-mono text-slate-400 rounded-full border border-slate-800 cursor-pointer"
                >
                  {chip}
                </motion.button>
              ))}
            </div>

            {/* Form Input */}
            <form onSubmit={handleSendMessage} className="border-t border-slate-900 bg-slate-950/60 p-3 flex gap-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask Ravi AI about his skills..."
                className="flex-1 bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500/50"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble button */}
      <motion.button
        onClick={() => setIsAiOpen(!isAiOpen)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-3 bg-slate-900 border border-white/10 hover:border-blue-500/30 p-2 pr-6 rounded-full group transition-all cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 via-sky-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/40 relative">
          <MessageCircle className="w-5 h-5 text-white stroke-current fill-none" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#050505] animate-pulse" />
        </div>
        <span className="text-[10px] uppercase tracking-widest font-bold text-slate-200 group-hover:text-white transition-colors">
          Ask Ravi AI
        </span>
      </motion.button>
    </div>
  );
}
