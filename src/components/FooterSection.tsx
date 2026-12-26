import React, { useState, useRef, useEffect } from "react";
import { Check, Compass, Copy, ExternalLink, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { CONTACT_EMAIL, OWNER_NAME, SOCIAL_LINKS } from "../constants";
import LocationMapModal from "./LocationMapModal";

interface FooterSectionProps {
  onOpenAiChat: () => void;
}

export default function FooterSection({ onOpenAiChat }: FooterSectionProps) {
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer className="relative z-10 mt-auto border-t border-white/10 bg-[#050914]/88 backdrop-blur-xl print:hidden">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-4 pt-8 pb-24 md:flex-row md:items-center md:px-8 md:pb-8 md:pr-48">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 transition hover:border-sky-300/35 hover:bg-white/[0.06]"
          >
            <span className="h-6 w-0.5 rounded-full bg-sky-300/70" />
            <div className="font-mono text-[10px] leading-snug">
              <div className="flex items-center gap-1 font-semibold uppercase tracking-wider text-sky-200">
                Education <ExternalLink className="h-2.5 w-2.5 opacity-70 transition group-hover:translate-x-0.5" />
              </div>
              <div className="text-slate-200">B.Tech CSE, Sarala Birla University</div>
            </div>
          </a>

          <button
            id="location-badge"
            type="button"
            onClick={() => setIsMapOpen(true)}
            className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-left transition hover:border-sky-300/35 hover:bg-white/[0.06]"
          >
            <span className="h-6 w-0.5 rounded-full bg-white/50" />
            <div className="font-mono text-[10px] leading-snug">
              <div className="flex items-center gap-1 font-semibold uppercase tracking-wider text-slate-300 group-hover:text-white">
                Base Location <Compass className="h-2.5 w-2.5 text-sky-300" />
              </div>
              <div className="flex items-center gap-1.5 text-slate-200">
                Ranchi, India
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </button>
        </div>

        <div className="flex w-full flex-col items-start gap-3 md:w-auto md:items-end">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              aria-label="Copy email address"
            >
              {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedEmail ? "Copied" : "Email"}
            </button>
            <button
              type="button"
              onClick={onOpenAiChat}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-sky-300/25 bg-sky-300/10 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-100 transition hover:bg-sky-300/20"
            >
              <MessageSquare className="h-3.5 w-3.5" /> Ask AI
            </button>
            <a
              href={SOCIAL_LINKS.email}
              aria-label="Open mail client"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="font-mono text-[10px] text-slate-300/80">
            © {new Date().getFullYear()} {OWNER_NAME}. Built with React, TypeScript, Vite & Express.
          </p>
        </div>
      </div>

      <LocationMapModal isOpen={isMapOpen} onClose={() => setIsMapOpen(false)} />
    </footer>
  );
}
