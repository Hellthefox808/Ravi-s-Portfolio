/** Shared constants and deterministic calculation helpers */

export const OWNER_NAME = "Ravi Ranjan Singh";
export const CONTACT_EMAIL = "raviranjansingh601520@gmail.com";

export const SOCIAL_LINKS = {
  github: "https://github.com/Hellthefox808",
  linkedin: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii",
  email: `mailto:${CONTACT_EMAIL}`,
  avatar: "https://avatars.githubusercontent.com/Hellthefox808",
};

/** AI assistant starter prompts */
export const AI_CHAT_SUGGESTIONS = [
  "Explain ShiVi Offline Disaster Mesh",
  "Review NCC-CMAS Architecture",
  "Summarize Ravi's Background",
  "Review Cisco & AWS Credentials",
  "Explore BioTrack 4D & ML Work",
  "Explain BSNL GPON Apprenticeship",
];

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
