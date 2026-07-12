/** Shared constants extracted from inline data in components */

/** OWASP / MITRE compliance matrix items for SecurityTab */
export const OWASP_MATRIX = [
  {
    id: "m1",
    title: "Injection Prevention",
    owasp: "A03:2021-Injection",
    def: "Parameterization, pg pool scrubbing, and raw query sanitization pipelines."
  },
  {
    id: "m2",
    title: "Broken Auth Mitigation",
    owasp: "A01:2021-Broken Access",
    def: "Stateful JWT validation protocols, session timeouts, and locked CORS config."
  },
  {
    id: "m3",
    title: "Insecure Deserialization",
    owasp: "A08:2021-Software Integrity",
    def: "Zod Schema payload validation gating all REST and JSON Express request interfaces."
  },
  {
    id: "m4",
    title: "Security Misconfig Filters",
    owasp: "A05:2021-Security Misconfig",
    def: "Disabled browser frame exposure, gated dev tools headers, and secret proxy APIs."
  }
];

/** XGBoost feature importance weights for DataScienceTab */
export const FEATURE_WEIGHTS = [
  { feat: "IP_Subnet_Risk_Factor", val: 82, color: "bg-cyan-500" },
  { feat: "TLS_Handshake_Timestamp", val: 68, color: "bg-blue-500" },
  { feat: "VLAN_Hops_Quantity", val: 54, color: "bg-purple-500" },
  { feat: "Payload_Entropy_Measure", val: 38, color: "bg-pink-500" }
];

/** AI Chat suggestion chips */
export const AI_CHAT_SUGGESTIONS = [
  "Analyze Ravi's Cisco Topology",
  "Extract Full Stack Portfolio",
  "Query Machine Learning Models",
  "Identify SOC Threat Protocols"
];

/** SOC simulator data pools */
export const SOC_IP_POOL = ["114.23.99.12", "88.192.10.5", "195.44.11.23", "203.0.113.82"];
export const SOC_ATTACK_POOL = ["Anomalous Port Scan", "Suspicious API Bearer Scan", "OWASP Top10 LFI Probe", "SMTP Relaying Alert"];
export const SOC_SEVERITY_POOL: Array<"HIGH" | "MEDIUM" | "LOW"> = ["MEDIUM", "HIGH", "LOW"];
export const SOC_STATUS_POOL = ["MITIGATED", "MONITORED", "FIREWALL_BLOCKED", "CENSORED"];

/** Category color mapping for project cards */
export function getCategoryColors(category: string) {
  const normCat = category.toLowerCase();
  if (normCat.includes("ai") || normCat.includes("intelligence") || normCat.includes("nlp") || normCat.includes("ml")) {
    return {
      border: "border-cyan-500/20 hover:border-cyan-400/40 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]",
      badge: "bg-cyan-950/40 text-cyan-300 border border-cyan-800/30",
      iconColor: "group-hover:text-cyan-400",
      exploreColor: "text-cyan-400 group-hover:text-cyan-300"
    };
  } else if (normCat.includes("crm") || normCat.includes("automation") || normCat.includes("funnel") || normCat.includes("devops")) {
    return {
      border: "border-purple-500/20 hover:border-purple-400/40 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]",
      badge: "bg-purple-950/40 text-purple-300 border border-purple-800/30",
      iconColor: "group-hover:text-purple-400",
      exploreColor: "text-purple-400 group-hover:text-purple-300"
    };
  } else if (normCat.includes("cyber") || normCat.includes("security") || normCat.includes("network")) {
    return {
      border: "border-rose-500/20 hover:border-rose-400/40 hover:shadow-[0_0_25px_rgba(244,63,94,0.15)]",
      badge: "bg-rose-950/40 text-rose-300 border border-rose-800/30",
      iconColor: "group-hover:text-rose-400",
      exploreColor: "text-rose-400 group-hover:text-rose-300"
    };
  } else if (normCat.includes("data") || normCat.includes("analytics") || normCat.includes("science")) {
    return {
      border: "border-indigo-500/20 hover:border-indigo-400/40 hover:shadow-[0_0_25px_rgba(99,102,241,0.15)]",
      badge: "bg-indigo-950/40 text-indigo-300 border border-indigo-800/30",
      iconColor: "group-hover:text-indigo-400",
      exploreColor: "text-indigo-400 group-hover:text-indigo-300"
    };
  } else if (normCat.includes("mobile") || normCat.includes("app")) {
    return {
      border: "border-pink-500/20 hover:border-pink-400/40 hover:shadow-[0_0_25px_rgba(236,72,153,0.15)]",
      badge: "bg-pink-950/40 text-pink-300 border border-pink-800/30",
      iconColor: "group-hover:text-pink-400",
      exploreColor: "text-pink-400 group-hover:text-pink-300"
    };
  } else if (normCat.includes("iot") || normCat.includes("cloud") || normCat.includes("internet")) {
    return {
      border: "border-emerald-500/20 hover:border-emerald-400/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]",
      badge: "bg-emerald-950/40 text-emerald-300 border border-emerald-800/30",
      iconColor: "group-hover:text-emerald-400",
      exploreColor: "text-emerald-400 group-hover:text-emerald-300"
    };
  }
  return {
    border: "border-slate-800/80 hover:border-slate-700 hover:shadow-[0_0_20px_rgba(148,163,184,0.08)]",
    badge: "bg-slate-900/60 text-slate-300 border border-slate-800/50",
    iconColor: "group-hover:text-slate-300",
    exploreColor: "text-slate-400 group-hover:text-slate-200"
  };
}

/** Social link URLs */
export const SOCIAL_LINKS = {
  github: "https://github.com/Hellthefox808",
  linkedin: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii",
};

/** ROC curve math helper */
export function getRocPoint(thresh: number) {
  const fpr = parseFloat((Math.pow(1 - thresh, 2)).toFixed(3));
  const tpr = parseFloat((1 - Math.pow(thresh, 2)).toFixed(3));
  const precision = parseFloat((tpr / (tpr + fpr + 0.05)).toFixed(3));
  return { fpr, tpr, precision };
}
