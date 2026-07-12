import React from "react";
import { Shield, Cpu, Award } from "lucide-react";
import { OWASP_MATRIX } from "../constants";

interface Incident {
  time: string;
  source: string;
  type: string;
  severity: "HIGH" | "MEDIUM" | "LOW";
  status: string;
}

interface SecurityTabProps {
  socIncidents: Incident[];
}

export default function SecurityTab({ socIncidents }: SecurityTabProps) {
  return (
    <div id="security-tab" className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      <div className="lg:col-span-12">
        <span className="text-xs text-rose-400 font-mono tracking-widest uppercase">SECURITY HUB</span>
        <h2 className="text-3xl font-display font-bold text-white mt-1">SOC Security & Defense Map</h2>
        <p className="text-xs text-slate-400 mt-1">
          Aggregated threat analysis feed tracking traffic abnormalities and defensive mitigation strategies.
        </p>
      </div>

      {/* Simulated Live Incident Log stream */}
      <div className="lg:col-span-6 bg-slate-950/80 border border-slate-900 rounded-3xl p-6 flex flex-col justify-between h-[450px]">
        <div>
          <div className="flex justify-between items-center border-b border-slate-900 pb-4 mb-4">
            <h3 className="text-sm font-mono font-bold text-slate-200 flex items-center gap-2">
              <Shield className="w-4.5 h-4.5 text-rose-400" /> Active Threat Mitigator Feed
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 bg-rose-950 text-rose-400 rounded select-none">
              SIEM LIVE ENGINE
            </span>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {socIncidents.map((inc, i) => (
              <div
                key={i}
                className="p-3 bg-slate-900/40 rounded-xl border border-slate-900 flex justify-between items-center gap-4 hover:bg-slate-900/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      inc.severity === "HIGH"
                        ? "bg-rose-500 animate-pulse"
                        : inc.severity === "MEDIUM"
                        ? "bg-amber-500"
                        : "bg-blue-400"
                    }`}
                  />
                  <div>
                    <p className="text-xs font-mono font-bold text-slate-200">{inc.type}</p>
                    <span className="text-[10px] text-slate-500 font-mono">
                      SRC: {inc.source} | UTC: {inc.time}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-[9px] font-mono px-2 py-0.5 rounded select-none ${
                    inc.status === "BLOCKED" || inc.status === "FIREWALL_BLOCKED"
                      ? "bg-rose-950 text-rose-400"
                      : inc.status === "SANITIZED" || inc.status === "MITIGATED"
                      ? "bg-emerald-950 text-emerald-400"
                      : "bg-blue-950 text-blue-400"
                  }`}
                >
                  {inc.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-900 pt-4 flex justify-between text-[10px] font-mono text-slate-500 select-none">
          <span>IDS SIGNATURE COUNT: 154</span>
          <span>STATEFUL: CONNECTED</span>
        </div>
      </div>

      {/* MITRE ATT&CK Mapping & Defensive matrix */}
      <div className="lg:col-span-6 bg-slate-900/30 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between h-[450px]">
        <div>
          <h3 className="text-sm font-mono font-bold text-slate-200 mb-4 flex items-center gap-2">
            <Cpu className="w-4.5 h-4.5 text-purple-400" /> Mitigation Matrix (OWASP & MITRE Compliance)
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {OWASP_MATRIX.map((matrix) => (
              <div key={matrix.id} className="p-3 bg-slate-950/60 rounded-xl border border-slate-900">
                <span className="text-[9px] font-mono text-slate-500">{matrix.owasp}</span>
                <h4 className="text-xs font-mono font-semibold text-slate-200 mt-1">{matrix.title}</h4>
                <p className="text-[10px] text-slate-400 font-light leading-relaxed mt-1">
                  {matrix.def}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 p-3 bg-blue-950/20 border border-blue-500/20 rounded-xl flex items-center justify-between">
          <div>
            <h4 className="text-xs font-mono text-sky-400">Cybersecurity Practitioner Certification</h4>
            <p className="text-[10px] text-slate-400 font-sans">Accredited CompTIA CySA+ and Cloud Security Analyst</p>
          </div>
          <Award className="w-6 h-6 text-sky-400" />
        </div>
      </div>
    </div>
  );
}
