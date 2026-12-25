# RaviOS System Architecture Specification

## 1. Overview

RaviOS runs as a React 19 + TypeScript + Vite 6 single-page application paired with an Express 4 API gateway. The same Express application (`server/core.ts`) powers:

- **Local Development:** `server.ts` mounts Vite middleware alongside `/api/*`.
- **Standalone Node Production:** `server.ts` serves static assets from `dist/` plus `/api/*`.
- **Vercel Serverless Production:** `api/index.ts` exports the Express `app` directly; `vercel.json` routes `/api/*` to the serverless function and serves static assets from `dist/`.

## 2. API Endpoints

| Method | Path | Purpose | Rate Limit |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Liveness/telemetry probe (`aiConfigured`, `contactConfigured`, memory, uptime) | Exempt |
| `POST` | `/api/chat` | Portfolio Q&A assistant (supports JSON and SSE streaming, graceful offline fallback) | 15 req/min per IP |
| `POST` | `/api/generate-spec` | Project technical specification compiler (Markdown output, offline template fallback) | 15 req/min per IP |
| `POST` | `/api/contact` | Validated contact submission with HTTPS webhook relay or explicit `503 mailto` fallback | 5 req/min per IP |

## 3. Security Baseline

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(self), geolocation=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Strict-Transport-Security` (production HTTPS)
- Strict `Content-Security-Policy` allowing only required fonts, map iframe, GitHub avatar, and Unsplash preview images
- `64kb` JSON payload cap + malformed JSON `400` handler
- Per-IP sliding-window rate limiting with `Retry-After` and periodic `unref()` cleanup
- Zero secrets bundled into the client; `.env*` and tooling directories excluded via `.gitignore` and `.vercelignore`

## 4. Optional Persistence Schema

`prisma/schema.prisma` contains an optional PostgreSQL schema blueprint for future persistent storage (`Project`, `Skill`, `SecurityIncident`, `ChatSession`, `ChatMessage`). The current deployment intentionally runs statelessly without requiring a database.
