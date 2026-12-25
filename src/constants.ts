/** Shared constants and deterministic calculation helpers */

export const OWNER_NAME = "Ravi Ranjan Singh";
export const CONTACT_EMAIL = "raviranjansingh601520@gmail.com";

export const SOCIAL_LINKS = {
  github: "https://github.com/Hellthefox808",
  linkedin: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii",
  email: `mailto:${CONTACT_EMAIL}`,
  avatar: "https://avatars.githubusercontent.com/Hellthefox808",
};

/** OWASP Top 10 defensive controls reference matrix */
export const OWASP_MATRIX = [
  {
    id: "m1",
    title: "Injection Prevention",
    owasp: "A03:2021 — Injection",
    def: "Parameterized queries, strict input bounds checking, and structured schema validation before data persistence or downstream calls.",
  },
  {
    id: "m2",
    title: "Broken Access Control",
    owasp: "A01:2021 — Access Control",
    def: "Role-based authorization middleware, scoped JWT sessions, and explicit route-level permission guards.",
  },
  {
    id: "m3",
    title: "Integrity & Input Validation",
    owasp: "A08:2021 — Data Integrity",
    def: "Strict payload size caps (64KB JSON limit), typed schema validation, and explicit content-type checks on API routes.",
  },
  {
    id: "m4",
    title: "Security Hardening & Headers",
    owasp: "A05:2021 — Misconfiguration",
    def: "Content Security Policy, HSTS in production, DENY framing, nosniff, Referrer-Policy, COOP, and per-IP API rate limiting.",
  },
];

/** Synthetic XGBoost-style feature weights used in the Data Science simulator */
export const FEATURE_WEIGHTS = [
  { feat: "IP_Subnet_Risk_Factor", val: 82, color: "bg-sky-300" },
  { feat: "TLS_Handshake_Timestamp", val: 68, color: "bg-blue-400" },
  { feat: "VLAN_Hops_Quantity", val: 54, color: "bg-slate-300" },
  { feat: "Payload_Entropy_Measure", val: 38, color: "bg-slate-500" },
];

/** AI assistant starter prompts */
export const AI_CHAT_SUGGESTIONS = [
  "Explain ShiVi Offline Disaster Mesh",
  "Review NCC-CMAS Architecture",
  "Summarize Ravi's Background",
  "Review Cisco & AWS Credentials",
  "Explore BioTrack 4D & ML Work",
  "Explain BSNL GPON Apprenticeship",
];

/** Synthetic SOC feed pools (explicitly labeled simulation in UI) */
export const SOC_IP_POOL = ["198.51.100.12", "192.0.2.44", "203.0.113.82", "198.51.100.77"];
export const SOC_ATTACK_POOL = [
  "Anomalous Port Scan",
  "Suspicious API Bearer Probe",
  "OWASP LFI Pattern Probe",
  "Repeated Auth Failure",
];
export const SOC_SEVERITY_POOL: Array<"HIGH" | "MEDIUM" | "LOW"> = ["MEDIUM", "HIGH", "LOW"];
export const SOC_STATUS_POOL = ["MITIGATED", "MONITORED", "FIREWALL_BLOCKED", "RATE_LIMITED"];

/** Restrained navy / slate / ice-white category styles */
export function getCategoryColors(category: string) {
  const normCat = category.toLowerCase();
  if (normCat.includes("ai") || normCat.includes("intelligence") || normCat.includes("nlp") || normCat.includes("ml")) {
    return {
      border: "border-sky-300/20 hover:border-sky-200/45",
      badge: "bg-sky-950/60 text-sky-200 border border-sky-300/20",
      iconColor: "group-hover:text-sky-200",
      exploreColor: "text-sky-200 group-hover:text-white",
    };
  }
  if (normCat.includes("cyber") || normCat.includes("security") || normCat.includes("network")) {
    return {
      border: "border-blue-300/20 hover:border-blue-200/45",
      badge: "bg-[#0c1a33] text-blue-200 border border-blue-300/25",
      iconColor: "group-hover:text-blue-200",
      exploreColor: "text-blue-200 group-hover:text-white",
    };
  }
  if (normCat.includes("data") || normCat.includes("analytics") || normCat.includes("research")) {
    return {
      border: "border-indigo-200/20 hover:border-indigo-200/45",
      badge: "bg-[#111936] text-indigo-200 border border-indigo-200/25",
      iconColor: "group-hover:text-indigo-200",
      exploreColor: "text-indigo-200 group-hover:text-white",
    };
  }
  return {
    border: "border-white/10 hover:border-white/30",
    badge: "bg-white/5 text-slate-200 border border-white/15",
    iconColor: "group-hover:text-white",
    exploreColor: "text-slate-200 group-hover:text-white",
  };
}

/**
 * Analytic synthetic ROC curve:
 *   FPR(t) = (1 - t)^2
 *   TPR(t) = 1 - t^2
 * Exact integral AUC = 5/6 ≈ 0.833; optimal Youden's J(t) = TPR - FPR = 2t(1-t) peaks at t = 0.50 (J = 0.500).
 */
export function getRocPoint(threshold: number) {
  const t = Math.max(0, Math.min(1, threshold));
  const fpr = Number(Math.pow(1 - t, 2).toFixed(3));
  const tpr = Number((1 - Math.pow(t, 2)).toFixed(3));
  const precision = Number((tpr / (tpr + fpr + 0.05)).toFixed(3));
  return { fpr, tpr, precision };
}

export function computeRocMetrics(threshold: number, positives = 200, negatives = 800) {
  const { fpr, tpr, precision } = getRocPoint(threshold);
  const recall = tpr;
  const specificity = Number((1 - fpr).toFixed(3));
  const f1Score =
    precision + recall > 0 ? Number(((2 * precision * recall) / (precision + recall)).toFixed(3)) : 0;
  const truePositives = Math.round(tpr * positives);
  const falseNegatives = positives - truePositives;
  const falsePositives = Math.round(fpr * negatives);
  const trueNegatives = negatives - falsePositives;
  const accuracy = Number(((truePositives + trueNegatives) / (positives + negatives)).toFixed(3));
  const youdenIndex = Number((tpr - fpr).toFixed(3));

  return {
    threshold,
    fpr,
    tpr,
    precision,
    recall,
    specificity,
    f1Score,
    accuracy,
    youdenIndex,
    truePositives,
    falseNegatives,
    falsePositives,
    trueNegatives,
  };
}

export function computeTrapezoidalAuc(steps = 100): number {
  const pts: Array<{ fpr: number; tpr: number }> = [];
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    pts.push(getRocPoint(t));
  }
  let area = 0;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]!;
    const curr = pts[i]!;
    area += (curr.fpr - prev.fpr) * ((curr.tpr + prev.tpr) / 2);
  }
  return Number(area.toFixed(3));
}
