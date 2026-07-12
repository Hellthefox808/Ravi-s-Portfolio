# 🌌 RaviOS - Cosmic Full-Stack Portfolio & Telemetry Cockpit

<p align="center">
  <img src="./ravios_banner.png" alt="RaviOS Banner" width="100%" />
</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind" /></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" /></a>
  <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Google_Gemini-API-4285F4?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Gemini" /></a>
  <a href="https://www.cisco.com/"><img src="https://img.shields.io/badge/Cisco-CCNA_Accredited-005073?style=for-the-badge&logo=cisco&logoColor=white" alt="Cisco" /></a>
</p>

---

## 🚀 Welcome to RaviOS

**RaviOS** is an elite, futuristic engineering portfolio and live status deck representing **Ravi Ranjan Singh**, a Full Stack Engineer, AI Developer, Cybersecurity Researcher, and Cloud Networks Architect. Built to simulate a production-grade system control center, this application showcases real-time telemetry, mock penetration testing nodes, classification models, and interactive project catalogs.

---

## 🎮 Key Modules & Cockpit Tab Systems

<details>
<summary><b>📈 1. Unified System Dashboard</b> (Click to Expand)</summary>

* **Concentric HUD Radar Constellation:** Dynamically visualizes data packet telemetry traversing paths. Features reactive mouseover acceleration that increases speeds from a resting state (2.5s) to high-speed propagation (0.8s).
* **Interactive Orbit Satellites:** Direct link nodes acting as trigger selectors for core sub-panels with glowing neon glassmorphism effects.
* **Live Telemetry & Neural Monitor:** Simulates real-time deep learning model training (XGBoost classifiers) with an animated gradient loader alongside Cisco network diagnostics (cost matrices, system temperatures, and throughput logs).
* **System Activity Terminal:** A continuous console printing simulated kernel statuses and handshake checks.
</details>

<details>
<summary><b>🛠️ 2. Project Universe & Spec Compiler</b> (Click to Expand)</summary>

* **Modular Filtering:** Interactive sorting mechanism grouping deployed systems and domain blueprints across 9 core engineering industries.
* **AI Systems Architect Spec Compiler:** Powered by the high-thinking Gemini models, allowing users to select any project and compile a complete technical proposal covering schemas, security compliance vectors, and DevOps cycles.
* **Staggered Animations:** Smooth Framer Motion spring-based slide entries and viewport transitions.
</details>

<details>
<summary><b>🛡️ 3. Cybersecurity & Network Topology</b> (Click to Expand)</summary>

* **Interactive Routing Topology:** Plotted Cisco router, firewall, Catalyst switch, and Postgres server nodes over SVG network cabling. Supports custom ICMP ping commands and logs real-time traverse status.
* **SIEM Threat Mitigator Feed:** Simulated live SIEM feed auditing traffic logs, severity states, and firewall sanitization vectors.
* **MITRE ATT&CK Mitigation Matrix:** Interactive mapping displaying OWASP Top 10 defenses, cross-referenced with accredited CompTIA CySA+ configurations.
</details>

<details>
<summary><b>🔬 4. Data Science & Classification</b> (Click to Expand)</summary>

* **Interactive ROC Curve Simulator:** Plotted true positive/false positive rate curves with adaptive threshold range sliders. Allows visitors to dynamically inspect classifier biases and AUC metrics.
</details>

<details>
<summary><b>⏳ 5. Interactive Journey Timeline</b> (Click to Expand)</summary>

* **Milestone Tracker:** Staggered milestone progression showing Cisco Academy pathways and B.Tech CSE milestones.
* **ATS Resume Parser:** Direct ATS-friendly PDF profiler with built-in copyable environment sub-configurations.
</details>

---

## 📁 Repository Structure

```text
Portfolio/
├── .env                  # Environment configurations
├── index.html            # Main Entry HTML Page
├── package.json          # Node dependencies & scripts
├── server.ts             # Express server and Gemini AI proxy gateway
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite custom build config
├── ravios_banner.png     # Visual brand header image
└── src/
    ├── main.tsx          # Client-side bootstrap
    ├── App.tsx           # Main router & tab system
    ├── index.css         # Styling system (Vanilla CSS & Tailwind imports)
    ├── data.ts           # Academic and project datasets
    ├── types.ts          # TypeScript domain type definitions
    ├── constants.ts      # UI and network constants
    └── components/       # Component-driven design elements
        ├── AiChatPanel.tsx
        ├── DashboardTab.tsx
        ├── DataScienceTab.tsx
        ├── ErrorBoundary.tsx
        ├── FooterSection.tsx
        ├── HeaderNav.tsx
        ├── NetworkPanel.tsx
        ├── ParticleBackground.tsx
        ├── ProjectsTab.tsx
        ├── SecurityBlueprintsPanel.tsx
        ├── SecurityTab.tsx
        ├── SkillHubPanel.tsx
        └── TimelineTab.tsx
```

---

## 🛠️ Technology Stack & Architecture

* **Frontend Core:** React 19, TypeScript, Vanilla CSS (Premium Glassmorphism & Cyberpunk style tokens).
* **Motion & Transitions:** Framer Motion (`motion/react`) leveraging custom physical spring-based stiffness and AnimatePresence layouts.
* **Backend Services:** Node.js + Express.js API proxying client requests securely.
* **LLM Integration:** Google Gemini API client (`@google/genai`) utilising `gemini-3.5-flash` for chat dialogs and `gemini-3.1-pro-preview` with high thinking levels for system architectures.
* **Security Gating:** OWASP-compliant security headers (CORS, CSP, nosniff, Referrer Policies) and IP-based API rate limiting.

---

## 📦 Run Locally

### Prerequisites
* Node.js (v18 or higher recommended)
* A Gemini API Key from Google AI Studio

### Installation Steps

1. **Clone the repository and navigate to the project directory:**
   ```bash
   cd Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment credentials:**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *The Express server and Vite HMR middleware will run on [http://localhost:3000](http://localhost:3000).*

5. **Verify Production Bundling:**
   To test compile the application and bundle optimized assets:
   ```bash
   npm run build
   ```
   *Production bundles are saved to `dist/`, and the server automatically starts in production mode.*
