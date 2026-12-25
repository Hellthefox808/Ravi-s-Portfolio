import React, { useState, useEffect, useRef } from "react";
import { Check, Copy, Layers, Monitor, Network, Radio, RefreshCw, Server, ShieldAlert, Terminal } from "lucide-react";

interface DeviceNode {
  id: string;
  name: string;
  ip: string;
  type: "router" | "switch" | "firewall" | "server" | "client";
  status: "ONLINE" | "FILTERING";
  os: string;
  config: string;
}

const DEVICES: DeviceNode[] = [
  {
    id: "r1",
    name: "Ranchi-Gateway-R1 (ISR 4431)",
    ip: "192.168.10.1",
    type: "router",
    status: "ONLINE",
    os: "Cisco IOS-XE 16.9",
    config: `! Cisco IOS Configuration — Ranchi-Gateway-R1
hostname Ranchi-Gateway-R1
!
interface GigabitEthernet0/0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
!
router ospf 10
 network 192.168.10.0 0.0.0.255 area 0
 default-information originate
!`,
  },
  {
    id: "fw1",
    name: "Fortress-ASA-5516 (Firewall)",
    ip: "10.0.20.1",
    type: "firewall",
    status: "FILTERING",
    os: "ASA OS v9.12",
    config: `! Cisco ASA 5516 Stateful Firewall Policy
hostname Firewall-ASA-01
!
access-list OUTSIDE_IN extended permit tcp any host 10.0.20.10 eq 443
access-list OUTSIDE_IN extended deny ip any any log
!
policy-map global_policy
 class inspection_default
  inspect icmp
  inspect tcp
!`,
  },
  {
    id: "sw1",
    name: "Core-Switch-S1 (Catalyst 9300)",
    ip: "192.168.10.2",
    type: "switch",
    status: "ONLINE",
    os: "Catalyst IOS-XE",
    config: `! Cisco Catalyst Core Switch S1
hostname Core-Switch-S1
!
vlan 10
 name LAN_PROD
vlan 20
 name LAN_MGMT
!
interface range GigabitEthernet1/0/1-12
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
!`,
  },
  {
    id: "srv1",
    name: "App-DB-Primary (Linux)",
    ip: "10.0.20.10",
    type: "server",
    status: "ONLINE",
    os: "Linux 6.x / PostgreSQL",
    config: `# Host Network Profile — App-DB-Primary
host: App-DB-Primary
ip: 10.0.20.10/24
gateway: 10.0.20.1
listen: internal VLAN only (5432/tcp)
tls: required`,
  },
  {
    id: "c1",
    name: "Engineering-Workstation",
    ip: "192.168.10.55",
    type: "client",
    status: "ONLINE",
    os: "VLAN 10 Endpoint",
    config: `# Workstation Profile
hostname Workstation-Ravi
ip address 192.168.10.55/24
gateway 192.168.10.1
dns 1.1.1.1 8.8.8.8`,
  },
];

function getDeviceIcon(type: DeviceNode["type"]) {
  switch (type) {
    case "router":
      return <Network className="h-5 w-5 text-sky-200" />;
    case "firewall":
      return <ShieldAlert className="h-5 w-5 text-rose-300" />;
    case "switch":
      return <Layers className="h-5 w-5 text-slate-200" />;
    case "server":
      return <Server className="h-5 w-5 text-emerald-300" />;
    case "client":
      return <Monitor className="h-5 w-5 text-sky-200" />;
  }
}

export default function NetworkPanel() {
  const [selectedId, setSelectedId] = useState<string>("r1");
  const [commandInput, setCommandInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "Cisco IOS lab simulator ready (type 'help' for supported commands).",
    "OSPF adjacency established: Ranchi-Gateway-R1 <-> 192.168.10.2 (Area 0).",
    "Stateful inspection active on Firewall-ASA-01.",
  ]);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const selectedDevice = DEVICES.find((d) => d.id === selectedId) ?? DEVICES[0]!;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleExec = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = commandInput.trim();
    if (!raw) return;
    const lower = raw.toLowerCase();
    let reply: string[] = [];

    if (lower === "clear") {
      setLogs(["Terminal cleared. Type 'help' for commands."]);
      setCommandInput("");
      return;
    }
    if (lower === "help") {
      reply = [
        "Commands: ping <host>, show ip route, show vlan brief, show access-lists, clear",
      ];
    } else if (lower.startsWith("ping ")) {
      const target = raw.slice(5).trim().slice(0, 64) || "192.168.10.1";
      reply = [
        `PING ${target} (56 data bytes) [SIMULATION]`,
        `64 bytes from ${target}: icmp_seq=1 ttl=64 time=0.9ms`,
        `64 bytes from ${target}: icmp_seq=2 ttl=64 time=1.1ms`,
        `--- 2 packets transmitted, 2 received, 0% packet loss ---`,
      ];
      setPulseCount((c) => c + 1);
    } else if (lower === "show ip route") {
      reply = [
        "O   10.0.20.0/24 [110/20] via 192.168.10.2, Area 0",
        "C   192.168.10.0/24 is directly connected, GigabitEthernet0/0/0",
        "S*  0.0.0.0/0 [1/0] via 198.51.100.1",
      ];
    } else if (lower === "show vlan brief") {
      reply = [
        "10   LAN_PROD    active    Gi1/0/1-12",
        "20   LAN_MGMT    active    Gi1/0/13-16",
      ];
    } else if (lower === "show access-lists") {
      reply = [
        "OUTSIDE_IN: 10 permit tcp any host 10.0.20.10 eq 443",
        "OUTSIDE_IN: 20 deny ip any any log",
      ];
    } else {
      reply = [`Unknown command '${raw.slice(0, 40)}'. Type 'help' to see available commands.`];
    }

    setLogs((prev) => [`RaviOS# ${raw}`, ...reply.reverse(), ...prev].slice(0, 30));
    setCommandInput("");
  };

  const handleCopyConfig = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(selectedDevice.config);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="network-panel-container" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#081020]/80 p-5 sm:flex-row sm:items-center lg:col-span-12">
        <div>
          <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-white">
            <Radio className="h-4 w-4 text-sky-200" /> Cisco IOS Lab &amp; CLI Simulator
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Simulated Packet Tracer-style lab. Select a device to inspect its IOS template or run CLI commands.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPulseCount((c) => c + 1);
            setLogs((prev) => [
              `[SIM] ICMP echo verified via ${selectedDevice.name} (pulse #${pulseCount + 1})`,
              ...prev.slice(0, 29),
            ]);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs text-white transition hover:bg-white/10"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Test Packet Pulse
        </button>
      </div>

      {/* Device selector strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-12 lg:grid-cols-5">
        {DEVICES.map((device) => {
          const isSelected = device.id === selectedId;
          return (
            <button
              key={device.id}
              type="button"
              onClick={() => setSelectedId(device.id)}
              className={`flex cursor-pointer flex-col items-start gap-2 rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-sky-200/50 bg-[#0f1d38] text-white"
                  : "border-white/10 bg-[#070d19]/80 text-slate-300 hover:border-white/25"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                {getDeviceIcon(device.type)}
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
                  {device.status}
                </span>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-white">{device.name.split(" (")[0]}</p>
                <p className="mt-0.5 font-mono text-[10px] text-sky-200">{device.ip}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* CLI terminal */}
      <div className="flex h-[320px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#04070d] lg:col-span-7">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#081020] px-4 py-2.5">
          <span className="flex items-center gap-2 font-mono text-xs font-semibold text-white">
            <Terminal className="h-3.5 w-3.5 text-sky-200" /> Interactive CLI Console
          </span>
          <span className="font-mono text-[10px] text-slate-400">SIMULATION</span>
        </div>
        <div className="flex flex-1 flex-col-reverse gap-1 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed text-sky-100">
          {logs.map((line, i) => (
            <div key={`${i}-${line.slice(0, 12)}`}>{line}</div>
          ))}
        </div>
        <form onSubmit={handleExec} className="flex gap-2 border-t border-white/10 bg-[#070d19] p-2.5">
          <label htmlFor="cisco-cli-input" className="flex items-center px-1 font-mono text-xs text-slate-400">
            RaviOS#
          </label>
          <input
            id="cisco-cli-input"
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="help | show ip route | ping 10.0.20.10"
            className="flex-1 bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-white px-3 py-1 font-mono text-[10px] font-bold text-[#04070d] transition hover:bg-slate-200"
          >
            EXEC
          </button>
        </form>
      </div>

      {/* Selected device config */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#070d19]/85 p-5 lg:col-span-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-sky-200">
              {selectedDevice.os}
            </span>
            <h4 className="font-mono text-sm font-bold text-white">{selectedDevice.name}</h4>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyConfig()}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-200 transition hover:bg-white/10"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="flex-1 overflow-x-auto rounded-xl border border-white/10 bg-[#03060c] p-4 font-mono text-[11px] leading-relaxed text-slate-200">
          {selectedDevice.config}
        </pre>
      </div>
    </div>
  );
}
