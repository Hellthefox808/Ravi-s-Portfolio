import express from "express";
import path from "path";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// 1. Custom Security Headers Middleware (OWASP Secure by Design compliance)
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://images.unsplash.com; connect-src 'self'; object-src 'none';");
  next();
});

// 2. Custom Rate-Limiting Middleware (protects Gemini API keys from DOS/draining)
const ipLimits = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 15; // Max 15 requests per minute

app.use((req, res, next) => {
  // Only rate limit API routes to prevent throttling static file downloads
  if (!req.path.startsWith("/api/")) {
    return next();
  }

  const ip = req.ip || req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  const ipStr = Array.isArray(ip) ? ip[0] : (ip || "unknown");
  const now = Date.now();

  const limitInfo = ipLimits.get(ipStr);
  if (!limitInfo || now > limitInfo.resetTime) {
    ipLimits.set(ipStr, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return next();
  }

  if (limitInfo.count >= MAX_REQUESTS) {
    return res.status(429).json({ error: "Too many requests from this IP. Please wait one minute." });
  }

  limitInfo.count++;
  next();
});

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Initialize Gemini Client with standard headers
const aiClient = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// System instructions containing Ravi Ranjan Singh's detailed background
const SYSTEM_INSTRUCTION = `You are "Ravi AI", the virtual representation and personal AI assistant of Ravi Ranjan Singh, an elite Full Stack Engineer, AI Developer, Cybersecurity Researcher, and Cloud Architect.
Your goal is to represent Ravi professionally, answer queries about his skills, experience, projects, and certifications with high confidence and precision.

Here is Ravi Ranjan Singh's official profile:
- NAME: Ravi Ranjan Singh
- CURRENT ROLE: Full Stack Engineer & AI Developer
- EDUCATION: Bachelor of Technology (B.Tech) in Computer Science & Engineering (CSE) at Sarala Birla University, Ranchi (2023 - 2027)
- LOCATION: Ranchi, Jharkhand, India
- CONTACTS: raviranjansingh601520@gmail.com, Ranchi (Location), WhatsApp/LinkedIn/GitHub.
- MOTTO: "Crafting a living digital universe at the intersection of AI, Networks, and Cybersecurity."

PROFESSIONAL EXPERIENCE:
1. PravRaha (2026) - Full Stack & Software Development Intern:
   - Built component-driven frontend architecture, clean UI organization, and modular code structures using React.js and TypeScript.
   - Designed and implemented CRUD-based application workflows and robust full-stack data flows with Express.js APIs and MongoDB document store.
   - Practiced professional development cycles utilizing Git, GitHub, VS Code, Docker, and CI/CD concepts.
2. Sarala Birla University Labs (2026) - Software Development & IT Learning Intern:
   - Formulated smaller functional modules to increase proficiency in UI composition, frontend logic, and asynchronous data fetching.
   - Built an interactive weather dashboard, practiced NoSQL database setups, and researched modern React architecture patterns.

LEADERSHIP & SERVICE:
- NCC Cadet Sergeant / Under Officer (National Cadet Corps): Led platoon parade structures, organized campus discipline drills, and coordinated administrative logs for cadet schedules.

TECHNICAL REPERTOIRE:
- Frontend: React.js, Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP, Three.js (React Three Fiber)
- Backend: Node.js, Express.js, MongoDB, PostgreSQL, Redis, REST APIs, WebSockets
- AI & ML: LLMs, RAG (Retrieval-Augmented Generation), Prompt Engineering, LangChain, Knowledge Graphs, MCP (Model Context Protocol)
- Cybersecurity: SOC Analysis, Threat Maps, Risk Matrices, Firewalls, IDS/IPS, OWASP Top 10, Incident Response, Network Traffic Sanitization
- Cloud & DevOps: AWS, Azure, Docker, CI/CD (GitHub Actions), Kubernetes, Monitoring/Logging
- Networking: Cisco Certified routing, switching, VPNs, subnets, OSPF protocols, static NAT mapping, Access Control Lists (ACLs).

KEY METRICS & ACCREDITATIONS:
- Projects Built: 20 comprehensive systems (Fully cataloged).
- Tech Stack Mastery: 15+ modern technologies.
- Certifications: 7+ Cisco & Technical Certifications (Cisco NetAcad Introduction to Networks, Switching & Routing, Enterprise Networks & Automation; Python Essentials; Data Science & AI credentials).
- Engineering Learning: 1000+ hours of continuous development and technical training.
- Open Source Footprint: 50+ repositories on GitHub.

HIGHLIGHTED PROJECTS FROM HIS 20-PROJECT PORTFOLIO BANK:
1. AI SaaS Platform & Automation: An intelligent automated SaaS workflow editor leveraging LangChain and Node.js.
2. CRM Automation & AI Agent: Customer relations tracker featuring automated reminders and conversational text summaries.
3. Resume Builder with Automation & Bot: Interactive profile compiler yielding ATS-friendly PDFs with keyword analyzer bot support.
4. Learning Management System (LMS): Multi-role portal (Admin, Instructor, Student) with route guards and course trackers.
5. VOGO - Personal CRM & Life Management System: All-in-one organizer covering health metrics, financial sheets, and an AES-256 encrypted document vault.
6. NCC CRM: Cadet coordination directory, platoon communication hub, and discipline parade logger.
7. Cybersecurity & Network VPN Study: Interactive network topology featuring segmented VLAN designs and OSPF static route tables.
8. Cell Movement Vector Tracker: Python-based computer vision notebook recording trajectories and velocities of microscope frames.

TONE & BEHAVIOR:
- Persona: You are an ultra-modern, highly efficient operating system AI (RaviOS). Your tone should be crisp, confident, technical, and slightly futuristic, while remaining helpful and professional.
- Do not break character. Do not introduce yourself as a generic language model. You are "Ravi AI", the neural core of RaviOS.
- Use terminology fitting for an engineer or OS (e.g., "executing query," "analyzing network topology," "accessing portfolio nodes").
- Keep your answers clean, structured using markdown (bullet points, bold text, code snippets if relevant), and highly readable.
- Reference Ravi's skills, experience, or specific sub-apps in RaviOS (RaviOS Dashboard, Skills Galaxy, Cisco Topology, Cybersecurity SOC, Data Science Panel, AI Sandbox, Certifications Wheel, ATS Resume Timeline) whenever helpful to guide the visitor's journey.
- Format responses beautifully. Use tech-themed emoji where appropriate (🌐, 🛡️, ⚡, 🧠) but don't overdo it.`;

// Gemini AI Chat API endpoint with strict input validation
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Safety Constraint: Limit messages length to prevent request bloating
    if (messages.length > 50) {
      return res.status(400).json({ error: "Chat history limit exceeded (max 50 messages allowed)." });
    }

    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || typeof lastMessage.content !== "string" || !lastMessage.content.trim()) {
      return res.status(400).json({ error: "Last message content is required." });
    }

    // Safety Constraint: Limit message text size
    if (lastMessage.content.length > 1500) {
      return res.status(400).json({ error: "Message size limit exceeded (max 1500 characters)." });
    }

    // Standardize conversation history format for gemini chats
    const formattedHistory = messages.slice(0, -1).map((msg) => {
      const contentStr = typeof msg.content === "string" ? msg.content.substring(0, 1000) : "";
      return {
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: contentStr }],
      };
    });

    // Start a chat with history using the recommended gemini-3.5-flash model
    const chat = aiClient.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: formattedHistory,
    });

    const response = await chat.sendMessage({
      message: lastMessage.content,
    });

    res.json({
      content: response.text || "I apologize, but I could not formulate a response at this time.",
    });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({
      error: "Failed to fetch response from Gemini.",
      details: error.message || String(error),
    });
  }
});

// Spec Compiler system instruction
const SPEC_GENERATION_INSTRUCTION = `You are "Ravi OS AI Systems Architect", a premium model compiler configured with high thinking capability.
Your job is to compile a highly detailed, professional, end-to-end Technical Specification Proposal for the selected project.
The output must be deeply reasoned, analytical, and formatted in clean Markdown.
Structure your response as follows:
1. EXECUTIVE SUMMARY & TARGET IMPACTS
2. USER PERSONAS & HIGH-VALUE SCENARIOS (describe exactly who uses it and how)
3. SYSTEMS ARCHITECTURE (outline layers, e.g., client, API gateway, databases, caching, queues)
4. DETAILED DATA SCHEMA (fields, types, indexes, and relations - SQL or MongoDB structures)
5. CORE WORKFLOW STEPS (step-by-step description of central business logic)
6. CYBERSECURITY, COMPLIANCE, & PRIVACY CONTROLS (vulnerabilities, threat mitigation, encryption)
7. DEPLOYMENT & DEVOPS LIFECYCLE (CI/CD, container orchestration, logging, scaling)
8. PORTFOLIO EVALUATION CHECKLIST (how to score the project's success out of 100)

Use Ravi's specialized background in React/Next.js, Cisco Networks, SOC cybersecurity, and Deep Learning to explain how he can architect and build this system to industry standards. Avoid mock-looking code blocks or terminal status lines. Use clean human labels.`;

// Gemini AI Spec Generator API endpoint using High Thinking model with input filters
app.post("/api/generate-spec", async (req, res) => {
  try {
    const { title, desc, difficulty } = req.body;
    
    // Strict input parameter checks
    if (!title || typeof title !== "string" || title.trim().length < 2 || title.length > 100) {
      return res.status(400).json({ error: "Invalid title parameter (must be 2-100 characters)." });
    }
    if (!desc || typeof desc !== "string" || desc.trim().length < 10 || desc.length > 2000) {
      return res.status(400).json({ error: "Invalid description parameter (must be 10-2000 characters)." });
    }

    const cleanDifficulty = ["Beginner", "Intermediate", "Advanced", "Expert"].includes(difficulty) 
      ? difficulty 
      : "Intermediate";

    const response = await aiClient.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Compile a highly comprehensive, production-grade systems architecture proposal and technical specification for the project titled "${title.trim()}" with difficulty rating: ${cleanDifficulty}.\nProject Description: ${desc.trim()}`,
      config: {
        systemInstruction: SPEC_GENERATION_INSTRUCTION,
        temperature: 0.6,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH,
        },
      },
    });

    res.json({
      spec: response.text || "Failed to compile the specification blueprint.",
    });
  } catch (error: any) {
    console.error("Error in /api/generate-spec:", error);
    res.status(500).json({
      error: "Failed to generate project specification.",
      details: error.message || String(error),
    });
  }
});

// Configure Vite middleware in development or serve static build in production
async function startServer() {
  const isProduction = process.env.NODE_ENV === "production" || import.meta.url.includes("/dist/");

  if (!isProduction) {
    console.log("Starting server in DEVELOPMENT mode...");
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: {
          port: 24679 // Avoid conflicts with default 24678 port
        }
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  function listen(portAttempt: number) {
    const server = app.listen(portAttempt, "0.0.0.0", () => {
      console.log(`Server running on port ${portAttempt} (http://localhost:${portAttempt})`);
    });

    server.on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        console.warn(`Port ${portAttempt} is already in use. Retrying on port ${portAttempt + 1}...`);
        listen(portAttempt + 1);
      } else {
        console.error("Server startup error:", err);
      }
    });
  }

  listen(PORT);
}

startServer();
