import type { Project, Experience, Certification, Planet, TimelineMilestone } from "./types";

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    title: "ShiVi — Offline Disaster Coordination Platform",
    category: "AI",
    description:
      "An offline-first, safety-critical disaster response coordination platform built for zero-bandwidth emergency continuity. Features an 8-phase operational lifecycle, SQLite/Drift offline outbox sync, causal safety freeze, supervised triage AI, and peer mesh propagation.",
    techStack: ["Dart/Flutter", "SQLite/Drift", "Local-First Sync", "Gemini API", "Mesh P2P", "TypeScript"],
    architecture:
      "Field Client -> SQLite Local Outbox -> Causal Safety Freeze Guard -> P2P Mesh Sync -> Supervisor Triage Queue -> Audit Trail",
    challenges:
      "Ensuring idempotent message deduplication and preventing data corruption during intermittent packet drops, network partitions, and asynchronous node reconvergence.",
    modules: [
      "Field Incident Capture Engine",
      "SQLite Drift Outbox Store",
      "Idempotent Mesh Synchronizer",
      "Causal Safety Freeze Controller",
      "Supervisor Triage Portal",
    ],
    githubUrl: "https://github.com/Hellthefox808/ShiVi",
  },
  {
    id: "proj-2",
    title: "NCC-CMAS — Digital Command Platform (19 Jh BN)",
    category: "CRM",
    description:
      "A cadet administration, attendance, and lifecycle management platform built for the 19 Jharkhand Battalion NCC at Sarala Birla University. Digitizes parade muster rolls, platoon reconciliation, and promotion tracking.",
    techStack: ["React 19", "TypeScript", "Node.js", "Express", "Supabase", "Redis", "Socket.IO", "Tailwind CSS"],
    architecture:
      "React 19 Command SPA -> Express REST Gateway -> Supabase PostgreSQL -> Redis Cache -> Socket.IO Parade Stream",
    challenges:
      "Enforcing hierarchical platoon permissions accurately and handling concurrent morning muster roll updates without race conditions.",
    modules: [
      "Parade Muster Attendance Roll",
      "Platoon Command Dashboard",
      "Rank & Promotion Pipeline",
      "Real-Time Dispatch Hub",
      "Cadet Service Records",
    ],
    githubUrl: "https://github.com/Hellthefox808/NCC-CRM-V1.0",
  },
  {
    id: "proj-3",
    title: "ShiVi AI — Multilingual Education Platform (MTB-MLE)",
    category: "AI",
    description:
      "An offline-first Mother Tongue-Based Multilingual Education (MTB-MLE) app supporting Santhali (Ol Chiki), Ho, and Mundari. Combines local lesson packs, phoneme practice, and contextualized translation.",
    techStack: ["Kotlin", "Jetpack Compose", "Gemini API", "Room DB", "Coroutines Flow", "TTS Engine"],
    architecture:
      "Jetpack Compose UI -> Room Offline Cache -> Phoneme Synthesizer -> Multimodal Translation -> Background Sync",
    challenges:
      "Supporting low-resource indigenous scripts and fast offline audio feedback on entry-level Android devices.",
    modules: [
      "Ol Chiki & Tribal Script Engine",
      "Interactive Phoneme Validator",
      "Offline Lesson Pack Storage",
      "Multilingual Speech Output",
      "Learning Progress Log",
    ],
    githubUrl: "https://github.com/Hellthefox808/ShiVi-AI-Offline-First-Multilingual-Education-Platform",
  },
  {
    id: "proj-4",
    title: "BioTrack 4D — Cell Kinematics & Trajectory Explorer",
    category: "Research",
    description:
      "A quantitative biology tool for tracking cellular migration vectors, computing velocity fields, and visualizing chemotactic drift in live-cell microscopy sequences.",
    techStack: ["React 19", "Three.js", "Deck.gl", "Cytoscape.js", "Python", "OpenCV", "NumPy"],
    architecture:
      "Microscopy Ingestion -> OpenCV Centroid Filter -> Python Kinematics Engine -> Three.js 4D Trajectory Canvas -> Graph Analytics",
    challenges:
      "Preserving centroid tracking continuity through cell division, membrane overlap, and noisy low-contrast microscopy frames.",
    modules: [
      "Cell Centroid Extraction",
      "4D Spatio-Temporal Canvas",
      "Velocity Vector Graphing",
      "Chemotaxis Drift Analyzer",
      "Trajectory Export Utility",
    ],
    githubUrl: "https://github.com/Hellthefox808/Cell-Movement-Reading",
  },
  {
    id: "proj-5",
    title: "Real-Time Real Estate Valuation Engine",
    category: "Data Science",
    description:
      "A property valuation and forecasting pipeline combining Federal Reserve Economic Data (FRED) macroeconomic series with gradient boosted regressors (LightGBM/XGBoost) and geospatial clustering.",
    techStack: ["Python", "Pandas", "Scikit-Learn", "LightGBM", "FRED API", "FastAPI", "React", "Folium"],
    architecture:
      "FRED & MLS Ingestion -> Time-Series Preprocessing -> LightGBM Regressor -> FastAPI Service -> Geospatial Heatmap",
    challenges:
      "Aligning macro-frequency indicators (inflation, mortgage rates) with localized neighborhood property listings.",
    modules: [
      "FRED Data Harvester",
      "Geospatial Amenity Scoring",
      "Gradient Boosted Regressor",
      "Optuna Hyperparameter Tuning",
      "Interactive Map Portal",
    ],
    githubUrl: "https://github.com/Hellthefox808/Real-estate-price-prediction",
  },
  {
    id: "proj-6",
    title: "PravRaha-GTM-SaaS — AI RevOps Platform",
    category: "AI",
    description:
      "A B2B Revenue Operations and Go-To-Market automation platform developed during internship work at PravRaha. Orchestrates lead enrichment, schema-validated LLM steps, and CRM stage transitions.",
    techStack: ["React", "TypeScript", "Node.js", "Express", "LangChain", "Gemini API", "MongoDB", "Tailwind CSS"],
    architecture:
      "RevOps Dashboard -> LangChain Orchestrator -> Schema Validation Guardrails -> CRM Stage Engine -> MongoDB",
    challenges:
      "Designing deterministic multi-step workflows with strict JSON schema validation to prevent malformed automated CRM updates.",
    modules: [
      "Lead Scoring Pipeline",
      "Dynamic Pipeline Board",
      "Multi-Step Routing Engine",
      "Outreach Draft Helper",
      "Telemetry Dashboard",
    ],
    githubUrl: "https://github.com/Hellthefox808/PravRaha-GTM-SaaS",
  },
  {
    id: "proj-7",
    title: "VOGO — Personal CRM & Encrypted Vault",
    category: "CRM",
    description:
      "An all-in-one personal operations platform bringing together health logs, financial records, insurance notes, and reminders with client-side AES-256 encryption.",
    techStack: ["React", "Node.js", "MongoDB", "Express", "Web Crypto API", "Tailwind CSS"],
    architecture:
      "React Client -> Client-Side AES-256 GCM -> Express REST API -> MongoDB Document Store",
    challenges:
      "Keeping sensitive vault records encrypted on the client before transmission so stored payloads remain opaque to the backend.",
    modules: [
      "Encrypted Document Vault",
      "Health & Metrics Ledger",
      "Multi-Account Finance Tracker",
      "Task Reminder Queue",
    ],
    githubUrl: "https://github.com/Hellthefox808/vogo-personal-crm",
  },
  {
    id: "proj-8",
    title: "Enterprise Network Topology & OSPF Lab",
    category: "Networking",
    description:
      "A hierarchical Core-Distribution-Access network lab covering multi-area OSPFv2 routing, 802.1Q VLAN trunking, ACL hardening, and Cisco ASA stateful inspection.",
    techStack: ["Cisco IOS", "Packet Tracer", "OSPFv2/v3", "Wireshark", "Bash", "Python"],
    architecture:
      "Core Router -> Multi-Area OSPF Distribution -> 802.1Q VLAN Access Switches -> ASA Firewall -> WAN Edge",
    challenges:
      "Balancing route summarization, ACL order, and convergence timers while keeping failover paths predictable.",
    modules: [
      "Multi-Area OSPF Topology",
      "VLAN Segmentation Matrix",
      "ASA Stateful Rules",
      "IPsec Site-to-Site VPN Lab",
    ],
    githubUrl: "https://github.com/Hellthefox808/network-cyber-study",
  },
  {
    id: "proj-9",
    title: "Multi-Currency Financial Ledger",
    category: "Utilities",
    description:
      "A personal finance tracker recording income, categorized spending, currency conversion, and budget threshold alerts with clean visual charts.",
    techStack: ["React.js", "TypeScript", "Node.js", "MongoDB", "Express", "Chart.js"],
    architecture:
      "Transaction Form -> Currency Normalizer -> Express Ledger API -> MongoDB -> Chart.js Views",
    challenges:
      "Handling continuous ledger entries without floating-point rounding drift across fractional amounts.",
    modules: [
      "Transaction Ledger Engine",
      "Budget Threshold Monitor",
      "Spending Breakdown Charts",
      "Currency Converter",
    ],
    githubUrl: "https://github.com/Hellthefox808/Expense-tracker",
  },
  {
    id: "proj-10",
    title: "Real-Time Chat & Event Dispatcher",
    category: "Utilities",
    description:
      "An event-driven messaging app using bidirectional WebSockets for presence status, persistent chat history, and webhook-triggered bot actions.",
    techStack: ["React.js", "Node.js", "Socket.io", "Express", "Tailwind CSS"],
    architecture:
      "Socket Client -> WebSocket Event Broker -> Dispatcher Bus -> Message Archive DB",
    challenges:
      "Keeping message ordering and reconnection state consistent across transient socket drops.",
    modules: [
      "Bidirectional WebSocket Pipe",
      "Channel Presence Engine",
      "Bot Command Dispatcher",
      "Message Archive Store",
    ],
    githubUrl: "https://github.com/Hellthefox808/chat-application-automation",
  },
  {
    id: "proj-11",
    title: "AI Notes & Semantic Knowledge Graph",
    category: "AI",
    description:
      "A markdown note-taking tool that uses embeddings and LLM summarization to tag notes automatically, surface related ideas, and speed up retrieval.",
    techStack: ["React.js", "Node.js", "MongoDB", "Gemini API", "Express"],
    architecture:
      "Markdown Editor -> Tagging & Embedding Layer -> Summarization Service -> MongoDB Knowledge Store",
    challenges:
      "Keeping auto-generated tag clusters consistent without exceeding context limits on long notes.",
    modules: [
      "Markdown Editor Canvas",
      "Summarization Pipeline",
      "Semantic Tag Clustering",
      "Full-Text Search Portal",
    ],
    githubUrl: "https://github.com/Hellthefox808/ai-notes-app-automation",
  },
  {
    id: "proj-12",
    title: "Link Archiver & Metadata Scraper",
    category: "Utilities",
    description:
      "A bookmarking utility that parses OpenGraph titles, descriptions, and tags to organize engineering references into searchable trees.",
    techStack: ["React.js", "Node.js", "MongoDB", "Cheerio", "Express"],
    architecture:
      "URL Input -> Metadata Scraper -> OpenGraph Parser -> Tag Classifier -> MongoDB",
    challenges:
      "Handling inconsistent metadata tags and timeouts safely when fetching external pages.",
    modules: [
      "URL Queue Processor",
      "OpenGraph Extractor",
      "Taxonomy Tag Classifier",
      "Archived Link Search",
    ],
    githubUrl: "https://github.com/Hellthefox808/bookmark-manager-automation",
  },
  {
    id: "proj-13",
    title: "Blogger Platform with Draft Sync",
    category: "Utilities",
    description:
      "A modular publishing workflow with block editing, debounced draft autosave, markdown rendering, and JWT-protected author roles.",
    techStack: ["React.js", "Node.js", "MongoDB", "Express", "JWT Auth"],
    architecture:
      "Block Editor -> Debounced Auto-Save API -> Publication Pipeline -> Article Feed",
    challenges:
      "Saving frequent draft edits without overwhelming database connections or clobbering newer edits.",
    modules: [
      "Block-Based Editor",
      "Debounced Draft Sync",
      "Draft/Publish State Flow",
      "Public Reader Feed",
    ],
    githubUrl: "https://github.com/Hellthefox808/blogger-platform",
  },
  {
    id: "proj-14",
    title: "Base62 URL Shortener Service",
    category: "Utilities",
    description:
      "A backend link-shortening service pairing deterministic Base62 encoding with fast redirect handlers and click count tracking.",
    techStack: ["Node.js", "Express", "MongoDB", "Base62", "Redis"],
    architecture:
      "Client Form -> Base62 Encoder -> Express Redirect Router -> Redis Cache -> Hit Logger",
    challenges:
      "Avoiding identifier collisions during concurrent link creation while keeping redirect lookups lightweight.",
    modules: [
      "Bijective Base62 Encoder",
      "Redirect Router",
      "Atomic Sequence Counter",
      "Click Telemetry Tracker",
    ],
    githubUrl: "https://github.com/Hellthefox808/url-shortener",
  },
  {
    id: "proj-15",
    title: "Movie Discovery & Recommendation App",
    category: "Data Science",
    description:
      "A title discovery app combining TMDB REST search with local genre weighting and metadata intersection filters.",
    techStack: ["React.js", "TMDB API", "Tailwind CSS", "JavaScript"],
    architecture:
      "Search UI -> TMDB Proxy -> Genre Weight Filter -> Detail Modal",
    challenges:
      "Caching repeat queries cleanly while keeping recommendation filtering responsive on the client.",
    modules: [
      "Title Search Bar",
      "Genre Intersection Filter",
      "Detail Modal View",
      "Trending Carousel",
    ],
    githubUrl: "https://github.com/Hellthefox808/movie-finder-recommendation",
  },
  {
    id: "proj-16",
    title: "Cognifyz Geospatial EDA & Restaurant Analytics",
    category: "Data Science",
    description:
      "Exploratory data analysis and geospatial visualization work completed during the Cognifyz Technologies Data Science internship, using Folium choropleths and Scikit-Learn regression.",
    techStack: ["Python", "Pandas", "NumPy", "Folium", "Scikit-Learn", "Matplotlib", "Seaborn"],
    architecture:
      "CSV Ingestion -> Cleaning & Imputation -> Folium Geospatial Maps -> Feature Analysis -> Regression Model",
    challenges:
      "Handling skewed price ranges and missing coordinates without biasing rating correlations.",
    modules: [
      "Data Cleaning Pipeline",
      "Folium Geospatial Maps",
      "Correlation Heatmaps",
      "Rating Regression Model",
    ],
    githubUrl: "https://github.com/Hellthefox808/data-science-ml-practice",
  },
  {
    id: "proj-17",
    title: "Cisco SDSI & CCNA Security Architecture",
    category: "Cybersecurity",
    description:
      "A security architecture study featuring dual-homed edge firewalls, AAA authentication via RADIUS/TACACS+, ACL filtering, and IPsec VPN tunnels.",
    techStack: ["Cisco SDSI", "CCNA ENSA", "Packet Tracer", "AAA/RADIUS", "IPsec"],
    architecture:
      "Edge Router -> Cisco ASA Firewall -> Core/Distribution Switches -> AAA Server -> Access VLANs",
    challenges:
      "Designing layered ACLs and stateful inspection policies that block unauthorized scans without breaking legitimate traffic.",
    modules: [
      "Security Zone Map",
      "AAA Authentication Flow",
      "Stateful Inspection Rules",
      "IPsec Tunnel Configs",
    ],
    githubUrl: "https://github.com/Hellthefox808/network-cyber-study",
  },
  {
    id: "proj-18",
    title: "BSNL FTTH & GPON Telecom Network Model",
    category: "Networking",
    description:
      "An optical telecom infrastructure reference derived from apprenticeship work at BSNL LTD. Maps OLT chassis racks, ODF patch panels, passive splitters, attenuation budgets, and ONT endpoints.",
    techStack: ["GPON", "FTTH", "OLT/ODF/ODN", "Fiber Optics", "IP/MPLS"],
    architecture:
      "Core IP/MPLS -> OLT Chassis -> ODF Patch Frame -> 1:32 / 1:64 ODN Splitters -> Customer ONT",
    challenges:
      "Computing optical power loss budgets across passive splitters to stay safely within the -8 dBm to -28 dBm receiver window.",
    modules: [
      "OLT Port Mapping",
      "ODF Patch Matrix",
      "Optical Power Budget Model",
      "ONT Troubleshooting Flow",
    ],
    githubUrl: "https://github.com/Hellthefox808/network-cyber-study",
  },
  {
    id: "proj-19",
    title: "AWS AI Security & Governance Study",
    category: "Cybersecurity",
    description:
      "Reference architecture aligned with AWS AI governance guidelines: least-privilege IAM boundaries, audit logging, data boundary rules, and structured prompt validation.",
    techStack: ["AWS IAM", "CloudTrail", "AI Governance", "JSON Schema", "Guardrails"],
    architecture:
      "Request -> Gateway Validation -> IAM Role Gating -> Model Endpoint -> CloudTrail Audit Log",
    challenges:
      "Scoping least-privilege IAM permissions for automated tool workflows without over-exposing cloud resources.",
    modules: [
      "Governance Policy Checklist",
      "IAM Role Boundary Notes",
      "Input Guardrail Rules",
      "Audit Logging Plan",
    ],
    githubUrl: "https://github.com/Hellthefox808/ai-saas-automation",
  },
  {
    id: "proj-20",
    title: "University Academic Management Portal",
    category: "CRM",
    description:
      "A centralized academic portal concept for course enrollment, attendance tracking, and semester administration across student and faculty roles.",
    techStack: ["React.js", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    architecture:
      "Student/Faculty SPA -> Express REST Gateway -> Role Middleware -> Academic Records DB",
    challenges:
      "Preventing duplicate enrollments and race conditions during peak registration periods.",
    modules: [
      "Course Registration Flow",
      "Attendance Ledger",
      "Grade Record Views",
      "Faculty Advisory Panel",
    ],
    githubUrl: "https://github.com/Hellthefox808/lms-educational-platform",
  },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "exp-ncc",
    role: "Systems Architect & Lead Developer",
    company: "19 Jh BN NCC (Sarala Birla University)",
    period: "2025 - Present",
    location: "Ranchi, India",
    status: "active",
    responsibilities: [
      "Architected NCC-CMAS (NCC Cadet Management & Administration System) to digitize attendance and records for battalion operations.",
      "Built parade muster roll workflows, platoon record reconciliation, and role-based access control using Supabase and Redis caching.",
      "Delivered end-to-end testing and deployment coordination with academic mentors at Sarala Birla University.",
    ],
    architecture: "React 19 SPA -> Express Gateway -> Supabase PostgreSQL -> Redis Cache -> Socket.IO",
    techStack: ["React 19", "TypeScript", "Node.js", "Express", "Supabase", "Redis", "Socket.IO"],
    lessons:
      "Separating live attendance socket updates from transactional database writes via Redis prevents contention during peak muster rolls.",
    codeSnippet: `// Atomic parade attendance deduplication key helper
export function buildAttendanceKey(paradeDate: string, cadetRegNo: string): string {
  const safeDate = paradeDate.trim();
  const safeReg = cadetRegNo.trim().toUpperCase();
  return \`attendance:\${safeDate}:\${safeReg}\`;
}`,
  },
  {
    id: "exp-pravraha",
    role: "Full Stack AI SaaS Developer Intern",
    company: "PravRaha",
    period: "Jun 2026 - Aug 2026",
    location: "Phoenix, AZ (Remote)",
    status: "completed",
    responsibilities: [
      "Built component-driven React/TypeScript interfaces and multi-tenant dashboard views for PravRaha's B2B AI SaaS workflows.",
      "Implemented lead qualification and CRM stage transitions using LangChain, Gemini API, and Node.js REST services.",
      "Added JSON Schema response validation and prompt-injection guardrails to reduce malformed automated outputs.",
      "Worked with Docker containers, Git workflows, and GitHub Actions CI checks.",
    ],
    architecture: "React SPA -> Express API Gateway -> LangChain Orchestrator -> MongoDB",
    techStack: ["React", "TypeScript", "Node.js", "Express", "LangChain", "Gemini API", "MongoDB", "Docker"],
    lessons:
      "Strict schema contracts and bounded retries are essential before connecting LLM outputs to CRM state changes.",
    codeSnippet: `// Validating structured lead qualification output
export function isValidLeadScore(score: unknown): score is number {
  return typeof score === "number" && Number.isFinite(score) && score >= 0 && score <= 100;
}`,
  },
  {
    id: "exp-bsnl",
    role: "Telecommunications Engineering Apprentice",
    company: "BSNL LTD",
    period: "May 2026 - Aug 2026",
    location: "Ranchi, India",
    status: "completed",
    responsibilities: [
      "Completed telecom apprenticeship at the Central Fiber Exchange studying FTTH and GPON access architectures.",
      "Inspected OLT chassis racks, Optical Distribution Frames (ODF), and 1:32 / 1:64 passive optical splitters.",
      "Practiced optical attenuation loss budget calculations (-8 to -28 dBm window) and subscriber ONT fault isolation.",
      "Reviewed core IP/MPLS packet routing and edge switch configurations supporting regional backbones.",
    ],
    architecture: "Core IP/MPLS -> OLT Chassis -> ODF Patch Matrix -> Passive ODN Splitters -> Subscriber ONT",
    techStack: ["GPON", "FTTH", "OLT/ODF/ODN", "Fiber Optics", "Cisco IOS", "OTDR"],
    lessons:
      "Passive optical networks depend on tight attenuation budgets at every splice and connector to stay stable at scale.",
    codeSnippet: `// Optical Link Loss Budget Estimator (GPON Class B+)
export function calculateOpticalMarginDb(fiberLengthKm: number, splitRatio: 32 | 64): number {
  const fiberLoss = fiberLengthKm * 0.35;
  const splitterLoss = splitRatio === 32 ? 17.5 : 20.5;
  const connectorSpliceLoss = 1.5;
  const totalLoss = fiberLoss + splitterLoss + connectorSpliceLoss;
  const launchPowerDbm = 3.0;
  const minSensitivityDbm = -28.0;
  return Number(((launchPowerDbm - totalLoss) - minSensitivityDbm).toFixed(2));
}`,
  },
  {
    id: "exp-cognifyz",
    role: "Data Science Intern",
    company: "Cognifyz Technologies",
    period: "Jun 2026 - Jul 2026",
    location: "Remote, India",
    status: "completed",
    responsibilities: [
      "Ran Exploratory Data Analysis (EDA) on multi-feature restaurant and commerce datasets.",
      "Built interactive geospatial density visualizations with Python, Folium, and OpenStreetMap tiles.",
      "Trained and evaluated rating regression and classification baselines with Scikit-Learn, Pandas, and NumPy.",
      "Documented feature correlations, residual behavior, and practical business takeaways.",
    ],
    architecture: "CSV Ingestion -> Pandas Cleaning -> Folium Geospatial Views -> Scikit-Learn Evaluation",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Folium", "Matplotlib", "Seaborn"],
    lessons:
      "Data cleaning, outlier inspection, and feature scaling consistently matter more than swapping in heavier algorithms.",
    codeSnippet: `// Great-circle distance helper for geospatial clustering (Python)
import numpy as np

def haversine_km(lat1, lon1, lat2, lon2):
    r = 6371.0
    dlat = np.radians(lat2 - lat1)
    dlon = np.radians(lon2 - lon1)
    a = np.sin(dlat / 2)**2 + np.cos(np.radians(lat1)) * np.cos(np.radians(lat2)) * np.sin(dlon / 2)**2
    return r * 2 * np.arctan2(np.sqrt(a), np.sqrt(1 - a))`,
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "cert-aws-ai",
    title: "AWS | Security, Compliance, and Governance for AI Solutions",
    issuer: "Amazon Web Services (AWS)",
    year: "2026",
    category: "Cloud Security",
    badgeColor: "from-sky-300/30 to-blue-900/40",
    credentialId: "6dadce11-8433-4eca-a884-7a9bc74e0023",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-cisco-sdsi",
    title: "Designing Cisco Security Infrastructure (SDSI)",
    issuer: "Cisco Systems",
    year: "2026",
    category: "Security",
    badgeColor: "from-sky-400/30 to-slate-900/50",
    credentialId: "449774f0-93ea-4b16-a2b4-7def8965bd22",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-ccna-ensa",
    title: "CCNA: Enterprise Networking, Security, and Automation (ENSA)",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "Networking",
    badgeColor: "from-blue-400/30 to-indigo-950/50",
    credentialId: "72bda6d6-2044-437a-9f59-71a69a7ad222",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-ccna-srwe",
    title: "CCNA: Switching, Routing, and Wireless Essentials (SRWE)",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "Networking",
    badgeColor: "from-blue-400/30 to-slate-900/50",
    credentialId: "0ab17f69-2594-436a-9256-8e373bc18964",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-ccna-itn",
    title: "CCNA: Introduction to Networks (ITN)",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "Networking",
    badgeColor: "from-blue-500/25 to-slate-900/50",
    credentialId: "a86ffb68-e508-4396-9ece-8567b7051e44",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-py-2",
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy / Python Institute",
    year: "2026",
    category: "Development",
    badgeColor: "from-slate-300/25 to-slate-900/50",
    credentialId: "3c44cc14-ebd8-4188-9956-3ff0822bcea6",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-py-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy / Python Institute",
    year: "2026",
    category: "Development",
    badgeColor: "from-slate-300/20 to-slate-900/50",
    credentialId: "93695a08-f66a-40df-a6d3-6094b36675de",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-modern-ai",
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "AI",
    badgeColor: "from-sky-300/25 to-indigo-950/50",
    credentialId: "0cac86b0-1333-413d-b688-edbce8e8031d",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
  {
    id: "cert-ds",
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "Data Science",
    badgeColor: "from-indigo-300/25 to-slate-900/50",
    credentialId: "966f4bd3-2ef0-4ee9-805e-dd2468190239",
    verificationUrl: "https://www.linkedin.com/in/ravi-ranjan-singh-0808ii/details/certifications/",
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2011 - 2021",
    title: "Matriculation (Class X)",
    description: "Completed foundational schooling at Army Public School, building early discipline in mathematics and science.",
    type: "academic",
  },
  {
    year: "2021 - 2023",
    title: "Senior Secondary (Class XII)",
    description: "Completed higher secondary education at Army Public School with focus on core analytical and computing fundamentals.",
    type: "academic",
  },
  {
    year: "2023 - 2027",
    title: "B.Tech CSE — Data Science & Cloud Computing",
    description: "Pursuing Bachelor of Technology at Sarala Birla University, Ranchi, specializing in Data Structures, Cloud Computing, Data Science, and Networking.",
    type: "academic",
  },
  {
    year: "2025 - Present",
    title: "NCC-CMAS Architecture & Applied AI Projects",
    description: "Architected NCC-CMAS for 19 Jh BN NCC and built flagship local-first and AI engineering projects including ShiVi, ShiVi AI, and BioTrack 4D.",
    type: "project",
  },
  {
    year: "2026",
    title: "Internships & Verified Certifications",
    description: "Completed engineering roles at PravRaha, BSNL LTD, and Cognifyz Technologies, alongside 9 verified AWS and Cisco credentials.",
    type: "deployment",
  },
  {
    year: "2027",
    title: "Graduation & Production Systems Focus",
    description: "Graduating B.Tech CSE and targeting full-time roles across software engineering, applied AI, and cloud infrastructure.",
    type: "research",
  },
];

export const PLANETS_DATA: Planet[] = [
  {
    id: "p-react",
    name: "React & TypeScript",
    domain: "Frontend & Full-Stack",
    level: "Primary Stack",
    color: "from-sky-300 to-blue-600",
    glowColor: "#93c5fd",
    size: 52,
    orbitRadius: 100,
    orbitSpeed: 2.2,
    proficiency: 92,
    projects: [
      "NCC-CMAS — Digital Command Platform (19 Jh BN)",
      "PravRaha-GTM-SaaS — AI RevOps Platform",
      "BioTrack 4D — Cell Kinematics & Trajectory Explorer",
    ],
    experience:
      "Building responsive dashboards, interactive SVG/Canvas visualizations, accessible modals, and modular React 19 + TypeScript applications.",
    articles: [
      "Component Boundaries for Maintainable Multi-Tab SPAs",
      "Accessible Motion & Reduced-Motion Patterns in React",
    ],
    repositories: ["Hellthefox808/NCC-CRM-V1.0", "Hellthefox808/PravRaha-GTM-SaaS", "Hellthefox808/Ravi-s-Portfolio"],
    certs: ["Introduction to Modern AI", "Introduction to Data Science"],
  },
  {
    id: "p-node",
    name: "Node.js & Express",
    domain: "Frontend & Full-Stack",
    level: "Primary Stack",
    color: "from-blue-400 to-slate-600",
    glowColor: "#60a5fa",
    size: 46,
    orbitRadius: 135,
    orbitSpeed: 1.8,
    proficiency: 88,
    projects: [
      "NCC-CMAS — Digital Command Platform (19 Jh BN)",
      "PravRaha-GTM-SaaS — AI RevOps Platform",
      "VOGO — Personal CRM & Encrypted Vault",
    ],
    experience:
      "Designing REST APIs, SSE streaming endpoints, rate-limiting and security-header middleware, and clean Express service modules.",
    articles: ["Rate Limiting & Input Validation in Express APIs", "Graceful Fallbacks for LLM API Proxies"],
    repositories: ["Hellthefox808/NCC-CRM-V1.0", "Hellthefox808/PravRaha-GTM-SaaS", "Hellthefox808/vogo-personal-crm"],
    certs: ["Python Essentials 2", "Python Essentials 1"],
  },
  {
    id: "p-ai",
    name: "Applied AI & LLMs",
    domain: "AI & Data Science",
    level: "Core Focus",
    color: "from-indigo-300 to-blue-700",
    glowColor: "#a5b4fc",
    size: 48,
    orbitRadius: 345,
    orbitSpeed: 0.6,
    proficiency: 86,
    projects: [
      "ShiVi — Offline Disaster Coordination Platform",
      "ShiVi AI — Multilingual Education Platform (MTB-MLE)",
      "PravRaha-GTM-SaaS — AI RevOps Platform",
    ],
    experience:
      "Integrating Gemini API and LangChain workflows with strict schema guardrails, streaming responses, and graceful offline fallbacks.",
    articles: ["Schema Guardrails for Reliable Agent Outputs", "Offline-First UX Around Unreliable AI APIs"],
    repositories: [
      "Hellthefox808/ShiVi",
      "Hellthefox808/ShiVi-AI-Offline-First-Multilingual-Education-Platform",
      "Hellthefox808/PravRaha-GTM-SaaS",
    ],
    certs: ["AWS | Security, Compliance, and Governance for AI Solutions", "Introduction to Modern AI"],
  },
  {
    id: "p-python",
    name: "Python & Data Science",
    domain: "AI & Data Science",
    level: "Proficient",
    color: "from-slate-200 to-blue-500",
    glowColor: "#cbd5e1",
    size: 44,
    orbitRadius: 170,
    orbitSpeed: 1.5,
    proficiency: 84,
    projects: [
      "Real-Time Real Estate Valuation Engine",
      "BioTrack 4D — Cell Kinematics & Trajectory Explorer",
      "Cognifyz Geospatial EDA & Restaurant Analytics",
    ],
    experience:
      "Exploratory data analysis, geospatial mapping with Folium, computer vision tracking with OpenCV, and regression modeling with Scikit-Learn and LightGBM.",
    articles: ["Geospatial Density Heatmaps with Folium", "Practical Outlier Handling in Tabular Regression"],
    repositories: [
      "Hellthefox808/Real-estate-price-prediction",
      "Hellthefox808/Cell-Movement-Reading",
      "Hellthefox808/data-science-ml-practice",
    ],
    certs: ["Python Essentials 1", "Python Essentials 2", "Introduction to Data Science"],
  },
  {
    id: "p-networking",
    name: "Cisco Networking & Telecom",
    domain: "Security & Networking",
    level: "CCNA Track Verified",
    color: "from-blue-300 to-blue-800",
    glowColor: "#7dd3fc",
    size: 46,
    orbitRadius: 415,
    orbitSpeed: 0.4,
    proficiency: 87,
    projects: [
      "Enterprise Network Topology & OSPF Lab",
      "BSNL FTTH & GPON Telecom Network Model",
      "Cisco SDSI & CCNA Security Architecture",
    ],
    experience:
      "Hands-on Packet Tracer lab work covering OSPF, VLANs, ACLs, and IPsec VPNs, paired with BSNL Central Fiber Exchange FTTH/GPON apprenticeship.",
    articles: ["GPON Optical Loss Budgets Explained", "OSPF Multi-Area Lab Notes"],
    repositories: ["Hellthefox808/network-cyber-study"],
    certs: [
      "Designing Cisco Security Infrastructure (SDSI)",
      "CCNA: Enterprise Networking, Security, and Automation (ENSA)",
      "CCNA: Switching, Routing, and Wireless Essentials (SRWE)",
      "CCNA: Introduction to Networks (ITN)",
    ],
  },
  {
    id: "p-cybersecurity",
    name: "Security & Governance",
    domain: "Security & Networking",
    level: "AWS & Cisco Certified",
    color: "from-slate-300 to-indigo-800",
    glowColor: "#93c5fd",
    size: 45,
    orbitRadius: 310,
    orbitSpeed: 0.7,
    proficiency: 82,
    projects: [
      "Cisco SDSI & CCNA Security Architecture",
      "AWS AI Security & Governance Study",
      "VOGO — Personal CRM & Encrypted Vault",
    ],
    experience:
      "Applying OWASP Top 10 defenses, CSP headers, least-privilege IAM concepts, input validation, and client-side AES-256 encryption patterns.",
    articles: ["Hardening Express APIs Against Common Web Risks", "AI Governance Checklists for Cloud Deployments"],
    repositories: ["Hellthefox808/network-cyber-study", "Hellthefox808/vogo-personal-crm"],
    certs: [
      "AWS | Security, Compliance, and Governance for AI Solutions",
      "Designing Cisco Security Infrastructure (SDSI)",
      "CCNA: Enterprise Networking, Security, and Automation (ENSA)",
    ],
  },
  {
    id: "p-docker",
    name: "Docker & CI/CD",
    domain: "Infrastructure & Cloud",
    level: "Proficient",
    color: "from-sky-400 to-slate-700",
    glowColor: "#38bdf8",
    size: 40,
    orbitRadius: 205,
    orbitSpeed: 1.2,
    proficiency: 79,
    projects: [
      "NCC-CMAS — Digital Command Platform (19 Jh BN)",
      "PravRaha-GTM-SaaS — AI RevOps Platform",
    ],
    experience:
      "Containerizing Node/React workloads, organizing environment configuration, and running automated type-check and build pipelines via GitHub Actions.",
    articles: ["Clean Multi-Stage Builds for Web Services", "Environment Hygiene Across Local & Preview Deploys"],
    repositories: ["Hellthefox808/NCC-CRM-V1.0", "Hellthefox808/PravRaha-GTM-SaaS"],
    certs: ["CCNA: Enterprise Networking, Security, and Automation (ENSA)"],
  },
  {
    id: "p-databases",
    name: "PostgreSQL, MongoDB & Redis",
    domain: "Infrastructure & Cloud",
    level: "Proficient",
    color: "from-slate-300 to-blue-900",
    glowColor: "#94a3b8",
    size: 38,
    orbitRadius: 275,
    orbitSpeed: 0.8,
    proficiency: 83,
    projects: [
      "NCC-CMAS — Digital Command Platform (19 Jh BN)",
      "PravRaha-GTM-SaaS — AI RevOps Platform",
      "VOGO — Personal CRM & Encrypted Vault",
    ],
    experience:
      "Relational modeling with Supabase/PostgreSQL, document stores with MongoDB, local-first SQLite/Drift sync queues, and Redis caching patterns.",
    articles: ["Choosing SQLite Outbox Queues for Offline Apps", "Redis Deduplication Keys for Concurrent Writes"],
    repositories: ["Hellthefox808/ShiVi", "Hellthefox808/NCC-CRM-V1.0", "Hellthefox808/vogo-personal-crm"],
    certs: ["Introduction to Data Science"],
  },
];

/** Derived truthfully from source arrays — no stale hardcoded drift */
export const PORTFOLIO_METRICS = {
  projects: PROJECTS_DATA.length,
  technologies: Array.from(new Set(PROJECTS_DATA.flatMap((p) => p.techStack))).length,
  verifiedCredentials: CERTIFICATIONS_DATA.length,
  experienceRoles: EXPERIENCE_DATA.length,
};
