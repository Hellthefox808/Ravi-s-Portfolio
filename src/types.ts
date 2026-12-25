export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  fallback?: boolean;
  error?: boolean;
  retryPrompt?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  architecture: string;
  challenges: string;
  modules: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  status: "active" | "completed";
  responsibilities: string[];
  architecture: string;
  techStack: string[];
  lessons: string;
  codeSnippet?: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  type: "academic" | "research" | "project" | "deployment";
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  badgeColor: string;
  credentialId?: string;
  verificationUrl?: string;
}

export interface Planet {
  id: string;
  name: string;
  domain: "Frontend & Full-Stack" | "AI & Data Science" | "Security & Networking" | "Infrastructure & Cloud";
  level: string;
  color: string;
  glowColor: string;
  size: number;
  orbitRadius: number;
  orbitSpeed: number;
  proficiency: number;
  projects: string[];
  experience: string;
  articles: string[];
  repositories: string[];
  certs: string[];
}

export interface Incident {
  id: string;
  time: string;
  source: string;
  type: string;
  severity: "HIGH" | "MEDIUM" | "LOW";
  status: string;
}

export type ActiveTab =
  | "terminal"
  | "projects"
  | "security"
  | "datascience"
  | "skills"
  | "timeline"
  | "certificates"
  | "contact";
