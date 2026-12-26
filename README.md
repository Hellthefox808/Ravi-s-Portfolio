# RaviOS — Ravi Ranjan Singh Engineering Portfolio

![RaviOS Banner](./public/ravios_banner.png)

Interactive engineering portfolio for **Ravi Ranjan Singh** (`Hellthefox808`) — B.Tech Computer Science & Engineering student (Data Science & Cloud Computing) at Sarala Birla University, Ranchi, India.

Built as a unified merge of two local RaviOS iterations, retaining every working feature, cleaning up dead code and unverified claims, refining the visual system to a restrained **navy, black, white, and frosted glass** aesthetic, and hardening accessibility, error recovery, security headers, and automated tests.

---

## Features

- **Overview & Orbital Constellation:** Profile card with subtle 3D tilt, natural engineering bio, primary CTAs (`Ask Ravi AI`, `View Projects`, `Resume PDF`), responsive orbital navigation hub, and metrics derived directly from portfolio data.
- **Project Universe (20 Core Projects + Blueprint Index):** Toggle between grid and carousel layouts, switch between **Midnight Glass** and **Editorial Light** card themes, filter by domain, inspect architecture flows, and compile Markdown technical specifications.
- **Networking & Security Lab:** Three integrated modules:
  1. **Topology & SOC:** Interactive OSPF/VLAN SVG packet tracer, simulated SIEM event feed (pause/resume + severity filter), and OWASP Top 10 baseline matrix.
  2. **Cisco IOS CLI Lab:** Simulated terminal (`help`, `ping`, `show ip route`, `show vlan brief`, `show access-lists`, `clear`) and copyable device config templates.
  3. **Security Blueprints:** Searchable reference architectures, toggleable module checklists, and simulated audit walkthrough.
- **Data Science Simulator:** Responsive interactive ROC curve evaluating `FPR = (1 - t)²` and `TPR = 1 - t²` (exact AUC `5/6 ≈ 0.833`, peak Youden's J = `0.500` at `τ = 0.50`), live confusion matrix (`N = 1,000` synthetic cohort), Precision/Recall/Specificity/F1 metrics, and example feature weights.
- **Skills Matrix & Blueprint Catalog:** Switch between the truthful core Skills Matrix (Grid & SVG Radar linked to `Hellthefox808` repositories) and the 4-tab Blueprint Catalog (Idea Catalog, Tech Stacks, Selection Matrix, Grading Criteria + Spec Compiler).
- **Experience, Timeline & ATS Resume:** Unified academic/career timeline (2011–2027), internship cards with copyable code snippets, and a print-ready 1-page ATS resume via `window.print()`.
- **Verified Certifications:** 9 AWS, Cisco, and Python Institute credentials with recorded credential IDs, copy support, and LinkedIn links.
- **Ravi AI Assistant:** SSE-streaming chat panel with Markdown rendering, retry on error, draft preservation, optional Web Speech voice input/output, search, pinning, export to `.txt`, and honest offline fallback when no Gemini API key is configured.
- **Contact Form:** Client and server validation, honeypot spam guard, duplicate-submit protection, timeout handling, draft preservation, and an explicit `mailto:` fallback when `CONTACT_WEBHOOK_URL` is not configured.
- **3D Starfield & Motion Discipline:** Adaptive Three.js background (`11k` mobile / `22k` desktop particles) with `prefers-reduced-motion` static mode, `visibilitychange` pause, WebGL context-loss CSS fallback, and full resource disposal.

---

## Selected Projects

| Project | Focus | Repository |
| :--- | :--- | :--- |
| **ShiVi** | Offline-first disaster coordination platform (Dart/Flutter, SQLite/Drift, mesh sync) | [Hellthefox808/ShiVi](https://github.com/Hellthefox808/ShiVi) |
| **NCC-CMAS** | Digital cadet command & attendance platform (React 19, Express, Supabase, Redis, Socket.IO) | [Hellthefox808/NCC-CRM-V1.0](https://github.com/Hellthefox808/NCC-CRM-V1.0) |
| **ShiVi AI** | Offline-first MTB-MLE multilingual education app (Kotlin, Jetpack Compose, Room DB, Gemini API) | [Hellthefox808/ShiVi-AI-Offline-First-Multilingual-Education-Platform](https://github.com/Hellthefox808/ShiVi-AI-Offline-First-Multilingual-Education-Platform) |
| **BioTrack 4D** | Cell kinematics & trajectory analysis (React 19, Three.js, Python, OpenCV) | [Hellthefox808/Cell-Movement-Reading](https://github.com/Hellthefox808/Cell-Movement-Reading) |
| **Real Estate Valuation Engine** | Macroeconomic FRED indicators + LightGBM/XGBoost + Folium maps | [Hellthefox808/Real-estate-price-prediction](https://github.com/Hellthefox808/Real-estate-price-prediction) |
| **PravRaha-GTM-SaaS** | B2B AI RevOps & schema-validated workflow automation | [Hellthefox808/PravRaha-GTM-SaaS](https://github.com/Hellthefox808/PravRaha-GTM-SaaS) |

---

## Technology Stack

- **Frontend:** React 19, TypeScript 5.8 (`strict`), Vite 6, Tailwind CSS 4, Motion (`motion/react`), Three.js, Lucide React
- **Backend / Serverless:** Express 4, `@google/genai`, `dotenv`, shared `server/core.ts` mounted by both `server.ts` (Node) and `api/index.ts` (Vercel)
- **Testing:** Node built-in test runner (`node:test`) executed via `tsx`

---

## Architecture & Folder Structure

```text
Portfolio/
├── api/
│   └── index.ts                  # Vercel serverless Express entry point
├── docs/
│   └── architecture_spec.md      # API routes, security baseline & schema notes
├── prisma/
│   └── schema.prisma             # Optional PostgreSQL schema blueprint
├── public/
│   └── ravios_banner.png         # Static Open Graph / Twitter banner image
├── server/
│   └── core.ts                   # Shared Express app, security headers, rate limits & routes
├── src/
│   ├── components/
│   │   ├── AiChatPanel.tsx       # Streaming AI assistant, TTS/STT, search, pin, export
│   │   ├── AiSpecModal.tsx       # Abortable AI specification compiler modal
│   │   ├── CertificatesSection.tsx
│   │   ├── ContactSection.tsx    # Validated contact form with mailto fallback
│   │   ├── CustomCursor.tsx
│   │   ├── DashboardTab.tsx      # Hero, profile card, orbital hub, derived metrics
│   │   ├── DataScienceTab.tsx    # Responsive ROC / Youden / confusion matrix simulator
│   │   ├── ErrorBoundary.tsx     # Section-scoped error recovery UI
│   │   ├── FooterSection.tsx     # Normal-flow footer + LocationMapModal trigger
│   │   ├── HeaderNav.tsx         # Fixed glass header + accessible mobile menu drawer
│   │   ├── LocationMapModal.tsx  # Interactive Ranchi map modal with focus trap
│   │   ├── Magnetic.tsx
│   │   ├── MarkdownContent.tsx   # Shared XSS-safe Markdown renderer
│   │   ├── NetSecHub.tsx         # Unified Topology/SOC + IOS CLI + Blueprints tabs
│   │   ├── NetworkPanel.tsx      # Cisco IOS CLI simulator & config viewer
│   │   ├── ParticleBackground.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectsTab.tsx
│   │   ├── SecurityBlueprintsPanel.tsx
│   │   ├── SecurityTab.tsx
│   │   ├── SkillHubPanel.tsx     # Skills Matrix (Grid/Radar) + Blueprint Catalog
│   │   ├── TiltCard.tsx
│   │   └── TimelineTab.tsx       # Timeline, experience & print-only 1-page ATS resume
│   ├── App.tsx                   # Scroll-spy layout, AbortController SSE chat handler
│   ├── blueprintsData.ts
│   ├── constants.ts              # Shared helpers, OWASP matrix & ROC math
│   ├── data.ts                   # Single source of truth for projects, certs, experience
│   ├── index.css                 # Navy/black/white theme, reduced-motion & print rules
│   ├── main.tsx
│   ├── skillHubData.ts
│   └── types.ts
├── tests/
│   ├── server.test.ts            # API validation, headers, SSE, contact & rate limits
│   └── utils.test.ts             # ROC math, escaping, payload validation & data checks
├── .env.example
├── .gitignore
├── .vercelignore
├── index.html
├── metadata.json
├── package.json
├── server.ts                     # Local dev (Vite middleware) & standalone Node entry
├── tsconfig.json
├── vercel.json                   # Vercel SPA rewrites, /api routing & HTTP headers
└── vite.config.ts
```

---

## Installation & Configuration

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` from the template (never commit `.env`):**
   ```bash
   cp .env.example .env
   ```

   Environment variables:

   | Variable | Required | Description |
   | :--- | :--- | :--- |
   | `PORT` | No | Local server port (defaults to `3000`). |
   | `GEMINI_API_KEY` | No | Enables live Gemini responses for `/api/chat` and `/api/generate-spec`. Falls back cleanly to local portfolio replies when unset or unavailable. |
   | `GEMINI_CHAT_MODEL` | No | Optional model override for chat requests. |
   | `GEMINI_SPEC_MODEL` | No | Optional model override for specification compilation. |
   | `CONTACT_WEBHOOK_URL` | No | Optional HTTPS relay (e.g., Formspree) for `POST /api/contact`. When unset, the endpoint returns `503` with a `mailto:` fallback. |

3. **Run in development:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

---

## Testing & Verification

```bash
npm run lint     # Strict TypeScript check (tsc --noEmit)
npm test         # Offline unit & HTTP integration tests
npm run build    # Vite client bundle + esbuild server bundle
npm run start    # Serve production dist/ via dist/server.mjs
```

### Troubleshooting

- **Port already in use:** `server.ts` automatically retries `PORT + 1`, or set `PORT=3005`.
- **AI responses show “Offline knowledge base”:** `GEMINI_API_KEY` is missing, placeholder, or the upstream Gemini quota/network returned an error. Check `GET /api/health` (`aiConfigured`).
- **Contact form shows “Send via Email App”:** `CONTACT_WEBHOOK_URL` is not configured or unreachable; your typed draft is preserved.
- **Map preview blocked or offline:** Open Ranchi directly via the `Open Maps` button inside the modal.
- **3D background looks static:** Either `prefers-reduced-motion: reduce` is enabled in your OS/browser, or WebGL is unavailable (CSS starfield fallback activates automatically).

---

## Deployment & Rollback (Vercel)

`vercel.json` is pre-configured for Vite static output (`dist/`), serverless Express routing (`/api/(.*)` → `/api/index`), SPA rewrites, and HTTP security headers. `.vercelignore` excludes `.env*`, tests, logs, docs, and local IDE folders.

### Deploy

```bash
vercel login
vercel link
vercel --prod
```

Configure optional server secrets in **Vercel Project Settings → Environment Variables** (`GEMINI_API_KEY`, `CONTACT_WEBHOOK_URL`).

### Verify

- Check `https://<your-domain>/api/health` returns `200` with `"status": "healthy"`.
- Verify `/ravios_banner.png`, navigation scrolling, project modals, contact form fallback, and Print-to-PDF resume.

### Rollback

```bash
vercel ls
vercel rollback <previous-deployment-url>
```

Or promote the previous immutable deployment in **Vercel Dashboard → Deployments → Promote to Production**.

### Production URL

- **Live Portfolio:** https://ravi-s-portfolio-two.vercel.app/ *(verified HTTP `200` on `/`, `/projects`, `/ravios_banner.png`, `/api/health`, `/api/chat`, and `/api/generate-spec`)*
