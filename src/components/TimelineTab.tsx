import React from "react";
import { motion } from "motion/react";
import { Sliders, FileDown, FileText, Award } from "lucide-react";
import { TIMELINE_MILESTONES, EXPERIENCE_DATA } from "../data";

interface TimelineTabProps {
  copiedCodeId: string | null;
  onCopyCode: (id: string, code: string) => void;
  onAskAi: (prompt: string) => void;
}

export default function TimelineTab({
  copiedCodeId,
  onCopyCode,
  onAskAi
}: TimelineTabProps) {
  return (
    <div id="timeline-tab" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-12">
        <span className="text-xs text-blue-400 font-mono tracking-widest uppercase">JOURNEY</span>
        <h2 className="text-3xl font-display font-bold text-white mt-1">Timeline & Interactive Resume</h2>
        <p className="text-xs text-slate-400 mt-1">
          The career and academic milestone progression representing B.Tech beginnings to active cloud network architectures.
        </p>
      </div>

      {/* Timelines network mapping with staggered animation */}
      <motion.div 
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
        }}
        initial="hidden"
        animate="visible"
        className="lg:col-span-7 bg-slate-950/80 border border-slate-900 p-6 rounded-3xl"
      >
        <h3 className="text-sm font-mono font-bold text-slate-200 mb-6 flex items-center gap-2">
          <Sliders className="w-4.5 h-4.5 text-blue-400" /> Career Milestones Flow
        </h3>

        <div className="relative border-l border-slate-800 ml-4 space-y-6">
          {TIMELINE_MILESTONES.map((milestone, idx) => (
            <motion.div 
              key={idx} 
              variants={{
                hidden: { opacity: 0, x: -10 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
              }}
              className="relative pl-8 group"
            >
              {/* Circle marker */}
              <div className="absolute left-0 top-1.5 -translate-x-1/2 w-3.5 h-3.5 bg-slate-950 border-2 border-blue-500 rounded-full group-hover:border-cyan-400 transition-colors z-10" />
              
              <span className="text-xs font-mono font-extrabold text-blue-400">
                {milestone.year}
              </span>
              <h4 className="text-base font-bold text-slate-100 group-hover:text-white transition-colors mt-0.5">
                {milestone.title}
              </h4>
              <p className="text-xs text-slate-400 font-light mt-1.5 leading-relaxed">
                {milestone.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Interactive Resume download & specifications */}
      <div className="lg:col-span-5 space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl"
        >
          <span className="text-[9px] font-mono px-2 py-0.5 bg-slate-800 text-sky-400 rounded-md select-none">
            ATS_RESUME_PROFILER
          </span>
          <h3 className="text-base font-bold text-slate-100 mt-3 font-display">Ravi_Ranjan_Resume.pdf</h3>
          <p className="text-xs text-slate-400 mt-1.5 font-light leading-relaxed">
            Fully parsed and structured according to standard cybersecurity and ATS keyword algorithms. Contains extensive indices for Next.js, OSPF, Routing tables, and JWT authentication tokens.
          </p>

          <div className="mt-6 space-y-2.5">
            <button
              onClick={() => {
                window.print();
              }}
              className="w-full py-2.5 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <FileDown className="w-4 h-4" /> Print PDF Profile
            </button>
            <button
              onClick={() => {
                onAskAi("Generate an executive summary of Ravi's professional background.");
              }}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-mono rounded-xl flex items-center justify-center gap-1.5 border border-slate-800 cursor-pointer"
            >
              <FileText className="w-4 h-4" /> Generate Executive Summary
            </button>
          </div>
        </motion.div>

        {/* Experience glass card stack */}
        <div className="space-y-4">
          <span className="text-xs font-mono text-slate-500 uppercase block select-none">INTERNSHIPS & ARCHITECTURES</span>
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
            }}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {EXPERIENCE_DATA.map((exp) => (
              <motion.div 
                key={exp.id} 
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                }}
                whileHover={{ y: -2 }}
                className="bg-slate-950 border border-slate-900 p-5 rounded-2xl space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">{exp.role}</h4>
                    <p className="text-xs text-slate-500 font-mono">{exp.company} | {exp.period}</p>
                  </div>
                  <span className="text-[10px] text-sky-400 font-mono bg-sky-950 px-2 py-0.5 rounded border border-sky-850 select-none">
                    ACTIVE
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-400 list-disc pl-4 font-light">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>

                {exp.codeSnippet && (
                  <div className="border-t border-slate-900 pt-3">
                    <div className="flex justify-between items-center text-[10px] text-slate-500 mb-1.5 font-mono">
                      <span>SYSTEM SUB-PIPELINE CONFIG</span>
                      <button
                        onClick={() => onCopyCode(exp.id, exp.codeSnippet || "")}
                        className="hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedCodeId === exp.id ? "Copied! [OK]" : "Copy Code"}
                      </button>
                    </div>
                    <pre className="text-[9px] font-mono text-slate-300 bg-slate-900/60 p-2.5 rounded-lg overflow-x-auto max-h-[100px] leading-relaxed">
                      {exp.codeSnippet}
                    </pre>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
