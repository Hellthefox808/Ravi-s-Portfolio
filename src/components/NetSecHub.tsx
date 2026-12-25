import React, { useState, Suspense } from "react";
import { Shield, Terminal, Layers } from "lucide-react";
import SecurityTab from "./SecurityTab";

const NetworkPanel = React.lazy(() => import("./NetworkPanel"));
const SecurityBlueprintsPanel = React.lazy(() => import("./SecurityBlueprintsPanel"));

type SubTab = "topology" | "cli" | "blueprints";

export default function NetSecHub() {
  const [subTab, setSubTab] = useState<SubTab>("topology");

  const tabs: Array<{ id: SubTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "topology", label: "Topology & SOC", icon: Shield },
    { id: "cli", label: "Cisco IOS CLI Lab", icon: Terminal },
    { id: "blueprints", label: "Security Blueprints", icon: Layers },
  ];

  return (
    <div id="netsec-hub" className="space-y-8">
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
            Network &amp; Defense Lab
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Networking &amp; Security
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
            Interactive Cisco OSPF topology tracer, IOS CLI simulator, OWASP baseline controls, and
            threat-modeled security blueprints.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Network and security modules"
          className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#070d19]/85 p-1"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition ${
                  active ? "bg-white text-[#04070d]" : "text-slate-300 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {subTab === "topology" && <SecurityTab />}

      {subTab === "cli" && (
        <Suspense
          fallback={
            <div className="rounded-2xl border border-white/10 bg-[#070d19]/60 p-12 text-center font-mono text-xs text-slate-400">
              Loading Cisco IOS CLI lab...
            </div>
          }
        >
          <NetworkPanel />
        </Suspense>
      )}

      {subTab === "blueprints" && (
        <Suspense
          fallback={
            <div className="rounded-2xl border border-white/10 bg-[#070d19]/60 p-12 text-center font-mono text-xs text-slate-400">
              Loading security blueprints...
            </div>
          }
        >
          <SecurityBlueprintsPanel />
        </Suspense>
      )}
    </div>
  );
}
