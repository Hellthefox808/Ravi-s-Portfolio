import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Award,
  Database,
  Lock,
  Network,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Server,
  Shield,
  Terminal,
  Wifi,
} from "lucide-react";
import { OWASP_MATRIX, SOC_ATTACK_POOL, SOC_IP_POOL, SOC_SEVERITY_POOL, SOC_STATUS_POOL } from "../constants";
import type { Incident } from "../types";

interface TopologyNode {
  id: string;
  name: string;
  shortName: string;
  type: "router" | "firewall" | "switch" | "server" | "database";
  ip: string;
  x: number;
  y: number;
}

const TOPOLOGY_NODES: TopologyNode[] = [
  { id: "edge-gw", name: "Cisco WAN Edge (ASR 1000)", shortName: "WAN Edge", type: "router", ip: "198.51.100.1", x: 14, y: 50 },
  { id: "asa-fw", name: "Cisco ASA 5585-X Firewall", shortName: "ASA FW", type: "firewall", ip: "192.168.1.1", x: 38, y: 26 },
  { id: "core-sw", name: "Catalyst 3850 Core Switch", shortName: "Core Switch", type: "switch", ip: "192.168.1.2", x: 62, y: 50 },
  { id: "web-app", name: "RaviOS Application Node", shortName: "App Node", type: "server", ip: "10.0.10.15", x: 86, y: 26 },
  { id: "db-cluster", name: "PostgreSQL Vault Cluster", shortName: "DB Vault", type: "database", ip: "10.0.20.40", x: 86, y: 74 },
];

const INITIAL_INCIDENTS: Incident[] = [
  { id: "inc-1", time: "02:14:02", source: "198.51.100.77", type: "OWASP LFI Pattern Probe", severity: "HIGH", status: "FIREWALL_BLOCKED" },
  { id: "inc-2", time: "02:13:45", source: "192.0.2.44", type: "Suspicious API Bearer Probe", severity: "MEDIUM", status: "MITIGATED" },
  { id: "inc-3", time: "02:12:19", source: "198.51.100.12", type: "Anomalous Port Scan", severity: "LOW", status: "MONITORED" },
];

export default function SecurityTab() {
  const [selectedSource, setSelectedSource] = useState("edge-gw");
  const [selectedTarget, setSelectedTarget] = useState("db-cluster");
  const [pingStatus, setPingStatus] = useState<"idle" | "transmitting" | "done">("idle");
  const [pingLog, setPingLog] = useState<string[]>([]);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [isFeedActive, setIsFeedActive] = useState(true);
  const [severityFilter, setSeverityFilter] = useState<"ALL" | "HIGH" | "MEDIUM" | "LOW">("ALL");

  const clearPingTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearPingTimers();
  }, [clearPingTimers]);

  const handleExecutePing = useCallback(() => {
    if (pingStatus === "transmitting") return;
    clearPingTimers();
    const src = TOPOLOGY_NODES.find((n) => n.id === selectedSource) ?? TOPOLOGY_NODES[0]!;
    const dst = TOPOLOGY_NODES.find((n) => n.id === selectedTarget) ?? TOPOLOGY_NODES[4]!;

    setPingStatus("transmitting");
    setPingLog([`[ECHO_REQUEST] ${src.shortName} (${src.ip}) → ${dst.shortName} (${dst.ip})`]);

    timersRef.current.push(
      setTimeout(() => {
        setPingLog((prev) => [...prev, `[OSPF] Route lookup converged (Area 0, metric 10).`]);
      }, 500),
      setTimeout(() => {
        setPingLog((prev) => [...prev, `[ASA] Stateful inspection passed (no ACL match to drop).`]);
      }, 1050),
      setTimeout(() => {
        setPingLog((prev) => [
          ...prev,
          `[ECHO_REPLY] 64 bytes from ${dst.ip}: ttl=64 time=1.4ms [SIMULATION]`,
        ]);
        setPingStatus("done");
      }, 1600)
    );
  }, [selectedSource, selectedTarget, pingStatus, clearPingTimers]);

  useEffect(() => {
    if (!isFeedActive) return;
    const interval = setInterval(() => {
      const now = new Date();
      const inc: Incident = {
        id: `inc-${now.getTime()}`,
        time: now.toTimeString().slice(0, 8),
        source: SOC_IP_POOL[Math.floor(Math.random() * SOC_IP_POOL.length)] ?? "198.51.100.12",
        type: SOC_ATTACK_POOL[Math.floor(Math.random() * SOC_ATTACK_POOL.length)] ?? "Port Scan",
        severity: SOC_SEVERITY_POOL[Math.floor(Math.random() * SOC_SEVERITY_POOL.length)] ?? "LOW",
        status: SOC_STATUS_POOL[Math.floor(Math.random() * SOC_STATUS_POOL.length)] ?? "MONITORED",
      };
      setIncidents((prev) => [inc, ...prev.slice(0, 7)]);
    }, 6000);
    return () => clearInterval(interval);
  }, [isFeedActive]);

  const filteredIncidents = incidents.filter(
    (inc) => severityFilter === "ALL" || inc.severity === severityFilter
  );

  const srcNode = TOPOLOGY_NODES.find((n) => n.id === selectedSource) ?? TOPOLOGY_NODES[0]!;
  const dstNode = TOPOLOGY_NODES.find((n) => n.id === selectedTarget) ?? TOPOLOGY_NODES[4]!;

  return (
    <div id="security-tab" className="space-y-8">
      {/* Interactive SVG Topology */}
      <div className="rounded-3xl border border-white/10 bg-[#070d19]/85 p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Network className="h-4.5 w-4.5 text-sky-200" />
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
              Enterprise Topology Tracer (OSPFv2 / 802.1Q)
            </h3>
          </div>
          <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300">
            SIMULATION · TEST-NET IPs (RFC 5737)
          </span>
        </div>

        <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#03060c] sm:h-80">
          {/* Normalized viewBox so animated motion paths match node positions accurately */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="14" y1="50" x2="38" y2="26" stroke="rgba(147,197,253,0.3)" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
            <line x1="14" y1="50" x2="62" y2="50" stroke="rgba(147,197,253,0.22)" strokeWidth="0.5" />
            <line x1="38" y1="26" x2="62" y2="50" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" />
            <line x1="62" y1="50" x2="86" y2="26" stroke="rgba(147,197,253,0.28)" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
            <line x1="62" y1="50" x2="86" y2="74" stroke="rgba(147,197,253,0.35)" strokeWidth="0.6" />

            {pingStatus === "transmitting" && (
              <circle r="1.4" fill="#dce8ff">
                <animateMotion
                  dur="1.55s"
                  repeatCount="1"
                  path={`M ${srcNode.x} ${srcNode.y} L 62 50 L ${dstNode.x} ${dstNode.y}`}
                />
              </circle>
            )}
          </svg>

          {TOPOLOGY_NODES.map((node) => {
            const isSource = selectedSource === node.id;
            const isTarget = selectedTarget === node.id;
            return (
              <button
                key={node.id}
                type="button"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                onClick={() => {
                  if (node.id === selectedSource) return;
                  if (node.id === selectedTarget) return;
                  setSelectedTarget(node.id);
                }}
                className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1 rounded-2xl border p-2 sm:p-3 backdrop-blur-md transition ${
                  isSource
                    ? "border-white bg-[#102140] shadow-lg"
                    : isTarget
                    ? "border-sky-200 bg-[#0d1d38] shadow-lg"
                    : "border-white/15 bg-[#070d19]/92 hover:border-white/40"
                }`}
                aria-label={`Select destination ${node.name}`}
              >
                {node.type === "router" && <Wifi className="h-4 w-4 text-sky-200 sm:h-5 sm:w-5" />}
                {node.type === "firewall" && <Shield className="h-4 w-4 text-rose-300 sm:h-5 sm:w-5" />}
                {node.type === "switch" && <Network className="h-4 w-4 text-slate-200 sm:h-5 sm:w-5" />}
                {node.type === "server" && <Server className="h-4 w-4 text-sky-200 sm:h-5 sm:w-5" />}
                {node.type === "database" && <Database className="h-4 w-4 text-emerald-300 sm:h-5 sm:w-5" />}
                <span className="whitespace-nowrap font-mono text-[9px] font-semibold text-white sm:text-[10px]">
                  {node.shortName}
                </span>
                <span className="hidden font-mono text-[8px] text-slate-400 sm:block">{node.ip}</span>
              </button>
            );
          })}
        </div>

        {/* Ping Controls & Log */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div>
                <label htmlFor="icmp-source-node" className="mb-1 block text-[10px] text-slate-400">
                  Source
                </label>
                <select
                  id="icmp-source-node"
                  value={selectedSource}
                  onChange={(e) => setSelectedSource(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#04070d] p-2 text-[11px] text-white focus:border-sky-200 focus:outline-none"
                >
                  {TOPOLOGY_NODES.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.shortName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="icmp-dest-node" className="mb-1 block text-[10px] text-slate-400">
                  Destination
                </label>
                <select
                  id="icmp-dest-node"
                  value={selectedTarget}
                  onChange={(e) => setSelectedTarget(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#04070d] p-2 text-[11px] text-white focus:border-sky-200 focus:outline-none"
                >
                  {TOPOLOGY_NODES.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={handleExecutePing}
              disabled={pingStatus === "transmitting"}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white py-2.5 font-mono text-xs font-bold text-[#04070d] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {pingStatus === "transmitting" ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
              {pingStatus === "transmitting" ? "Tracing Packet..." : "Run ICMP Trace"}
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#03060c] p-4 font-mono text-xs lg:col-span-7">
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] uppercase tracking-wider text-slate-400">
              <span>Packet Trace Output</span>
              <Terminal className="h-3.5 w-3.5 text-sky-200" />
            </div>
            <div className="max-h-28 space-y-1 overflow-y-auto text-[11px] text-sky-100">
              {pingLog.length === 0 ? (
                <p className="text-slate-500">Pick source and destination nodes and click Run ICMP Trace.</p>
              ) : (
                pingLog.map((entry, idx) => <div key={`${idx}-${entry.slice(0, 10)}`}>{entry}</div>)
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Simulated SIEM Feed + Verified OWASP Matrix */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col rounded-3xl border border-white/10 bg-[#070d19]/85 p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 text-sky-200" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                SIEM Event Feed (Simulation)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsFeedActive((v) => !v)}
              aria-label={isFeedActive ? "Pause simulated feed" : "Resume simulated feed"}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-200 transition hover:bg-white/10"
            >
              {isFeedActive ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {isFeedActive ? "Pause" : "Resume"}
            </button>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {(["ALL", "HIGH", "MEDIUM", "LOW"] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[10px] transition ${
                  severityFilter === sev
                    ? "border-white bg-white font-semibold text-[#04070d]"
                    : "border-white/10 text-slate-300 hover:text-white"
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <AnimatePresence initial={false}>
              {filteredIncidents.map((inc) => (
                <motion.div
                  key={inc.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#04070d]/70 p-3 font-mono text-xs"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        inc.severity === "HIGH"
                          ? "bg-rose-400"
                          : inc.severity === "MEDIUM"
                          ? "bg-amber-300"
                          : "bg-sky-300"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">{inc.type}</p>
                      <p className="text-[10px] text-slate-400">
                        {inc.source} · {inc.time}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[9px] font-semibold text-sky-200">
                    {inc.status}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6 lg:col-span-6">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-sky-200" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  OWASP Top 10 Controls Applied
                </h3>
              </div>
              <span className="font-mono text-[10px] text-slate-400">BASELINE</span>
            </div>
            <div className="space-y-3">
              {OWASP_MATRIX.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-white">{item.title}</span>
                    <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9px] text-sky-200">
                      {item.owasp}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.def}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-sky-200/20 bg-sky-200/[0.05] p-4">
            <Award className="h-5 w-5 shrink-0 text-sky-200" />
            <div>
              <p className="font-mono text-xs font-semibold text-white">Verified Security Credentials</p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                AWS AI Security, Compliance &amp; Governance · Designing Cisco Security Infrastructure (SDSI)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
