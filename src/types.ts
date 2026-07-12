export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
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
  responsibilities: string[];
  architecture: string;
  techStack: string[];
  lessons: string;
  codeSnippet?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  badgeColor: string;
}

export interface Planet {
  id: string;
  name: string;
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

/** Tab identifiers used for main navigation */
export type ActiveTab = "terminal" | "projects" | "skills" | "netsec" | "datascience" | "timeline";

