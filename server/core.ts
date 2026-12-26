import express, { type Request, type Response, type NextFunction } from "express";
import crypto from "crypto";
import dotenv from "dotenv";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

// Load .env outside automated tests so unit tests stay deterministic and offline
if (process.env.NODE_ENV !== "test") {
  dotenv.config();
}

export interface RateLimitEntry {
  count: number;
  resetTime: number;
}

export interface ChatMessageInput {
  role: "user" | "model" | "assistant";
  content: string;
}

export interface ContactValidationResult {
  ok: boolean;
  error?: string;
  honeypot?: boolean;
  data?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

export const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
export const RATE_LIMIT_WINDOW_MS = 60_000;
export const MAX_AI_REQUESTS_PER_WINDOW = 15;
export const MAX_CONTACT_REQUESTS_PER_WINDOW = 5;
export const OWNER_EMAIL = "raviranjansingh601520@gmail.com";

export const ipLimits = new Map<string, RateLimitEntry>();

export function sweepIpLimits(now: number = Date.now()): number {
  let evicted = 0;
  for (const [key, entry] of ipLimits.entries()) {
    if (now > entry.resetTime) {
      ipLimits.delete(key);
      evicted++;
    }
  }
  return evicted;
}

const sweepTimer = setInterval(() => {
  sweepIpLimits();
}, 5 * 60 * 1000);
if (typeof sweepTimer.unref === "function") {
  sweepTimer.unref();
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function getGeminiApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw) return null;
  if (
    raw === "your_gemini_api_key_here" ||
    raw === "PLACEHOLDER_API_KEY_FALLBACK" ||
    raw.toLowerCase().includes("placeholder")
  ) {
    return null;
  }
  return raw;
}

export function isAiConfigured(): boolean {
  return getGeminiApiKey() !== null;
}

export function getContactWebhookUrl(): URL | null {
  const raw = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function isContactConfigured(): boolean {
  return getContactWebhookUrl() !== null;
}

function createAiClient(): GoogleGenAI | null {
  const apiKey = getGeminiApiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "ravios-portfolio",
      },
    },
  });
}

export const SYSTEM_INSTRUCTION = `You are "Ravi AI", the portfolio assistant for Ravi Ranjan Singh's RaviOS engineering portfolio.
Represent Ravi accurately, concisely, and professionally. Do not invent achievements, metrics, certifications, or employers.

PROFILE:
- Name: Ravi Ranjan Singh
- Focus: Software Engineering, Applied AI, Cloud Computing, Networking, and Cybersecurity
- Education: B.Tech CSE (Data Science & Cloud Computing), Sarala Birla University, Ranchi (Aug 2023 - Aug 2027); Higher Secondary (Science), L. A. Garden High School (Apr 2021 - Apr 2023); Secondary School, Army Public School, Ranchi (Apr 2011 - Apr 2021)
- Location: Ranchi, Jharkhand, India
- Contact: raviranjansingh601520@gmail.com | github.com/Hellthefox808 | linkedin.com/in/ravi-ranjan-singh-0808ii

EXPERIENCE (6 verified LinkedIn roles):
1. Under Officer (UO) | Senior Division NCC — 19 Jharkhand Battalion NCC, Sarala Birla University (Aug 2024 - Present, Ranchi): Cadet leadership & mentoring, drill/parade & dignitary escort, 2nd in Battalion shooting & TSC shooting exposure, PRDC/CATC camps, and architect of NCC-CMAS digital cadet management platform.
2. Student Volunteer Lead | Event Operations & Community Administration — Sarala Birla University (Jun 2024 - Present, Ranchi): Administers the 626-member Volunteers, SBU WhatsApp community, event briefings, event-day ops, escalation, and post-event follow-ups.
3. Full Stack AI SaaS Developer Intern — PravRaha (Jun 2026 - Aug 2026, Phoenix, AZ Remote): React.js/ES6+ B2B AI SaaS interfaces, LLM & prompt-engineering automation, CRM/RevOps & AI GTM workflows, REST API sync, Agile PR reviews.
4. Telecommunications Engineering Apprentice (Part-time) — BSNL LTD (May 2026 - Aug 2026, Ranchi): BSNL Fiber Exchange visit, FTTH/GPON (OLT, passive splitters, ONT/ONU), structured cabling, traffic flow tracing, monitoring & fault diagnosis.
5. Data Science Intern — Cognifyz Technologies (Jun 2026 - Jul 2026, Nagpur Remote): Restaurant dataset cleaning, EDA, Folium geospatial lat/lon analysis, feature engineering & encoding in Python, Pandas, NumPy, Matplotlib, Seaborn, Google Colab.
6. Sergeant (SGT) | Junior Division NCC — 3 Jharkhand Battalion NCC, Army Public School (Apr 2018 - Mar 2020, Ranchi): Best Cadet Award (2019), NCC Scholarship (2019, newspaper coverage), TSC & Inter-Group shooting (2nd in Battalion), coordinated ~700 JD cadets & 2 camps.

VOLUNTEERING & HONORS:
- Community Outreach & Volunteer Lead — Swachh Bharat Abhiyan (Oct 2018 - Present)
- Best Cadet Award (Sep 2019) & NCC Scholarship (2019, newspaper recognition)

FLAGSHIP PROJECTS (20 cataloged on GitHub @Hellthefox808):
- ShiVi — Offline-first disaster coordination platform (Dart/Flutter, SQLite/Drift outbox sync, peer mesh).
- NCC-CMAS — Cadet command & attendance platform (React 19, TypeScript, Supabase, Redis, Socket.IO).
- ShiVi AI — Offline-first multilingual MTB-MLE education app for Santhali Ol Chiki, Ho, and Mundari (Kotlin, Jetpack Compose, Room DB, Gemini API).
- BioTrack 4D — Cell migration vector & velocity analysis (React 19, Three.js, Python, OpenCV).
- Real-Time Real Estate Valuation Engine — FRED macroeconomic indicators + LightGBM/XGBoost + Folium geospatial views.
- PravRaha-GTM-SaaS — B2B AI RevOps lead enrichment and CRM automation platform.

VERIFIED CREDENTIALS (9 total):
- AWS: Security, Compliance, and Governance for AI Solutions
- Cisco: Designing Cisco Security Infrastructure (SDSI)
- Cisco CCNA: ENSA, SRWE, ITN
- Python Essentials 1 & 2
- Introduction to Modern AI
- Introduction to Data Science

STYLE:
- Crisp, natural, engineering-focused responses formatted with clean Markdown.
- Answer in English by default; switch naturally to Hinglish/Hindi if the user writes in it.
- Keep responses concise and direct. Never fabricate dates, salaries, or unverified claims.`;

export const SPEC_GENERATION_INSTRUCTION = `You are a senior systems architect drafting a clear, practical technical specification proposal.
Structure your Markdown output with:
1. Executive Summary & Goals
2. User Personas & Core Scenarios
3. Systems Architecture (client, API, storage, caching, observability)
4. Data Schema (tables/collections, keys, indexes)
5. Core Workflow Steps
6. Security, Privacy & Reliability Controls
7. Deployment & Testing Strategy
8. Evaluation Checklist

Keep writing grounded, realistic, and concise. Do not fabricate benchmark numbers or fake credentials.`;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, message: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), timeoutMs);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

export function sanitizeChatHistory(
  history: ChatMessageInput[],
  maxTurns = 20
): Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> {
  const normalized: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
  for (const msg of history) {
    if (!msg || typeof msg.content !== "string") continue;
    const text = msg.content.trim().slice(0, 1200);
    if (!text) continue;
    const role: "user" | "model" = msg.role === "user" ? "user" : "model";
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0]!.text = `${prev.parts[0]!.text}\n${text}`.slice(0, 1800);
    } else {
      normalized.push({ role, parts: [{ text }] });
    }
  }
  // Gemini requires multi-turn history to start with a "user" message
  while (normalized.length > 0 && normalized[0]!.role !== "user") {
    normalized.shift();
  }
  // Also trim trailing unpaired user turn before adding the current user prompt
  while (normalized.length > 0 && normalized[normalized.length - 1]!.role === "user") {
    normalized.pop();
  }
  return normalized.slice(-maxTurns);
}

export function getMockResponse(msg: string): string {
  const query = msg.toLowerCase();

  if (query.includes("shivi") && (/\bai\b/.test(query) || query.includes("multilingual") || query.includes("education") || query.includes("एजुकेशन"))) {
    return [
      "**ShiVi AI** is Ravi's offline-first multilingual education platform (MTB-MLE) designed for Santhali (Ol Chiki), Ho, and Mundari.",
      "",
      "- **Stack:** Kotlin, Jetpack Compose, Android Room DB, Coroutines Flow, Gemini API",
      "- **Focus:** Local lesson pack caching, phoneme-guided practice, and low-connectivity resilience",
      "- **Repository:** https://github.com/Hellthefox808/ShiVi-AI-Offline-First-Multilingual-Education-Platform",
    ].join("\n");
  }
  if (query.includes("shivi") || query.includes("disaster") || query.includes("शिवी") || query.includes("शिवि")) {
    return [
      "**ShiVi** is an offline-first disaster response coordination platform built for intermittent and zero-bandwidth environments.",
      "",
      "- **Architecture:** Local SQLite/Drift outbox queue, idempotent mesh sync, causal safety freeze guard, and supervised triage",
      "- **Stack:** Dart/Flutter, SQLite/Drift, local-first sync, peer mesh patterns, TypeScript",
      "- **Repository:** https://github.com/Hellthefox808/ShiVi",
    ].join("\n");
  }
  if (query.includes("ncc") || query.includes("cmas") || query.includes("command") || query.includes("एनसीसी")) {
    return [
      "Ravi serves as **Under Officer (UO)** in the **19 Jharkhand Battalion NCC** (Aug 2024–Present, Sarala Birla University) and previously served as **Sergeant (SGT)** in Junior Division NCC (3 Jh BN, Best Cadet 2019 & NCC Scholarship).",
      "",
      "- **NCC-CMAS:** Digitizes cadet attendance, parade muster rolls, and platoon records with React 19, TypeScript, Node.js, Express, Supabase, Redis, and Socket.IO",
      "- **Highlights:** 2nd in Battalion shooting, Thal Sainik Camp (TSC) shooting, CATC/Pre-RDC camps, and coordinating ~700 JD cadets during TSC activities",
      "- **Repository:** https://github.com/Hellthefox808/NCC-CRM-V1.0",
    ].join("\n");
  }
  if (query.includes("pravraha") || query.includes("saas") || query.includes("revops") || query.includes("प्रवराहा")) {
    return [
      "At **PravRaha** (Jun–Aug 2026, Phoenix AZ · Remote), Ravi interned as a Full Stack AI SaaS Developer building responsive React.js/ES6+ web interfaces and LLM automation pipelines.",
      "",
      "- **Focus:** B2B CRM workflows, RevOps automation (lead qualification, routing, follow-ups), AI GTM onboarding, and REST API sync",
      "- **Workflow:** Agile sprints, PR code reviews, modular design, and Git/GitHub branching",
      "- **Repository:** https://github.com/Hellthefox808/PravRaha-GTM-SaaS",
    ].join("\n");
  }
  if (query.includes("bsnl") || query.includes("telecom") || query.includes("gpon") || query.includes("ftth") || query.includes("बीएसएनएल")) {
    return [
      "At **BSNL LTD** (May–Aug 2026, Ranchi · Part-time), Ravi gained live telecom infrastructure exposure including a technical visit to a BSNL Fiber Exchange studying FTTH and GPON architectures.",
      "",
      "- Observed OLTs, passive optical splitters, telecom racks, structured cabling, and routing equipment",
      "- Traced end-to-end traffic flow from core routing → OLT → passive ODN → subscriber ONT/ONU alongside monitoring and fault-diagnosis practices",
    ].join("\n");
  }
  if (query.includes("network") || query.includes("cisco") || query.includes("routing") || query.includes("ospf") || query.includes("sdsi") || query.includes("नेटवर्क") || query.includes("सिस्को")) {
    return [
      "Ravi completed Cisco credentials covering **SDSI** (Designing Cisco Security Infrastructure) and the **CCNA** track (**ENSA**, **SRWE**, and **ITN**).",
      "",
      "- Core topics: multi-area OSPF, 802.1Q VLAN segmentation, ACL hardening, stateful firewall inspection, and IPsec VPN design",
      "- Explore the **Credentials** and **Projects** sections to inspect verified Cisco certifications and related repositories.",
    ].join("\n");
  }
  if (query.includes("security") || query.includes("aws") || query.includes("soc") || query.includes("owasp") || query.includes("सुरक्षा")) {
    return [
      "Ravi's security background is backed by **AWS — Security, Compliance, and Governance for AI Solutions** and **Designing Cisco Security Infrastructure (SDSI)**.",
      "",
      "- Practical focus: OWASP Top 10 mitigations, CSP/security headers, rate limiting, least-privilege IAM, and client-side encryption patterns",
      "- Explore the **Credentials** and **Skills** sections for verified security certifications and related project repositories.",
    ].join("\n");
  }
  if (query.includes("data science") || query.includes("machine learning") || query.includes("biotrack") || query.includes("cognifyz") || query.includes("estate") || query.includes("डेटा साइंस") || query.includes("कॉग्निफाइज़")) {
    return [
      "Ravi's Data Science work includes:",
      "",
      "- **Cognifyz Technologies (Jun–Jul 2026, Nagpur Remote):** Restaurant dataset cleaning, EDA, Folium geospatial lat/lon maps, feature engineering & encoding (Python, Pandas, NumPy, Matplotlib, Seaborn, Google Colab)",
      "- **BioTrack 4D:** Cellular migration vector tracking with Python, OpenCV, and Three.js",
      "- **Real Estate Valuation Engine:** FRED macroeconomic indicators combined with LightGBM/XGBoost regression",
    ].join("\n");
  }
  if (query.includes("education") || query.includes("college") || query.includes("school") || query.includes("university") || query.includes("degree") || query.includes("padhai") || query.includes("एजुकेशन") || query.includes("पढ़ाई") || query.includes("कॉलेज") || query.includes("स्कूल") || query.includes("शिक्षा")) {
    return [
      "Ravi's verified academic background:",
      "",
      "- **B.Tech CSE (Data Science & Cloud Computing):** Sarala Birla University, Ranchi *(Aug 2023 – Aug 2027)*",
      "- **Higher Secondary (Science):** L. A. Garden High School *(Apr 2021 – Apr 2023)*",
      "- **Secondary School:** Army Public School, Ranchi *(Apr 2011 – Apr 2021)*",
    ].join("\n");
  }
  if (query.includes("volunteer") || query.includes("swachh") || query.includes("sbu") || query.includes("award") || query.includes("best cadet") || query.includes("honor") || query.includes("scholarship") || query.includes("स्वच्छ भारत") || query.includes("वॉलंटियर") || query.includes("पुरस्कार") || query.includes("बेस्ट कैडेट")) {
    return [
      "Ravi's volunteering, community operations, and honors:",
      "",
      "- **Student Volunteer Lead — SBU *(Jun 2024 – Present)*:** Administers the **Volunteers, SBU** community (**626 members**), event briefings, and event-day operations",
      "- **Swachh Bharat Abhiyan *(Oct 2018 – Present)*:** Community Outreach & Volunteer Lead for cleanliness, sanitation, and Shramdaan drives",
      "- **Honors:** **Best Cadet Award (Sep 2019)**, **NCC Scholarship (2019)** with newspaper coverage, **2nd in Battalion Shooting** & TSC shooting",
    ].join("\n");
  }
  if (query.includes("contact") || query.includes("email") || query.includes("reach") || query.includes("linkedin") || query.includes("sampark") || query.includes("संपर्क") || query.includes("ईमेल") || query.includes("कॉन्टैक्ट") || query.includes("लिंक्डइन")) {
    return [
      "You can reach **Ravi Ranjan Singh** directly:",
      "",
      "- **Email:** `raviranjansingh601520@gmail.com`",
      "- **LinkedIn:** https://www.linkedin.com/in/ravi-ranjan-singh-0808ii",
      "- **GitHub:** https://github.com/Hellthefox808",
      "- Or use the **Contact** form at the bottom of the portfolio (your draft is always preserved if offline).",
    ].join("\n");
  }
  if (query.includes("experience") || query.includes("intern") || query.includes("work") || query.includes("role") || query.includes("summary") || query.includes("resume") || query.includes("background") || query.includes("hire") || query.includes("batao") || query.includes("एक्सपीरियंस") || query.includes("इंटर्नशिप") || query.includes("अनुभव") || query.includes("रिज्यूमे") || query.includes("बताओ")) {
    return [
      "**Ravi Ranjan Singh** — B.Tech CSE (Data Science & Cloud Computing), Sarala Birla University *(Aug 2023 – Aug 2027)*, Ranchi, India.",
      "",
      "- **Internships & Part-Time:** PravRaha (Full Stack AI SaaS Intern, Phoenix AZ Remote), BSNL LTD (Telecom, Ranchi), Cognifyz Technologies (Data Science Intern, Nagpur Remote)",
      "- **Leadership & Service:** NCC Under Officer (19 Jh BN, Aug 2024–Present; NCC-CMAS architect), SBU Student Volunteer Lead (626-member community, Jun 2024–Present), NCC Sergeant JD (Best Cadet 2019 & NCC Scholarship), Swachh Bharat Abhiyan Volunteer Lead",
      "- **Education:** Sarala Birla University (B.Tech CSE) · L. A. Garden High School (Science, 2021–2023) · Army Public School (2011–2021)",
      "- **Credentials:** 9 verified AWS & Cisco credentials",
      "- Use **Resume PDF** in the Experience section or email `raviranjansingh601520@gmail.com`.",
    ].join("\n");
  }
  if (query.includes("project") || query.includes("portfolio") || query.includes("github") || query.includes("प्रोजेक्ट") || query.includes("पोर्टफोलियो")) {
    return [
      "Ravi has **20 cataloged projects** in RaviOS across AI, Full-Stack, Networking, Security, Data Science, and Utilities (`github.com/Hellthefox808`).",
      "",
      "Highlights: **ShiVi**, **NCC-CMAS**, **ShiVi AI**, **BioTrack 4D**, **Real Estate Valuation Engine**, and **PravRaha-GTM-SaaS**.",
      "Visit the **Projects** section to switch between the carousel, grid matrix, and blueprint catalog.",
    ].join("\n");
  }
  return [
    "Running in **offline portfolio mode** (local knowledge base). I can answer questions about **Ravi Ranjan Singh**'s projects (**ShiVi**, **NCC-CMAS**, **ShiVi AI**, **BioTrack 4D**), internships (**PravRaha**, **BSNL**, **Cognifyz**), **Cisco/AWS credentials**, or **resume**.",
    "",
    "Try asking: *\"Summarize Ravi's background\"*, *\"Explain ShiVi\"*, or *\"Review his Cisco credentials\"*.",
  ].join("\n");
}

export function getMockSpec(cleanTitle: string, cleanDifficulty: string, cleanDesc: string): string {
  return `# Technical Specification: ${cleanTitle}

## 1. Executive Summary & Goals
Architecture proposal for **${cleanTitle}** (**${cleanDifficulty}** tier). Focuses on clean module boundaries, explicit error handling, observable telemetry, and maintainable deployment pipelines.

> ${cleanDesc.replace(/\n+/g, " ")}

## 2. User Personas & Core Scenarios
- **End User:** Completes core tasks reliably across desktop, mobile, and degraded network conditions.
- **Operator / Admin:** Audits logs, enforces permissions, and resolves operational anomalies.
- **Developer:** Ships incremental changes behind automated type checks, tests, and CI checks.

## 3. Systems Architecture
\`\`\`text
Client UI (React 19 / TypeScript)
        |  HTTPS (JSON / SSE)
API Gateway (Security Headers, Validation, Rate Limit)
        |
Service Layer (Domain Logic, Retries, Timeouts)
        |
Primary Data Store (PostgreSQL / MongoDB) + Cache (Redis)
\`\`\`

## 4. Data Schema Blueprint
- \`id\`: UUID primary key
- \`owner_id\`: Indexed foreign key / tenant identifier
- \`payload\`: Structured JSONB / typed document fields
- \`status\`: Enumerated state machine column
- \`created_at\` / \`updated_at\`: UTC \`TIMESTAMPTZ\`

## 5. Core Workflow Steps
1. Validate incoming payload against a strict schema before touching domain state.
2. Apply idempotency keys to write operations so retries never duplicate records.
3. Persist state changes transactionally and emit structured audit logs.
4. Return deterministic error codes with actionable recovery guidance on failure.

## 6. Security, Privacy & Reliability Controls
- Strict CSP, \`nosniff\`, \`DENY\` framing, and HTTPS-only transport (HSTS in production).
- Rate limiting with \`Retry-After\` headers on public endpoints.
- Secrets isolated in runtime environment variables; zero hardcoded credentials.
- Graceful degradation with bounded timeouts and AbortController cancellation.

## 7. Deployment & Testing Strategy
- Static analysis (\`tsc --noEmit\`), unit/integration tests, and production bundle checks before deploy.
- Preview deployment verification across 320px, 390px, 768px, and 1440px viewports.
- Retain previous immutable production deployment for instant rollback.

## 8. Evaluation Checklist
- [ ] Core user flows verified end-to-end
- [ ] Input validation and error states tested
- [ ] Responsive and accessible (\`prefers-reduced-motion\`, keyboard navigation)
- [ ] Deployment verified and rollback command documented

---
*Generated by RaviOS offline specification template (live AI key not configured or unreachable).*`;
}

export function validateContactPayload(body: unknown): ContactValidationResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const honeypot = typeof record.website === "string" ? record.website.trim() : "";
  if (honeypot.length > 0) {
    return { ok: false, honeypot: true, error: "Submission rejected." };
  }

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const subject = typeof record.subject === "string" ? record.subject.trim() : "";
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Please enter your name (2–80 characters)." };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email) || email.length > 160) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (subject.length < 3 || subject.length > 120) {
    return { ok: false, error: "Please provide a brief subject (3–120 characters)." };
  }
  if (message.length < 10 || message.length > 2500) {
    return { ok: false, error: "Message must be between 10 and 2,500 characters." };
  }

  return { ok: true, data: { name, email, subject, message } };
}

function getClientIp(req: Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.ip || req.socket.remoteAddress || "unknown";
}

function createRateLimiter(bucket: string, maxRequests: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const key = `${bucket}:${getClientIp(req)}`;
    const now = Date.now();
    const existing = ipLimits.get(key);

    if (!existing || now > existing.resetTime) {
      ipLimits.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetTime - now) / 1000));
      res.setHeader("Retry-After", String(retryAfterSec));
      res.status(429).json({
        error: `Too many requests. Please wait ${retryAfterSec}s before trying again.`,
      });
      return;
    }

    existing.count += 1;
    next();
  };
}

function getChatModels(enableThinking: boolean): string[] {
  const override = process.env.GEMINI_CHAT_MODEL?.trim();
  const base = enableThinking
    ? ["gemini-2.5-pro", "gemini-2.5-flash"]
    : ["gemini-2.5-flash", "gemini-2.5-flash-lite"];
  return override ? [override, ...base.filter((m) => m !== override)] : base;
}

function getSpecModels(): string[] {
  const override = process.env.GEMINI_SPEC_MODEL?.trim();
  const base = ["gemini-2.5-flash", "gemini-2.5-pro"];
  return override ? [override, ...base.filter((m) => m !== override)] : base;
}

function buildSseHeaders(res: Response): void {
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  if (typeof res.flushHeaders === "function") {
    res.flushHeaders();
  }
}

export const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "64kb" }));

// Handle malformed JSON request bodies cleanly
app.use((err: unknown, _req: Request, res: Response, next: NextFunction): void => {
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ error: "Malformed JSON request payload." });
    return;
  }
  next(err);
});

// Security Headers Middleware
app.use((_req: Request, res: Response, next: NextFunction): void => {
  const isProd = process.env.NODE_ENV === "production";
  const connectSrc = isProd
    ? "connect-src 'self';"
    : "connect-src 'self' ws://localhost:* http://localhost:* ws://127.0.0.1:* http://127.0.0.1:*;";
  const scriptSrc = isProd ? "script-src 'self';" : "script-src 'self' 'unsafe-inline';";

  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(self), geolocation=()");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("X-Request-Id", crypto.randomUUID());
  if (isProd) {
    res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
  res.setHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      scriptSrc.slice(0, -1),
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https://images.unsplash.com https://avatars.githubusercontent.com",
      "frame-src 'self' https://maps.google.com https://www.google.com",
      connectSrc.slice(0, -1),
      "media-src 'self' blob: data:",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ].join("; ") + ";"
  );
  next();
});

// Health Check (exempt from rate limiting for uptime probes)
app.get("/api/health", (_req: Request, res: Response): void => {
  const uptimeSeconds = Math.floor(process.uptime());
  const mem = process.memoryUsage();
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: uptimeSeconds,
    uptimeHuman: `${Math.floor(uptimeSeconds / 3600)}h ${Math.floor((uptimeSeconds % 3600) / 60)}m ${uptimeSeconds % 60}s`,
    memory: {
      rssMb: Number((mem.rss / 1024 / 1024).toFixed(2)),
      heapUsedMb: Number((mem.heapUsed / 1024 / 1024).toFixed(2)),
      heapTotalMb: Number((mem.heapTotal / 1024 / 1024).toFixed(2)),
    },
    environment: process.env.NODE_ENV || "development",
    aiConfigured: isAiConfigured(),
    contactConfigured: isContactConfigured(),
    trackedIps: ipLimits.size,
  });
});

const aiRateLimit = createRateLimiter("ai", MAX_AI_REQUESTS_PER_WINDOW);
const contactRateLimit = createRateLimiter("contact", MAX_CONTACT_REQUESTS_PER_WINDOW);

// AI Chat Endpoint (JSON & SSE Streaming)
app.post("/api/chat", aiRateLimit, async (req: Request, res: Response): Promise<void> => {
  let clientDisconnected = false;
  res.on("close", () => {
    if (!res.writableEnded) {
      clientDisconnected = true;
    }
  });

  try {
    const body = req.body as {
      messages?: unknown;
      enableThinking?: unknown;
      stream?: unknown;
    };

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      res.status(400).json({ error: "A non-empty messages array is required." });
      return;
    }
    if (body.messages.length > 50) {
      res.status(400).json({ error: "Chat history limit exceeded (max 50 messages)." });
      return;
    }

    const messages = body.messages as ChatMessageInput[];
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || typeof lastMessage.content !== "string" || !lastMessage.content.trim()) {
      res.status(400).json({ error: "Last message content must be a non-empty string." });
      return;
    }
    const prompt = lastMessage.content.trim();
    if (prompt.length > 1500) {
      res.status(400).json({ error: "Message exceeds maximum length (1,500 characters)." });
      return;
    }

    const enableThinking = Boolean(body.enableThinking);
    const wantsStream = body.stream === true;
    const formattedHistory = sanitizeChatHistory(messages.slice(0, -1));

    const aiClient = createAiClient();

    // Helper to stream text cleanly over SSE
    const streamWords = async (text: string, fallback: boolean): Promise<void> => {
      if (!res.headersSent) buildSseHeaders(res);
      if (fallback) {
        res.write(`data: ${JSON.stringify({ fallback: true })}\n\n`);
      }
      const tokens = text.split(/(\s+)/);
      for (const token of tokens) {
        if (clientDisconnected) break;
        if (token.length === 0) continue;
        res.write(`data: ${JSON.stringify({ text: token })}\n\n`);
        await delay(14);
      }
      if (!clientDisconnected) {
        res.write("data: [DONE]\n\n");
        res.end();
      }
    };

    if (!aiClient) {
      const mockText = getMockResponse(prompt);
      if (wantsStream) {
        await streamWords(mockText, true);
      } else {
        res.json({ content: mockText, fallback: true });
      }
      return;
    }

    const models = getChatModels(enableThinking);

    if (wantsStream) {
      buildSseHeaders(res);
      let streamStarted = false;

      for (const modelName of models) {
        if (clientDisconnected) return;
        try {
          const config: Record<string, unknown> = {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.65,
          };
          if (enableThinking && modelName.includes("pro")) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
          }
          const chat = aiClient.chats.create({
            model: modelName,
            config,
            history: formattedHistory,
          });
          const streamResp = await withTimeout(
            chat.sendMessageStream({ message: prompt }),
            6000,
            `Model ${modelName} timed out`
          );

          await withTimeout(
            (async () => {
              for await (const chunk of streamResp) {
                if (clientDisconnected) break;
                if (chunk.text) {
                  streamStarted = true;
                  res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
                }
              }
            })(),
            12000,
            `Model ${modelName} stream timed out`
          );

          if (!clientDisconnected && streamStarted) {
            res.write("data: [DONE]\n\n");
            res.end();
            return;
          }
        } catch (err) {
          console.warn(`[RaviOS AI] Streaming failed for ${modelName}:`, err instanceof Error ? err.message : String(err));
          if (streamStarted && !clientDisconnected) {
            res.write(`data: ${JSON.stringify({ error: "Stream interrupted. Please try again." })}\n\n`);
            res.end();
            return;
          }
        }
      }

      if (!clientDisconnected) {
        await streamWords(getMockResponse(prompt), true);
      }
      return;
    }

    for (const modelName of models) {
      try {
        const config: Record<string, unknown> = {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.65,
        };
        if (enableThinking && modelName.includes("pro")) {
          config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
        }
        const chat = aiClient.chats.create({
          model: modelName,
          config,
          history: formattedHistory,
        });
        const response = await withTimeout(
          chat.sendMessage({ message: prompt }),
          7000,
          `Model ${modelName} timed out`
        );
        if (response.text) {
          res.json({ content: response.text, fallback: false });
          return;
        }
      } catch (err) {
        console.warn(`[RaviOS AI] Chat failed for ${modelName}:`, err instanceof Error ? err.message : String(err));
      }
    }

    res.json({ content: getMockResponse(prompt), fallback: true });
  } catch (err) {
    console.error("[RaviOS AI] Unhandled /api/chat error:", err instanceof Error ? err.message : String(err));
    if (!res.headersSent) {
      res.status(500).json({ error: "Unable to process chat request right now." });
    }
  } finally {
    if (res.headersSent && !res.writableEnded) {
      res.end();
    }
  }
});

// Technical Specification Compiler Endpoint
app.post("/api/generate-spec", aiRateLimit, async (req: Request, res: Response): Promise<void> => {
  try {
    const body = req.body as { title?: unknown; desc?: unknown; difficulty?: unknown };
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const desc = typeof body?.desc === "string" ? body.desc.trim() : "";
    const rawDifficulty = typeof body?.difficulty === "string" ? body.difficulty : "Intermediate";

    if (title.length < 2 || title.length > 100) {
      res.status(400).json({ error: "Invalid title (must be 2–100 characters)." });
      return;
    }
    if (desc.length < 10 || desc.length > 2000) {
      res.status(400).json({ error: "Invalid description (must be 10–2,000 characters)." });
      return;
    }

    const difficulty = ["Beginner", "Intermediate", "Advanced", "Expert"].includes(rawDifficulty)
      ? rawDifficulty
      : "Intermediate";

    const aiClient = createAiClient();
    if (!aiClient) {
      res.json({ spec: getMockSpec(title, difficulty, desc), fallback: true });
      return;
    }

    for (const modelName of getSpecModels()) {
      try {
        const config: Record<string, unknown> = {
          systemInstruction: SPEC_GENERATION_INSTRUCTION,
          temperature: 0.55,
        };
        if (modelName.includes("pro")) {
          config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
        }
        const response = await withTimeout(
          aiClient.models.generateContent({
            model: modelName,
            contents: `Compile a production-grade systems architecture specification for "${title}" (tier: ${difficulty}).\nProject context: ${desc}`,
            config,
          }),
          8000,
          `Spec model ${modelName} timed out`
        );
        if (response.text) {
          res.json({ spec: response.text, fallback: false });
          return;
        }
      } catch (err) {
        console.warn(`[RaviOS AI] Spec model ${modelName} failed:`, err instanceof Error ? err.message : String(err));
      }
    }

    res.json({ spec: getMockSpec(title, difficulty, desc), fallback: true });
  } catch (err) {
    console.error("[RaviOS AI] Unhandled /api/generate-spec error:", err instanceof Error ? err.message : String(err));
    res.status(500).json({ error: "Unable to compile technical specification right now." });
  }
});

// Contact Form Endpoint (honest webhook delivery or explicit mailto fallback)
app.post("/api/contact", contactRateLimit, async (req: Request, res: Response): Promise<void> => {
  const validation = validateContactPayload(req.body);
  if (!validation.ok) {
    // Return 200 for silent honeypot bots? Better to explicitly reject cleanly in API contract.
    res.status(validation.honeypot ? 422 : 400).json({
      ok: false,
      delivered: false,
      error: validation.error,
    });
    return;
  }

  const webhookUrl = getContactWebhookUrl();
  if (!webhookUrl) {
    res.status(503).json({
      ok: false,
      delivered: false,
      fallback: "mailto",
      recipient: OWNER_EMAIL,
      error: "Direct form delivery is not configured on this deployment. Use the pre-filled email button to send your message directly.",
    });
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...validation.data,
        source: "ravios-portfolio",
        submittedAt: new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    if (!upstream.ok) {
      res.status(502).json({
        ok: false,
        delivered: false,
        fallback: "mailto",
        recipient: OWNER_EMAIL,
        error: "Message relay returned an error. Your draft is preserved—please retry or send via email.",
      });
      return;
    }

    res.status(200).json({
      ok: true,
      delivered: true,
      message: "Message sent successfully. Ravi will respond soon.",
    });
  } catch (err) {
    console.error("[RaviOS Contact] Relay failed:", err instanceof Error ? err.message : String(err));
    res.status(504).json({
      ok: false,
      delivered: false,
      fallback: "mailto",
      recipient: OWNER_EMAIL,
      error: "Network timeout while sending message. Your draft is preserved—please retry or use email.",
    });
  } finally {
    clearTimeout(timeout);
  }
});

// Unknown API route handler
app.all("/api/*", (_req: Request, res: Response): void => {
  res.status(404).json({ error: "API endpoint not found." });
});
