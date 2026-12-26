import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";

process.env.NODE_ENV = "test";
delete process.env.GEMINI_API_KEY;
delete process.env.CONTACT_WEBHOOK_URL;

const { app, ipLimits, sweepIpLimits } = await import("../server/core.js");

test("sweepIpLimits removes expired entries and keeps active entries", () => {
  const now = 1_000_000;
  ipLimits.clear();
  ipLimits.set("ai:1.1.1.1", { count: 2, resetTime: now - 100 });
  ipLimits.set("ai:2.2.2.2", { count: 1, resetTime: now + 5000 });
  ipLimits.set("contact:3.3.3.3", { count: 5, resetTime: now - 1 });

  const evicted = sweepIpLimits(now);
  assert.equal(evicted, 2);
  assert.equal(ipLimits.size, 1);
  assert.ok(ipLimits.has("ai:2.2.2.2"));
  ipLimits.clear();
});

test("Express API routes, security headers, validation, and fallbacks", async (t) => {
  ipLimits.clear();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  t.after(() => {
    server.close();
    ipLimits.clear();
  });

  await t.test("GET /api/health returns telemetry and security headers", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("x-frame-options"), "DENY");
    assert.equal(res.headers.get("x-xss-protection"), null);
    assert.equal(res.headers.get("cross-origin-opener-policy"), "same-origin");
    assert.equal(res.headers.get("permissions-policy"), "camera=(), microphone=(self), geolocation=()");
    const csp = res.headers.get("content-security-policy") ?? "";
    assert.ok(csp.includes("frame-src 'self' https://maps.google.com https://www.google.com"));
    assert.ok(csp.includes("base-uri 'self'"));

    const data = (await res.json()) as { status: string; aiConfigured: boolean; contactConfigured: boolean };
    assert.equal(data.status, "healthy");
    assert.equal(data.aiConfigured, false);
    assert.equal(data.contactConfigured, false);
  });

  await t.test("Malformed JSON returns 400 without leaking stack traces", async () => {
    const res = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad json",
    });
    assert.equal(res.status, 400);
    const data = (await res.json()) as { error?: string };
    assert.ok(data.error?.includes("Malformed JSON"));
  });

  await t.test("POST /api/chat validates schema and serves offline JSON + SSE fallback", async () => {
    const badEmpty = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [] }),
    });
    assert.equal(badEmpty.status, 400);

    const badTooLong = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "x".repeat(1501) }] }),
    });
    assert.equal(badTooLong.status, 400);

    const okJson = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Explain ShiVi" }], stream: false }),
    });
    assert.equal(okJson.status, 200);
    const jsonData = (await okJson.json()) as { content: string; fallback: boolean };
    assert.equal(jsonData.fallback, true);
    assert.ok(jsonData.content.includes("ShiVi"));

    const okSse = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Explain NCC-CMAS" }], stream: true }),
    });
    assert.equal(okSse.status, 200);
    assert.ok((okSse.headers.get("content-type") ?? "").includes("text/event-stream"));
    const bodyText = await okSse.text();
    assert.ok(bodyText.includes("NCC-CMAS"));
    assert.ok(bodyText.includes("[DONE]"));
  });

  await t.test("POST /api/generate-spec validates inputs and returns offline template", async () => {
    const invalid = await fetch(`${baseUrl}/api/generate-spec`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "A", desc: "too short" }),
    });
    assert.equal(invalid.status, 400);

    const valid = await fetch(`${baseUrl}/api/generate-spec`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Offline Queue Gateway",
        desc: "Idempotent local-first synchronization service for field clients.",
        difficulty: "Expert",
      }),
    });
    assert.equal(valid.status, 200);
    const data = (await valid.json()) as { spec: string; fallback: boolean };
    assert.equal(data.fallback, true);
    assert.ok(data.spec.includes("Offline Queue Gateway"));
  });

  await t.test("POST /api/contact validates inputs and returns honest mailto fallback when unconfigured", async () => {
    const invalid = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "bad", subject: "x", message: "short" }),
    });
    assert.equal(invalid.status, 400);

    const unconfigured = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Recruiter",
        email: "recruiter@company.com",
        subject: "Internship Interview",
        message: "We would like to schedule an introductory engineering chat.",
      }),
    });
    assert.equal(unconfigured.status, 503);
    const data = (await unconfigured.json()) as { delivered: boolean; fallback: string };
    assert.equal(data.delivered, false);
    assert.equal(data.fallback, "mailto");
  });

  await t.test("Unknown API route returns 404 JSON", async () => {
    const res = await fetch(`${baseUrl}/api/does-not-exist`);
    assert.equal(res.status, 404);
  });

  await t.test("Rate limiter enforces 429 with Retry-After header", async () => {
    ipLimits.clear();
    let hit429 = false;
    let retryAfter = "";
    for (let i = 0; i < 18; i++) {
      const res = await fetch(`${baseUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: "hi" }], stream: false }),
      });
      if (res.status === 429) {
        hit429 = true;
        retryAfter = res.headers.get("retry-after") ?? "";
        break;
      }
    }
    assert.equal(hit429, true);
    assert.ok(Number(retryAfter) >= 1);
  });
});
