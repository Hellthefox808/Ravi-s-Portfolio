import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { Award, Calendar, Check, CheckCircle2, ChevronLeft, ChevronRight, Copy, ExternalLink, ShieldCheck, X } from "lucide-react";
import { CERTIFICATIONS_DATA } from "../data";
import type { Certification } from "../types";
import { useDialogLock } from "../utils/useDialogLock";
import TiltCard from "./TiltCard";

const COMPETENCIES: Record<string, string[]> = {
  "cert-aws-ai": [
    "AI Solution Security, Compliance & Governance Controls",
    "AWS Audit Logging & Governance Guardrails",
    "IAM Least-Privilege Boundaries for AI Workloads",
    "Encryption & Model Risk Management",
  ],
  "cert-cisco-sdsi": [
    "Designing Cisco Security Infrastructure (SDSI)",
    "Next-Gen Firewalls, IDS/IPS & Threat Mitigation",
    "Site-to-Site & Remote Access IPsec/SSL VPNs",
    "Network Segmentation & Access Control",
  ],
  "cert-ccna-ensa": [
    "Enterprise Network Architecture, QoS & Virtualization",
    "Multi-Area OSPFv2, ACLs & Threat Defense",
    "Software-Defined Networking & Controller APIs",
    "Network Automation Fundamentals & RESTCONF",
  ],
  "cert-ccna-srwe": [
    "802.1Q VLAN Trunking & Inter-VLAN Routing",
    "Spanning Tree Protocol & EtherChannel LACP",
    "Single-Area OSPFv2 Routing & Troubleshooting",
    "Enterprise Wireless LAN & WPA3 Security",
  ],
  "cert-ccna-itn": [
    "IPv4/IPv6 Subnetting & VLSM Addressing",
    "OSI & TCP/IP Protocol Analysis",
    "Cisco IOS CLI & Basic Device Hardening",
    "Ethernet Switching, ARP & ICMP",
  ],
  "cert-py-2": [
    "Object-Oriented Programming & Exceptions",
    "Generators, Iterators & Context Managers",
    "Modules, Packages & Standard Library Workflows",
    "File I/O & Modular Software Structure",
  ],
  "cert-py-1": [
    "Core Python Syntax & Control Flow",
    "Lists, Dictionaries, Sets & Tuples",
    "Functions, Input Validation & Problem Solving",
  ],
  "cert-modern-ai": [
    "Foundational AI & Transformer Concepts",
    "Prompt Design & Practical LLM Applications",
    "Responsible & Grounded AI Workflows",
  ],
  "cert-ds": [
    "Data Collection, Cleaning & Exploratory Analysis",
    "Core Machine Learning Concepts",
    "Visualization & Data Storytelling",
  ],
};

export default function CertificatesSection() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [copiedId, setCopiedId] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const categories = ["ALL", ...Array.from(new Set(CERTIFICATIONS_DATA.map((c) => c.category.toUpperCase())))];
  const filteredCerts =
    selectedCategory === "ALL"
      ? CERTIFICATIONS_DATA
      : CERTIFICATIONS_DATA.filter((c) => c.category.toUpperCase() === selectedCategory);

  const selectedCertIdx = selectedCert ? filteredCerts.findIndex((c) => c.id === selectedCert.id) : -1;
  const canPrevCert = selectedCertIdx > 0;
  const canNextCert = selectedCertIdx >= 0 && selectedCertIdx < filteredCerts.length - 1;

  const stepCert = (delta: -1 | 1) => {
    if (selectedCertIdx < 0) return;
    const next = filteredCerts[selectedCertIdx + delta];
    if (next) {
      setCopiedId(false);
      setSelectedCert(next);
    }
  };

  const certModalRef = useDialogLock<HTMLDivElement>(
    Boolean(selectedCert),
    () => setSelectedCert(null),
    {
      onArrowLeft: canPrevCert ? () => stepCert(-1) : undefined,
      onArrowRight: canNextCert ? () => stepCert(1) : undefined,
    }
  );

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyCredential = async (id: string) => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  return (
    <div id="certificates-panel" className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
            Verified Credentials
          </span>
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
            Certifications
          </h2>
          <p className="max-w-2xl text-[15px] leading-[1.6] text-slate-300/85">
            {CERTIFICATIONS_DATA.length} technical credentials from AWS, Cisco Networking Academy,
            and Python Institute with recorded credential IDs.
          </p>
        </div>

        <div className="scrollbar-none flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-[#070d19]/85 p-1 md:flex-wrap md:overflow-visible">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[10px] font-semibold transition ${
                selectedCategory === cat ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredCerts.map((cert) => (
          <TiltCard
            key={cert.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedCert(cert)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedCert(cert);
              }
            }}
            className="card-specular group flex min-h-[206px] cursor-pointer flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#070d19]/90 p-5 transition hover:border-sky-200/40"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-sky-200">
                  {cert.category}
                </span>
                <div className="flex items-center gap-1.5">
                  {cert.credentialId && (
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-300">
                      <ShieldCheck className="h-2.5 w-2.5" /> ID
                    </span>
                  )}
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-sky-200">
                    <Award className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div>
                <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-slate-300/85">{cert.issuer}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px]">
              <span className="flex items-center gap-1 text-slate-300/80">
                <Calendar className="h-3.5 w-3.5" /> {cert.year}
              </span>
              <span className="flex items-center gap-0.5 text-sky-200 group-hover:text-white">
                Details <ChevronRight className="h-3 w-3" />
              </span>
            </div>
          </TiltCard>
        ))}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            data-cursor="native"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/82 backdrop-blur-md"
            />
            <motion.div
              ref={certModalRef}
              tabIndex={-1}
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="card-specular relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-[#060b16]/98 shadow-2xl focus:outline-none"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#050914] p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-sky-200/25 bg-sky-200/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-sky-200">
                      {selectedCert.category} · {selectedCert.year}
                    </span>
                    {selectedCertIdx >= 0 && (
                      <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400 tabular-nums">
                        {selectedCertIdx + 1} / {filteredCerts.length}
                      </span>
                    )}
                  </div>
                  <h3 id="cert-modal-title" className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-white">
                    {selectedCert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-slate-300/85">Issued by {selectedCert.issuer}</p>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="hidden rounded-md border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-slate-400 sm:inline">
                    ESC
                  </kbd>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close credential details"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                {selectedCert.credentialId && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#04070d] p-3.5 font-mono text-[11px]">
                    <div className="min-w-0">
                      <span className="block text-[9px] uppercase tracking-wider text-slate-400">Credential ID</span>
                      <span className="break-all text-sky-200">{selectedCert.credentialId}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopyCredential(selectedCert.credentialId ?? "")}
                      className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] text-white transition hover:bg-white/10"
                    >
                      {copiedId ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                      {copiedId ? "Copied" : "Copy"}
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-200" /> Key Topics Covered
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-200/90">
                    {(COMPETENCIES[selectedCert.id] ?? ["Core technical competency and applied labs"]).map((c) => (
                      <li key={c} className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-200" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#050914] px-5 py-3.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!canPrevCert}
                    onClick={() => stepCert(-1)}
                    aria-label="Previous credential"
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[10.5px] text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={!canNextCert}
                    onClick={() => stepCert(1)}
                    aria-label="Next credential"
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[10.5px] text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {selectedCert.verificationUrl && (
                    <a
                      href={selectedCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 font-mono text-[11px] text-sky-100 transition hover:bg-white/10"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> LinkedIn
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="min-h-[36px] cursor-pointer rounded-xl bg-white px-4 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
