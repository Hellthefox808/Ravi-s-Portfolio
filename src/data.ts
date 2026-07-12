import { Project, Experience, Certification, Planet } from "./types";

export const PORTFOLIO_METRICS = {
  projects: 20,
  technologies: 15,
  ciscoCertifications: 7,
  learningHours: 1000,
  githubRepos: 50
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    title: "AI SaaS Platform & Automation",
    category: "AI",
    description: "An AI-assisted SaaS platform centered on workflow automation, user task flow, and product-style application structure designed to combine task management, automation, and AI assistance.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "LangChain"],
    architecture: "React Client -> Express Gateway -> Workflow Manager -> AI Core Agent -> MongoDB Cluster",
    challenges: "Integrating dynamic webhook retry patterns and maintaining non-blocking workflow tasks under intermittent connection drops.",
    modules: ["User Onboarding Module", "Workflow Task Dashboard", "Automation Triggers Pipeline", "AI Action Execution Engine"],
    githubUrl: "https://github.com/Hellthefox808/ai-saas-automation",
    demoUrl: "#"
  },
  {
    id: "proj-2",
    title: "CRM Automation & AI Agent",
    category: "CRM",
    description: "A CRM-style operational system designed to manage records, follow-ups, statuses, tasks, communication context, and repetitive workflow actions in one structured dashboard.",
    techStack: ["React.js", "Node.js", "MongoDB", "Zustand", "Express"],
    architecture: "CRM SPA Client -> Express REST API -> Status Transition Engine -> AI Summary Pipeline -> MongoDB",
    challenges: "Implementing stateful status transitions that seamlessly update client-side boards while maintaining concurrent audit logs in NoSQL.",
    modules: ["Record & Account Management", "Dynamic Stage Tracker", "Automation Reminders Broker", "AI Conversation Summarizer"],
    githubUrl: "https://github.com/Hellthefox808/crm-automation-agent",
    demoUrl: "#"
  },
  {
    id: "proj-3",
    title: "Resume Builder with Automation & Bot",
    category: "Automation",
    description: "A resume-building system focused on structured data collection, resume generation, content organization, and automation-assisted drafting.",
    techStack: ["React.js", "Node.js", "Express", "Tailwind CSS", "PDFKit"],
    architecture: "Form Collector -> Redux/Zustand Store -> Markdown Parsing Engine -> Bot Generator -> PDF Compiler",
    challenges: "Enabling cross-version profile mapping so that a user's single dataset can render cleanly across six different resume styles.",
    modules: ["Interactive Profile Collector", "AI Bot Draft Helper", "Dynamic Template Editor", "ATS Keyword Optimization Analyzer"],
    githubUrl: "https://github.com/Hellthefox808/resume-builder-bot",
    demoUrl: "#"
  },
  {
    id: "proj-4",
    title: "Learning Management System (LMS)",
    category: "Utilities",
    description: "A platform for course delivery, learner access, module tracking, content browsing, and admin/instructor management.",
    techStack: ["React.js", "Node.js", "MongoDB", "Express", "JWT Auth"],
    architecture: "Client Portal -> Route-Guard Middleware -> Course Access Engine -> Progress Tracker DB -> MongoDB",
    challenges: "Implementing custom role-based permission routing (Admin, Instructor, Student) securely on both the client and server.",
    modules: ["Multi-Role Access Controller", "Course Catalog Explorer", "Modular Learner Progress Tracker", "Instructor Lesson Dashboard"],
    githubUrl: "https://github.com/Hellthefox808/lms-educational-platform",
    demoUrl: "#"
  },
  {
    id: "proj-5",
    title: "Mini E-Commerce Store",
    category: "Utilities",
    description: "A mini e-commerce application focusing on product browsing, item detail views, cart logic, and purchase-oriented user flow.",
    techStack: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    architecture: "Product Showcase View -> Client-Side State Cart -> Order API Handlers -> MongoDB Inventory",
    challenges: "Synchronizing reactive cart state modifications and client-side lock checking to prevent over-allocation of inventory.",
    modules: ["Responsive Product Catalog", "Granular Shopping Cart Store", "Checkout-to-Order Pipeline", "Simulated Payment Handlers"],
    githubUrl: "https://github.com/Hellthefox808/mini-ecommerce-store",
    demoUrl: "#"
  },
  {
    id: "proj-6",
    title: "Booking System with Payment & Automation",
    category: "Automation",
    description: "A reservation platform with booking lifecycle management, payment-oriented workflow planning, and automation support for confirmations and reminders.",
    techStack: ["React.js", "Node.js", "MongoDB", "Express", "Stripe API"],
    architecture: "Reservation Schedule GUI -> Booking Lifecycle Handler -> Stripe Gateway Hook -> SMS/Email Task Queue",
    challenges: "Managing race-conditions on overlapping calendar schedules and guaranteeing atomic bookings under high concurrent traffic.",
    modules: ["Dynamic Scheduling Matrix", "Booking Lifecycle Controller", "Stripe Core Handler", "Automated Task Reminder Broker"],
    githubUrl: "https://github.com/Hellthefox808/booking-system-payment",
    demoUrl: "#"
  },
  {
    id: "proj-7",
    title: "Chat Application & Automation",
    category: "Utilities",
    description: "A chat-oriented application exploring real-time communication structure, event-driven interaction flow, and automation triggers inside messaging workflows.",
    techStack: ["React.js", "Node.js", "Socket.io", "Express", "Tailwind CSS"],
    architecture: "Socket Client GUI -> WebSockets Broker -> Event Distribution Pipeline -> Message Logs DB",
    challenges: "Establishing active event listeners to trigger webhook alerts and assistant-bot queries during live conversation streams.",
    modules: ["Real-time Chat Screen", "Event Dispatcher Bus", "Bot Command Interface", "Persistent Conversation Logs"],
    githubUrl: "https://github.com/Hellthefox808/chat-application-automation",
    demoUrl: "#"
  },
  {
    id: "proj-8",
    title: "Weather Dashboard App",
    category: "Data Science",
    description: "A weather dashboard displaying location-based weather data in a structured, readable dashboard interface.",
    techStack: ["React.js", "JavaScript", "OpenWeather API", "Tailwind CSS"],
    architecture: "Geolocator API -> OpenWeather Proxy Route -> Data Formatter Pipe -> Weather Cards Grid",
    challenges: "Optimizing UI caching layers to limit API request volume and avoid exceeding free-tier rate limits.",
    modules: ["Dynamic City Search Bar", "Active Forecast Weather Grid", "Weather Metrics Visualizer", "History Lookup Cache"],
    githubUrl: "https://github.com/Hellthefox808/weather-dashboard",
    demoUrl: "#"
  },
  {
    id: "proj-9",
    title: "Expense Tracking App",
    category: "Utilities",
    description: "A finance-tracking application developed to record income, expenses, spending categories, and budgeting-related information in a structured way.",
    techStack: ["React.js", "Node.js", "MongoDB", "Express", "Chart.js"],
    architecture: "Transaction Form GUI -> Category Allocator Pipe -> Financial Database Store -> Chart Renderer",
    challenges: "Handling continuous ledger operations and ensuring precise fractional currency parsing without IEEE floating-point errors.",
    modules: ["Transaction Ledger Form", "Category Allocation Matrix", "Monthly Expense Metrics Chart", "Personal Budget Threshold Gating"],
    githubUrl: "https://github.com/Hellthefox808/expense-tracking-app",
    demoUrl: "#"
  },
  {
    id: "proj-10",
    title: "News Tracking App",
    category: "Utilities",
    description: "A news-tracking application designed to collect, organize, and present topic-based or source-based updates in a readable format.",
    techStack: ["React.js", "Node.js", "NewsAPI", "Tailwind CSS"],
    architecture: "News Ingest Service -> Category Partition Router -> Content Render Grid -> Cache Pipe",
    challenges: "Paginating high-volume API responses and handling cross-origin media headers safely in the iframe browser environment.",
    modules: ["Multi-source Aggregator Feed", "Interactive News Category Filter", "Article Cards Showcase", "Offline Read Cache"],
    githubUrl: "https://github.com/Hellthefox808/news-tracking-app",
    demoUrl: "#"
  },
  {
    id: "proj-11",
    title: "AI Notes App & Automation",
    category: "AI",
    description: "An intelligent note-taking and knowledge-management system focused on capturing, organizing, retrieving, and improving notes with AI and automation support.",
    techStack: ["React.js", "Node.js", "MongoDB", "Gemini API", "Express"],
    architecture: "Rich Editor -> Auto-Tagging Service -> Gemini Semantic Linker -> MongoDB Knowledge Base",
    challenges: "Formulating prompt sequences that generate deterministic tag clusters and summaries without exceeding LLM context boundaries.",
    modules: ["Markdown Editor Canvas", "Gemini AI Summarizer Engine", "Auto-Tagging Pipeline", "Interactive Search Portal"],
    githubUrl: "https://github.com/Hellthefox808/ai-notes-app-automation",
    demoUrl: "#"
  },
  {
    id: "proj-12",
    title: "Bookmark Manager & Automation",
    category: "Utilities",
    description: "A bookmark management tool to save, organize, categorize, and revisit important links more efficiently with automated tag generation.",
    techStack: ["React.js", "Node.js", "MongoDB", "Cheerio Web Scraper"],
    architecture: "Link Saver Client -> Scraper API -> Metadata Parsing Utility -> Tag Classifier -> MongoDB",
    challenges: "Scraping page titles and open-graph data from modern SPAs that rely on delayed JavaScript mounting.",
    modules: ["Link Saver Console", "Link Metadata Scraper Pipe", "Interactive Tag System", "Automated Link Archiver"],
    githubUrl: "https://github.com/Hellthefox808/bookmark-manager-automation",
    demoUrl: "#"
  },
  {
    id: "proj-13",
    title: "Blogger Platform",
    category: "Utilities",
    description: "A content publishing platform designed for author-reader workflows, post creation, and article management.",
    techStack: ["React.js", "Node.js", "MongoDB", "Express", "JWT Auth"],
    architecture: "Author Editor Dashboard -> REST Publication Pipeline -> Article Feed Grid -> MongoDB",
    challenges: "Implementing draft auto-save pipelines that synchronize block data without locking database worker connections.",
    modules: ["Wysiwyg Post Creator", "Draft/Publish Status State", "Categorized Article Feed", "Interactive Reader Interaction Hub"],
    githubUrl: "https://github.com/Hellthefox808/blogger-platform",
    demoUrl: "#"
  },
  {
    id: "proj-14",
    title: "URL Shortener",
    category: "Utilities",
    description: "A backend utility that maps long URLs into shortened identifiers and manages robust redirection and tracking statistics.",
    techStack: ["Node.js", "Express", "MongoDB", "Base62 Encoder"],
    architecture: "Shortener Input Form -> Base62 Hashing Controller -> Express Redirection Router -> Redirect Analytics",
    challenges: "Configuring ultra-fast redirection routers that lookup short links in microsecond timelines.",
    modules: ["Short Link Generator Form", "Base62 Encoding Engine", "Fast Redirection Router", "Redirect Hit Counter Tracker"],
    githubUrl: "https://github.com/Hellthefox808/url-shortener",
    demoUrl: "#"
  },
  {
    id: "proj-15",
    title: "Movie Finder & Recommendation App",
    category: "Data Science",
    description: "A movie discovery application focused on searching titles, browsing details, and improving content exploration.",
    techStack: ["React.js", "TMDB API", "Tailwind CSS"],
    architecture: "Search Interface -> TMDB Query Proxy -> recommendation filter -> detail view",
    challenges: "Developing local genre and metadata intersection filters to simulate personalized user recommendations.",
    modules: ["Interactive Movie Search Bar", "Result Showcase Grid", "Movie Detail Modal", "Dynamic Recommendation Filter"],
    githubUrl: "https://github.com/Hellthefox808/movie-finder-recommendation",
    demoUrl: "#"
  },
  {
    id: "proj-16",
    title: "Data Science & Machine Learning Practice Work",
    category: "Data Science",
    description: "Analytical Jupyter notebook exercises focused on dataset preprocessing, feature engineering, and exploratory analysis.",
    techStack: ["Python", "Pandas", "NumPy", "Jupyter Notebook", "Scikit-Learn"],
    architecture: "Data Ingest -> Outlier Scrubbing -> Feature Engineering -> ML Training -> Accuracy Plotting",
    challenges: "Cleaning corrupted tabular records with missing fields while preserving feature distribution balance.",
    modules: ["Data Ingestion Notebook", "Outlier Cleaning Pipelines", "Dynamic EDA Preprocessing", "Feature Importance Plotting"],
    githubUrl: "https://github.com/Hellthefox808/data-science-ml-practice",
    demoUrl: "#"
  },
  {
    id: "proj-17",
    title: "Cybersecurity / Network Architecture / VPN Study Work",
    category: "Cybersecurity",
    description: "Advanced study compiling enterprise network segmentation architectures, routing/switching configurations, and VPN secure protocols.",
    techStack: ["Cisco IOS", "Packet Tracer", "CCNA Study Stack"],
    architecture: "Core Layer -> Distribution Layer -> Access Layer -> VPN Tunnel Gating -> WAN Gateway",
    challenges: "Designing multi-VLAN segmentation rules that balance administrative convenience with strict Zero Trust standards.",
    modules: ["Enterprise Segment Design", "OSPF Routing Matrix Config", "Cisco Access Control Lists", "Secure IPSec VPN Mapping"],
    githubUrl: "https://github.com/Hellthefox808/network-cyber-study",
    demoUrl: "#"
  },
  {
    id: "proj-18",
    title: "Cell Movement Reading / Analysis Concept",
    category: "Research",
    description: "An exploratory analysis tracking cellular migration vectors, analyzing velocity paths, and interpreting movement statistics.",
    techStack: ["Python", "OpenCV", "NumPy", "Jupyter Notebook"],
    architecture: "Video Feed Ingest -> Frame Diff Filter -> Pixel Centroid Tracker -> Trajectory Vector Plotter",
    challenges: "Maintaining high centroid tracking accuracy when cells overlay or divide dynamically in low-contrast microscope frames.",
    modules: ["Centroid Tracking Pipeline", "Velocity Calculation Engine", "Trajectory Vector Plotter", "Movement Summary Notebook"],
    githubUrl: "https://github.com/Hellthefox808/cell-movement-analysis",
    demoUrl: "#"
  },
  {
    id: "proj-19",
    title: "VOGO – Personal CRM & Life Management System",
    category: "CRM",
    description: "An all-in-one personal operations platform designed to unify cycles & health logs, finance tracking, insurance, document vault, and personal reminders.",
    techStack: ["React.js", "Node.js", "MongoDB", "Express", "AES-256 Crypto"],
    architecture: "Secure Dashboard Client -> AES-256 Encryption Hook -> Express REST -> MongoDB Vault",
    challenges: "Securing private document uploads via local encryption keys so they remain unreadable to the cloud backend.",
    modules: ["Cycles & Health Logs Dashboard", "Budget & Finance tracker", "Encrypted Document Vault", "Personal Task Reminder Queue"],
    githubUrl: "https://github.com/Hellthefox808/vogo-personal-crm",
    demoUrl: "#"
  },
  {
    id: "proj-20",
    title: "NCC CRM",
    category: "CRM",
    description: "A cadet coordination CRM created for cadet records, coordination, attendance tracking, and administrative operations.",
    techStack: ["React.js", "Node.js", "MongoDB", "Express"],
    architecture: "Cadet Directory GUI -> Session Attendance Recorder -> REST Communications API -> MongoDB Store",
    challenges: "Structuring administrative permissions so multiple cadet platoons can coordinate schedules without data overlaps.",
    modules: ["Cadet Directory & Profile Grid", "Discipline & Attendance Logger", "Parade Scheduling Grid", "Platoon Messaging Hub"],
    githubUrl: "https://github.com/Hellthefox808/ncc-crm",
    demoUrl: "#"
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "exp-1",
    role: "Full Stack / Software Development Intern",
    company: "PravRaha",
    period: "2026",
    responsibilities: [
      "Worked on frontend-first and full-stack learning tasks involving React.js, JavaScript, HTML, CSS, and application structuring practices.",
      "Built component-driven frontend architecture, cleaner UI organization, modular code structure, and reusable implementation patterns.",
      "Explored CRUD-based application workflows and practical full-stack data flow involving user input, state updates, and backend interaction.",
      "Strengthened understanding of Node.js, Express.js, MongoDB, and API-oriented design, particularly for SaaS-style and dashboard-style products.",
      "Researched modern React architecture, state handling, scalable folder structure, maintainability, and real-project implementation patterns.",
      "Practiced development workflows involving Git, GitHub, VS Code, Docker, and CI/CD concepts."
    ],
    architecture: "React.js Client -> Express APIs -> MongoDB Document store -> Git/Docker Containers",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Git", "GitHub", "Docker"],
    lessons: "React modular components and proper state encapsulation is critical for long-term frontend maintainability in multi-tenant dashboards.",
    codeSnippet: `// Responsive state listener hook for modular dashboard components
import { useState, useEffect } from 'react';

export function useWindowDimensions() {
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800
  });

  useEffect(() => {
    function handleResize() {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return dimensions;
}`
  },
  {
    id: "exp-2",
    role: "Software Development & IT Learning Intern",
    company: "Sarala Birla University Labs",
    period: "2026",
    responsibilities: [
      "Completed internship and training tasks around frontend engineering, weather dashboard development, CRUD workflows, MongoDB basics, and React architecture research.",
      "Built smaller project modules to improve confidence in UI composition, frontend logic, data rendering, and application structuring.",
      "Explored practical engineering habits such as code organization, modular thinking, documentation, and implementation-focused learning."
    ],
    architecture: "Web UI -> State Engine -> LocalStorage / MongoDB Proxy -> Data Display",
    techStack: ["HTML5", "CSS3", "JavaScript", "React.js", "MongoDB", "Data Visualization"],
    lessons: "Starting small and ensuring core modules are fully testable before layering on high-level AI features leads to a far cleaner final product.",
    codeSnippet: `// Weather Proxy Route with built-in caching header control
import express from 'express';
const router = express.Router();

router.get('/weather-proxy', async (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=600'); // 10 minute CDN cache
  try {
    const data = { status: 'CACHE_VALID', temp: 24, location: 'Ranchi' };
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve metrics' });
  }
});`
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "cert-1",
    title: "Cisco Networking Academy – Introduction to Networks",
    issuer: "Cisco Systems",
    year: "2023",
    category: "Networking",
    badgeColor: "from-blue-600 to-indigo-600"
  },
  {
    id: "cert-2",
    title: "Cisco Networking Academy – Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Systems",
    year: "2023",
    category: "Networking",
    badgeColor: "from-blue-700 to-cyan-600"
  },
  {
    id: "cert-3",
    title: "Cisco Networking Academy – Enterprise Networking, Security and Automation",
    issuer: "Cisco Systems",
    year: "2024",
    category: "Networking",
    badgeColor: "from-purple-600 to-indigo-600"
  },
  {
    id: "cert-4",
    title: "Python Essentials",
    issuer: "Python Institute",
    year: "2023",
    category: "Development",
    badgeColor: "from-yellow-600 to-amber-600"
  },
  {
    id: "cert-5",
    title: "Data Science Certification",
    issuer: "Sarala Birla / Analytics Board",
    year: "2024",
    category: "Data Science",
    badgeColor: "from-emerald-600 to-teal-600"
  },
  {
    id: "cert-6",
    title: "Modern AI Certification",
    issuer: "Google Skills / Partner",
    year: "2025",
    category: "AI",
    badgeColor: "from-pink-600 to-rose-600"
  }
];

export const TIMELINE_MILESTONES = [
  {
    year: "2023",
    title: "B.Tech & Cisco Foundations Commenced",
    description: "Enrolled in B.Tech Computer Science & Engineering at Sarala Birla University. Gained certified foundational networking insights from Cisco Networking Academy."
  },
  {
    year: "2024",
    title: "Advanced Cisco & Python Credentials",
    description: "Completed Switching, Routing, and Wireless Essentials along with Enterprise Networking and Python Essentials. Structured first automated data systems."
  },
  {
    year: "2025",
    title: "AI & Data Science Specializations",
    description: "Shifted focus towards smart automation and AI architectures. Deployed custom semantic links, predictive models, and earned advanced AI certifications."
  },
  {
    year: "2026",
    title: "Full Stack Internship & Product Engineering",
    description: "Joined PravRaha as a Software Intern. Engineered high-fidelity React platforms, SaaS frameworks, and modular operations panels."
  },
  {
    year: "2027",
    title: "Future Graduation & Scale",
    description: "Completing B.Tech CSE. Looking to scale SaaS workflows, network topologies, and protective cyber defenses into production architectures."
  }
];

export const PLANETS_DATA: Planet[] = [
  {
    id: "p-react",
    name: "React",
    level: "Expert (3+ Years)",
    color: "from-cyan-400 to-blue-500 shadow-[0_0_15px_#22d3ee]",
    glowColor: "#22d3ee",
    size: 52,
    orbitRadius: 100,
    orbitSpeed: 2.2,
    proficiency: 98,
    projects: ["AI SaaS Platform & Automation", "CRM Automation & AI Agent", "Resume Builder with Automation & Bot"],
    experience: "Architected modern responsive dashboards, real-time SOC log streaming components, high-fidelity SVG topology networks, and custom interactive widgets using React 18+.",
    articles: ["Optimizing Virtual DOM Updates in High-Frequency Streams", "React Server Components for Secure Enterprise Applications"],
    repositories: ["Hellthefox808/ravios-desktop", "Hellthefox808/react-dashboard-framework", "Hellthefox808/ai-saas-automation"],
    certs: ["Modern AI Certification", "Data Science Certification"]
  },
  {
    id: "p-node",
    name: "Node.js",
    level: "Expert (3+ Years)",
    color: "from-emerald-500 to-green-600 shadow-[0_0_15px_#10b981]",
    glowColor: "#10b981",
    size: 46,
    orbitRadius: 135,
    orbitSpeed: 1.8,
    proficiency: 95,
    projects: ["CRM Automation & AI Agent", "LMS Educational Platform", "Booking System with Payment & Automation"],
    experience: "Engineered scalable, event-driven REST APIs, structured Express router configurations, custom CORS and security headers middleware.",
    articles: ["Scaling Express.js with Node Cluster Mode", "Node.js Security Gaps & How to Mitigate Them"],
    repositories: ["Hellthefox808/crm-automation-agent", "Hellthefox808/express-jwt-boiler"],
    certs: ["Python Essentials"]
  },
  {
    id: "p-python",
    name: "Python",
    level: "Advanced",
    color: "from-yellow-400 to-amber-500 shadow-[0_0_15px_#eab308]",
    glowColor: "#eab308",
    size: 44,
    orbitRadius: 170,
    orbitSpeed: 1.5,
    proficiency: 90,
    projects: ["Data Science & Machine Learning Practice Work", "Cell Movement Reading / Analysis Concept", "Cybersecurity / Network Architecture / VPN Study Work"],
    experience: "Constructed custom networking scripts, cell trajectory monitors, and automated machine learning training wrappers.",
    articles: ["Parsing raw IP packets inside Linux utilizing Scapy scripts", "Vector Embeddings Generation & Synchronization Pipelines in Python"],
    repositories: ["Hellthefox808/data-science-ml-practice", "Hellthefox808/cell-movement-analysis"],
    certs: ["Python Essentials", "Data Science Certification"]
  },
  {
    id: "p-docker",
    name: "Docker",
    level: "Highly Proficient",
    color: "from-sky-400 to-blue-500 shadow-[0_0_15px_#0ea5e9]",
    glowColor: "#0ea5e9",
    size: 40,
    orbitRadius: 205,
    orbitSpeed: 1.2,
    proficiency: 88,
    projects: ["CRM Automation & AI Agent", "AI SaaS Platform & Automation"],
    experience: "Designed multi-stage Docker builds to minimize production image sizes, structured complex docker-compose.yml network isolation parameters.",
    articles: ["Reducing Docker Image Size by 85% via Multi-stage Compilers", "Inter-Container VPC Security Gating Guide"],
    repositories: ["Hellthefox808/docker-microservice-boilerplate"],
    certs: ["Cisco Networking Academy – Enterprise Networking, Security and Automation"]
  },
  {
    id: "p-linux",
    name: "Linux",
    level: "Advanced",
    color: "from-orange-500 to-red-600 shadow-[0_0_15px_#f97316]",
    glowColor: "#f97316",
    size: 42,
    orbitRadius: 240,
    orbitSpeed: 1.0,
    proficiency: 92,
    projects: ["Cybersecurity / Network Architecture / VPN Study Work", "NCC CRM"],
    experience: "Configured secure systemd service units, cron automated task engines, inspected active ssh/syslog events, managed SSH key handshakes.",
    articles: ["Hardening the Linux Kernel with custom sysctl rules", "Automating Linux Server Backups via Bash"],
    repositories: ["Hellthefox808/linux-security-auditor"],
    certs: ["Cisco Networking Academy – Introduction to Networks"]
  },
  {
    id: "p-mongodb",
    name: "MongoDB",
    level: "Highly Proficient",
    color: "from-green-500 to-emerald-600 shadow-[0_0_15px_#10b981]",
    glowColor: "#10b981",
    size: 38,
    orbitRadius: 275,
    orbitSpeed: 0.8,
    proficiency: 85,
    projects: ["CRM Automation & AI Agent", "VOGO – Personal CRM & Life Management System"],
    experience: "Designed document schemas with nested collections, created high-performance compounds and text indices, managed multi-node replica cluster pools.",
    articles: ["MongoDB Indexes: The Difference Between Scan and Index Lookups", "Aggregation Pipelines: Handling High Volume Logging with NoSQL"],
    repositories: ["Hellthefox808/vogo-personal-crm"],
    certs: ["Data Science Certification"]
  },
  {
    id: "p-cybersecurity",
    name: "Cybersecurity",
    level: "Practitioner",
    color: "from-rose-500 to-red-600 shadow-[0_0_15px_#f43f5e]",
    glowColor: "#f43f5e",
    size: 45,
    orbitRadius: 310,
    orbitSpeed: 0.7,
    proficiency: 80,
    projects: ["Cybersecurity / Network Architecture / VPN Study Work", "NCC CRM"],
    experience: "Evaluated OWASP Top 10 vulnerabilities, engineered parameterization gates, analyzed mock SIEM dashboards, tracked network brute-force vectors.",
    articles: ["Mitigating OWASP Top 10 Vulnerabilities in Web Actions", "SIEM Architecture: Collecting and Correlating Syslog Logs"],
    repositories: ["Hellthefox808/network-cyber-study"],
    certs: ["Cisco Networking Academy – Enterprise Networking, Security and Automation"]
  },
  {
    id: "p-ai",
    name: "AI",
    level: "Research Practitioner",
    color: "from-violet-500 to-purple-600 shadow-[0_0_15px_#8b5cf6]",
    glowColor: "#8b5cf6",
    size: 48,
    orbitRadius: 345,
    orbitSpeed: 0.6,
    proficiency: 94,
    projects: ["AI SaaS Platform & Automation", "AI Notes App & Automation", "Resume Builder with Automation & Bot"],
    experience: "Constructed Retrieval-Augmented Generation (RAG) agents utilizing vector embeddings databases, orchestrating custom prompt safety layers, and integrating the Gemini API.",
    articles: ["Vector Databases: Semantic Search vs Full-Text Search", "Autonomous Agents: Tracking Planning Drift in Multi-API Workflows"],
    repositories: ["Hellthefox808/ai-saas-automation", "Hellthefox808/ai-notes-app-automation"],
    certs: ["Modern AI Certification"]
  },
  {
    id: "p-cloud",
    name: "Cloud",
    level: "Specialist",
    color: "from-indigo-500 to-violet-600 shadow-[0_0_15px_#6366f1]",
    glowColor: "#6366f1",
    size: 42,
    orbitRadius: 380,
    orbitSpeed: 0.5,
    proficiency: 86,
    projects: ["AI SaaS Platform & Automation", "Booking System with Payment & Automation"],
    experience: "Provisioned scalable architectures establishing VPC structures, secure Identity & Access Management permission policies, and serverless Cloud Run environments.",
    articles: ["VPC Peering: Gating and Securing Enterprise Subnets", "Deploying Containerized Node.js Services with Zero Downtime"],
    repositories: ["Hellthefox808/ai-saas-automation"],
    certs: ["Modern AI Certification"]
  },
  {
    id: "p-networking",
    name: "Networking",
    level: "Specialist (Cisco Certified)",
    color: "from-blue-500 to-cyan-600 shadow-[0_0_15px_#3b82f6]",
    glowColor: "#3b82f6",
    size: 46,
    orbitRadius: 415,
    orbitSpeed: 0.4,
    proficiency: 90,
    projects: ["Cybersecurity / Network Architecture / VPN Study Work", "NCC CRM"],
    experience: "Expertly configured Cisco dynamic OSPF routing protocols, ACL firewall rules, VLAN subnet allocations, inter-VLAN routing tables.",
    articles: ["OSPF Convergence Speeds: Fine-tuning Hello and Dead Interval Timers", "TCP Windowing: Fixing Bandwidth Bottlenecks in WAN links"],
    repositories: ["Hellthefox808/network-cyber-study"],
    certs: ["Cisco Networking Academy – Introduction to Networks", "Cisco Networking Academy – Switching, Routing, and Wireless Essentials", "Cisco Networking Academy – Enterprise Networking, Security and Automation"]
  }
];
