import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "../constants";

interface FooterSectionProps {
  onOpenAiChat: () => void;
}

export default function FooterSection({ onOpenAiChat }: FooterSectionProps) {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-slate-950/25 mt-auto">
      <div className="max-w-[1600px] 2xl:max-w-[1920px] mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-4 items-center">
          <div className="relative flex items-center justify-center shrink-0">
            <div className="h-12 w-1 bg-gradient-to-b from-sky-400 via-blue-500 to-purple-600 rounded-full"></div>
            <div className="absolute -left-0.5 w-2 h-2 bg-sky-400/50 rounded-full blur-[2px] animate-pulse" />
          </div>
          
          <div className="flex flex-wrap gap-3 items-center max-w-2xl">
            {/* Badge 1: Education */}
            <div className="flex gap-2.5 items-center bg-slate-900/40 border border-white/5 rounded-xl px-3 py-1.5 shadow-inner hover:border-purple-500/20 transition-all duration-300 group/item select-none">
              <div className="h-5 w-0.5 bg-purple-500 rounded-full group-hover/item:shadow-[0_0_8px_#a855f7] transition-all" />
              <div className="font-mono text-[9px] leading-tight">
                <div className="text-purple-400 font-bold uppercase tracking-wider">Education</div>
                <div className="text-slate-300">B.Tech CSE, Sarala Birla University</div>
              </div>
            </div>

            {/* Badge 2: Location */}
            <div className="flex gap-2.5 items-center bg-slate-900/40 border border-white/5 rounded-xl px-3 py-1.5 shadow-inner hover:border-blue-500/20 transition-all duration-300 group/item select-none hidden sm:flex">
              <div className="h-5 w-0.5 bg-blue-500 rounded-full group-hover/item:shadow-[0_0_8px_#3b82f6] transition-all" />
              <div className="font-mono text-[9px] leading-tight">
                <div className="text-blue-400 font-bold uppercase tracking-wider">Base Location</div>
                <div className="text-slate-300">Ranchi, India</div>
              </div>
            </div>

            {/* Badge 3: Status */}
            <div className="flex gap-2.5 items-center bg-slate-900/40 border border-white/5 rounded-xl px-3 py-1.5 shadow-inner hover:border-emerald-500/20 transition-all duration-300 group/item select-none hidden md:flex">
              <div className="h-5 w-0.5 bg-emerald-500 rounded-full group-hover/item:shadow-[0_0_8px_#10b981] transition-all" />
              <div className="font-mono text-[9px] leading-tight">
                <div className="text-emerald-400 font-bold uppercase tracking-wider">System Status</div>
                <div className="text-slate-300 flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5 mt-0.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  Ready For Deployment
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social connections links */}
        <div className="flex gap-4">
          <motion.a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 bg-slate-900/80 border border-white/5 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all cursor-pointer"
          >
            <Github className="w-4 h-4" />
          </motion.a>
          <motion.a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 bg-slate-900/80 border border-white/5 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/30 hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all cursor-pointer"
          >
            <Linkedin className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="mailto:raviranjansingh601520@gmail.com"
            aria-label="Send Email"
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 bg-slate-900/80 border border-white/5 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-sky-400/30 hover:shadow-[0_0_15px_rgba(14,165,233,0.2)] transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
