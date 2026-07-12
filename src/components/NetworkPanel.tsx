import React, { useState, useEffect } from "react";
import { Server, Network, ShieldAlert, Monitor, Terminal, Radio, Cpu, RefreshCw, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Node {
  id: string;
  name: string;
  ip: string;
  type: "router" | "switch" | "firewall" | "server" | "client";
  status: "ONLINE" | "STANDBY" | "FILTERING";
  config: string;
}

const NODES_DATA: Node[] = [
  {
    id: "r1",
    name: "Ranchi-Gateway-R1 (ISR 4431)",
    ip: "192.168.10.1",
    type: "router",
    status: "ONLINE",
    config: `! Cisco IOS Configuration for रांची-R1 Router
hostname Ranchi-Gateway-R1
!
interface GigabitEthernet0/0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
!
router ospf 10
 network 192.168.10.0 0.0.0.255 area 0
 default-information originate
!`
  },
  {
    id: "fw1",
    name: "Fortress-ASA-5516 (Firewall)",
    ip: "10.0.20.1",
    type: "firewall",
    status: "FILTERING",
    config: `! Cisco ASA 5516 Configuration
hostname Firewall-ASA-01
!
access-list OUTSIDE_IN extended permit tcp any host 10.0.20.10 eq 443
access-list OUTSIDE_IN extended deny ip any any
!
class-map inspection_default
 match default-inspection-traffic
!
policy-map global_policy
 class inspection_default
  inspect icmp
  inspect stateful-tcp-traffic
!`
  },
  {
    id: "sw1",
    name: "Core-Switch-S1 (Catalyst 9300)",
    ip: "192.168.10.2",
    type: "switch",
    status: "ONLINE",
    config: `! Cisco Catalyst Core Switch S1
hostname Core-Switch-S1
!
vlan 10
 name LAN_PROD
vlan 20
 name LAN_MGMT
!
interface Range GigabitEthernet1/0/1-12
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
!`
  },
  {
    id: "srv1",
    name: "Synapse-Postgres-Primary",
    ip: "10.0.20.10",
    type: "server",
    status: "ONLINE",
    config: `! Database Host Network Profile
hostname Synapse-Postgres-Primary
ip address 10.0.20.10 subnet 255.255.255.0
gateway 10.0.20.1
dns-nameserver 1.1.1.1 8.8.8.8
!
listen_addresses = '*'
port = 5432
max_connections = 100
shared_buffers = 256MB`
  },
  {
    id: "c1",
    name: "Engineering-Workstation (VLAN 10)",
    ip: "192.168.10.55",
    type: "client",
    status: "ONLINE",
    config: `! Client Terminal Configuration
hostname Workstation-Ravi
ip address 192.168.10.55/24
gateway 192.168.10.1
!
ping Ranchi-Gateway-R1
PING 192.168.10.1 (192.168.10.1) 56(84) bytes of data.
64 bytes from 192.168.10.1: icmp_seq=1 ttl=64 time=0.82 ms`
  }
];

export default function NetworkPanel() {
  const [selectedNode, setSelectedNode] = useState<Node>(NODES_DATA[0]);
  const [packetTrigger, setPacketTrigger] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "Initializing Cisco IOS Simulator...",
    "OSPF adjacency established on रांची-Gateway-R1 with neighbor 192.168.10.2",
    "Stateful inspection operational on Firewall-ASA-01.",
    "System listening for ICMP traffic..."
  ]);
  const [customPingTarget, setCustomPingTarget] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setPacketTrigger((prev) => prev + 1);
      // Append mock logs occasionally
      const trafficTypes = ["ICMP Ping", "TCP SSL/TLS", "DNS Query", "DB Query"];
      const randomType = trafficTypes[Math.floor(Math.random() * trafficTypes.length)];
      const logMsg = `[Traffic Log] Packet [${randomType}] successfully traversed Ranchi-Gateway-R1 to destination ${
        randomType === "DB Query" ? "10.0.20.10" : "1.1.1.1"
      } (RTT < 1.2ms)`;
      setTerminalLogs((prev) => [logMsg, ...prev.slice(0, 5)]);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleCustomPing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPingTarget) return;
    setTerminalLogs((prev) => [
      `PING ${customPingTarget} (56 data bytes)...`,
      `64 bytes from ${customPingTarget}: icmp_seq=1 ttl=64 time=1.04ms`,
      `64 bytes from ${customPingTarget}: icmp_seq=2 ttl=64 time=0.95ms`,
      `--- ${customPingTarget} ping statistics ---`,
      `2 packets transmitted, 2 received, 0% packet loss, time 1001ms`,
      ...prev
    ]);
    setPacketTrigger((prev) => prev + 1);
    setCustomPingTarget("");
  };

  return (
    <div id="network-panel-container" className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 text-slate-100">
      {/* Top Header Controls */}
      <div className="lg:col-span-12 bg-slate-900/90 border border-slate-800/80 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-lg font-mono font-bold text-sky-400 flex items-center gap-2">
            <Radio className="w-5 h-5 animate-pulse" /> Cisco Network Topology Simulator
          </h2>
          <p className="text-xs text-slate-400">
            Interactive routing path visualizer and Cisco IOS template builder. Click nodes to query.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPacketTrigger((prev) => prev + 1)}
            className="px-3 py-1.5 bg-sky-950 border border-sky-800 text-sky-300 rounded-lg text-xs font-mono flex items-center gap-1.5 hover:bg-sky-900/80 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Trigger Simulated Packet
          </button>
        </div>
      </div>

      {/* Visual Canvas of Nodes */}
      <div className="lg:col-span-7 bg-slate-950/80 border border-slate-900 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[420px]">
        {/* Dynamic Canvas Background mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:32px_32px] opacity-25" />

        <div className="relative z-10 w-full h-full flex flex-col justify-center items-center py-6">
          {/* Node Connections & Animations */}
          <div className="w-full max-w-lg flex justify-between items-center relative my-12 px-6">
            {/* Absolute high-tech SVG cabling overlay representing routing and backbone pathways */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cable-grad-prod" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="25%" stopColor="#2dd4bf" />
                  <stop offset="50%" stopColor="#c084fc" />
                  <stop offset="75%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
              {/* Sleek curvy connection links representing network cabling topology */}
              <path d="M 5,50 C 25,15 45,85 50,50 C 55,15 75,85 95,50" fill="none" stroke="url(#cable-grad-prod)" strokeWidth="1.5" strokeOpacity="0.45" />
              <path d="M 5,50 C 25,15 45,85 50,50 C 55,15 75,85 95,50" fill="none" stroke="#22d3ee" strokeWidth="0.5" strokeOpacity="0.8" strokeDasharray="3,6" />
              {/* Secondary reference grounding segment */}
              <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </svg>
            
            {/* Animated packet circles */}
            <AnimatePresence mode="popLayout">
              {packetTrigger >= 0 && (
                <motion.div
                  key={`packet-a-${packetTrigger}`}
                  initial={{ left: "10%", y: "-50%" }}
                  animate={{ 
                    left: "90%",
                    y: ["-50%", "-180%", "80%", "-50%", "-180%", "80%", "-50%"] 
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 4.2, ease: "linear" }}
                  className="absolute top-1/2 w-3.5 h-3.5 bg-gradient-to-r from-cyan-400 to-sky-500 rounded-full blur-xs shadow-[0_0_12px_#22d3ee] z-10"
                />
              )}
              {packetTrigger >= 0 && (
                <motion.div
                  key={`packet-b-${packetTrigger}`}
                  initial={{ left: "50%", y: "-50%", scale: 1 }}
                  animate={{ 
                    left: "15%", 
                    y: ["-50%", "80%", "-180%", "-50%"],
                    scale: [1, 1.25, 1] 
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 3.2, ease: "linear" }}
                  className="absolute top-1/2 w-2.5 h-2.5 bg-pink-500 rounded-full blur-xs shadow-[0_0_8px_#ec4899] z-10"
                />
              )}
            </AnimatePresence>

            {/* Node Element: Client Workstation */}
            <button
              onClick={() => setSelectedNode(NODES_DATA[4])}
              className={`relative z-10 flex flex-col items-center group focus:outline-none`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  selectedNode.id === "c1"
                    ? "bg-sky-950/90 border-sky-400 shadow-[0_0_15px_#38bdf8]"
                    : "bg-slate-900 border-slate-700 group-hover:border-slate-500"
                }`}
              >
                <Monitor className="w-6 h-6 text-sky-400" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-2">Workstation</span>
            </button>

            {/* Node Element: Switch */}
            <button
              onClick={() => setSelectedNode(NODES_DATA[2])}
              className={`relative z-10 flex flex-col items-center group focus:outline-none`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  selectedNode.id === "sw1"
                    ? "bg-sky-950/90 border-sky-400 shadow-[0_0_15px_#38bdf8]"
                    : "bg-slate-900 border-slate-700 group-hover:border-slate-500"
                }`}
              >
                <Layers className="w-6 h-6 text-teal-400" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-2">Core Switch</span>
            </button>

            {/* Node Element: Router */}
            <button
              onClick={() => setSelectedNode(NODES_DATA[0])}
              className={`relative z-10 flex flex-col items-center group focus:outline-none`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  selectedNode.id === "r1"
                    ? "bg-sky-950/90 border-sky-400 shadow-[0_0_15px_#38bdf8]"
                    : "bg-slate-900 border-slate-700 group-hover:border-slate-500"
                }`}
              >
                <Network className="w-6 h-6 text-purple-400" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-2">ISR Gateway</span>
            </button>

            {/* Node Element: Firewall */}
            <button
              onClick={() => setSelectedNode(NODES_DATA[1])}
              className={`relative z-10 flex flex-col items-center group focus:outline-none`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  selectedNode.id === "fw1"
                    ? "bg-sky-950/90 border-rose-400 shadow-[0_0_15px_#f43f5e]"
                    : "bg-slate-900 border-slate-700 group-hover:border-slate-500"
                }`}
              >
                <ShieldAlert className="w-6 h-6 text-rose-400" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-2">ASA Firewall</span>
            </button>

            {/* Node Element: SQL/Postgres Server */}
            <button
              onClick={() => setSelectedNode(NODES_DATA[3])}
              className={`relative z-10 flex flex-col items-center group focus:outline-none`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  selectedNode.id === "srv1"
                    ? "bg-sky-950/90 border-sky-400 shadow-[0_0_15px_#38bdf8]"
                    : "bg-slate-900 border-slate-700 group-hover:border-slate-500"
                }`}
              >
                <Server className="w-6 h-6 text-emerald-400" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-2">DB Server</span>
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="border-t border-slate-900 pt-4 flex flex-wrap gap-4 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Active (Online)
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" /> ASA Stateful Filters
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" /> Simulated packets
          </div>
        </div>
      </div>

      {/* Cisco IOS CLI & Node Details */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Node Profile */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-mono px-2 py-0.5 bg-slate-800 text-sky-400 rounded-md">
                ACTIVE DEVICE INTERROGATION
              </span>
              <h3 className="text-sm font-mono font-bold mt-1 text-white">{selectedNode.name}</h3>
            </div>
            <span
              className={`text-[9px] font-mono px-2 py-0.5 rounded-md ${
                selectedNode.status === "ONLINE"
                  ? "bg-emerald-950 text-emerald-400"
                  : "bg-rose-950 text-rose-400"
              }`}
            >
              {selectedNode.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-950/60 p-3 rounded-lg border border-slate-900">
            <div>
              <span className="text-slate-500">MANAGEMENT IP</span>
              <p className="text-slate-200 mt-0.5">{selectedNode.ip}</p>
            </div>
            <div>
              <span className="text-slate-500">OS ARCHITECTURE</span>
              <p className="text-slate-200 mt-0.5">
                {selectedNode.type === "router"
                  ? "Cisco IOS-XE 16.9"
                  : selectedNode.type === "firewall"
                  ? "ASA OS v9.12"
                  : selectedNode.type === "switch"
                  ? "Catalyst OS v15.2"
                  : "Linux 6.x / pg_node"}
              </p>
            </div>
          </div>
        </div>

        {/* Cisco Terminal Terminal */}
        <div className="bg-slate-950 border border-slate-900 rounded-xl flex flex-col overflow-hidden h-[240px]">
          <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-950">
            <span className="text-xs font-mono font-semibold text-slate-300 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-sky-400" /> CLI Terminal Simulator
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
          </div>

          <div className="p-3 flex-1 overflow-y-auto font-mono text-[11px] text-emerald-400 flex flex-col-reverse gap-1 scrollbar-thin">
            {terminalLogs.map((log, index) => (
              <div key={index} className="leading-tight">
                <span className="text-slate-500">&gt;</span> {log}
              </div>
            ))}
          </div>

          {/* Prompt input */}
          <form onSubmit={handleCustomPing} className="border-t border-slate-900 bg-slate-950/60 p-2 flex gap-2">
            <span className="font-mono text-xs text-slate-500 flex items-center px-1">RaviOS#</span>
            <input
              type="text"
              value={customPingTarget}
              onChange={(e) => setCustomPingTarget(e.target.value)}
              placeholder="ping 8.8.8.8"
              className="flex-1 bg-transparent border-0 font-mono text-xs text-slate-200 focus:outline-none focus:ring-0 placeholder-slate-700"
            />
            <button
              type="submit"
              className="px-2.5 py-1 bg-emerald-950 border border-emerald-800 text-emerald-400 rounded text-[10px] font-mono hover:bg-emerald-900 transition-colors"
            >
              EXEC
            </button>
          </form>
        </div>

        {/* IOS Configuration Codebox */}
        <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 flex flex-col gap-2">
          <div className="flex justify-between items-center text-xs font-mono text-slate-400">
            <span>DEVICE CONFIGURATION TEMPLATE</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(selectedNode.config);
              }}
              className="text-[10px] hover:text-white transition-colors"
            >
              Copy Template
            </button>
          </div>
          <pre className="text-[10px] font-mono text-slate-300 bg-slate-900/60 p-3 rounded-lg overflow-x-auto max-h-[140px] leading-relaxed select-all">
            {selectedNode.config}
          </pre>
        </div>
      </div>
    </div>
  );
}
