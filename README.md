# RaviOS - Cosmic Full-Stack Portfolio & Telemetry Cockpit

Welcome to **RaviOS**, an advanced engineering portfolio and live status deck representing **Ravi Ranjan Singh**, a Full Stack Engineer, AI Developer, Cybersecurity Researcher, and Cloud Networks Architect. Built to simulate a production-grade system control center, this application showcases real-time telemetry, mock penetration testing nodes, classification models, and interactive project catalogs.

---

## 🚀 Key Modules & Cockpit Tab Systems

### 1. Unified System Dashboard
- **Concentric HUD Radar Constellation**: Dynamically visualizes data packet telemetry traversing paths. Features reactive mouseover acceleration that increases speeds from a resting state (2.5s) to high-speed propagation (0.8s).
- **Interactive Orbit Satellites**: Direct link nodes acting as trigger selectors for core sub-panels with glowing neon glassmorphism effects.
- **Live Telemetry & Neural Monitor**: Simulates real-time deep learning model training (XGBoost classifiers) with an animated gradient loader alongside Cisco network diagnostics (cost matrices, system temperatures, and throughput logs).
- **System Activity Terminal**: A continuous console printing simulated kernel statuses and handshake checks.

### 2. Project Universe & Spec Compiler
- **Modular Filtering**: Interactive sorting mechanism grouping deployed systems and domain blueprints across 9 core engineering industries.
- **AI Systems Architect Spec Compiler**: Powered by the high-thinking Gemini models, allowing users to select any project and compile a complete technical proposal covering schemas, security compliance vectors, and DevOps cycles.
- **Staggered Animations**: Smooth Framer Motion spring-based slide entries and viewport transitions.

### 3. Cybersecurity & Network Topology
- **Interactive Routing Topology**: Plotted Cisco router, firewall, Catalyst switch, and Postgres server nodes over SVG network cabling. Supports custom ICMP ping commands and logs real-time traverse status.
- **SIEM Threat Mitigator Feed**: Simulated live SIEM feed auditing traffic logs, severity states, and firewall sanitization vectors.
- **MITRE ATT&CK Mitigation Matrix**: Interactive mapping displaying OWASP Top 10 defenses, cross-referenced with accredited CompTIA CySA+ configurations.

### 4. Data Science & Classification
- **Interactive ROC Curve Simulator**: Plotted true positive/false positive rate curves with adaptive threshold range sliders. Allows visitors to dynamically inspect classifier biases and AUC metrics.

### 5. Interactive Journey Timeline
- **Milestone Tracker**: Staggered milestone progression showing Cisco Academy pathways and B.Tech CSE milestones.
- **ATS Resume Parser**: Direct ATS-friendly PDF profiler with built-in copyable environment sub-configurations.

---

## 🛠️ Technology Stack & Architecture

- **Frontend Core**: React 19, TypeScript, Vanilla CSS (Premium Glassmorphism & Cyberpunk style tokens).
- **Motion & Transitions**: Framer Motion (`motion/react`) leveraging custom physical spring-based stiffness and AnimatePresence layouts.
- **Backend Services**: Node.js + Express.js API proxying client requests securely.
- **LLM Integration**: Google Gemini API client (`@google/genai`) utilising `gemini-3.5-flash` for chat dialogs and `gemini-3.1-pro-preview` with high thinking levels for system architectures.
- **Security Gating**: OWASP-compliant security headers (CORS, CSP, nosniff, Referrer Policies) and IP-based API rate limiting.

---

## 📦 Run Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- A Gemini API Key from Google AI Studio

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
   Create a `.env` file in the root directory (or update the existing `.env` file):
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
   *Production bundles are saved to `dist/`, and the server automatically starts in production mode when executing from the distribution build.*
