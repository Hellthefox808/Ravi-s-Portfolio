import test from "node:test";
import assert from "node:assert/strict";
import { getCategoryColors } from "../src/constants.ts";
import {
  CERTIFICATIONS_DATA,
  EXPERIENCE_DATA,
  PLANETS_DATA,
  PORTFOLIO_METRICS,
  PROJECTS_DATA,
  RECOGNITION_AND_VOLUNTEERING,
  TIMELINE_MILESTONES,
} from "../src/data.ts";
import {
  escapeHtml,
  getMockResponse,
  getMockSpec,
  sanitizeChatHistory,
  validateContactPayload,
} from "../server/core.js";
import {
  chunkTextForSpeech,
  cleanTextForSpeech,
  formatSpeechError,
  formatTtsError,
  pickPreferredVoice,
} from "../src/utils/voiceEngine.ts";

test("getCategoryColors returns restrained navy/white styling tokens", () => {
  assert.ok(getCategoryColors("AI").border.includes("sky-300"));
  assert.ok(getCategoryColors("Cybersecurity").badge.includes("blue-200"));
  assert.ok(getCategoryColors("Data Science").badge.includes("indigo-200"));
  assert.ok(getCategoryColors("Utilities").border.includes("white/10"));
});

test("escapeHtml neutralizes HTML injection characters", () => {
  assert.equal(
    escapeHtml(`<script>alert("x&y'z")</script>`),
    "&lt;script&gt;alert(&quot;x&amp;y&#039;z&quot;)&lt;/script&gt;"
  );
});

test("validateContactPayload enforces required fields, email format, and honeypot", () => {
  const valid = validateContactPayload({
    name: "Jane Doe",
    email: "jane@example.com",
    subject: "Role inquiry",
    message: "Hello Ravi, would love to discuss an engineering internship.",
    website: "",
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.email, "jane@example.com");

  assert.equal(validateContactPayload({ name: "A", email: "bad", subject: "Hi", message: "short" }).ok, false);
  assert.equal(
    validateContactPayload({
      name: "Jane Doe",
      email: "not-an-email",
      subject: "Valid subject",
      message: "Valid message longer than ten chars.",
    }).ok,
    false
  );
  const bot = validateContactPayload({
    name: "Spammer",
    email: "bot@example.com",
    subject: "Hello",
    message: "Buy things now please.",
    website: "https://spam.example",
  });
  assert.equal(bot.ok, false);
  assert.equal(bot.honeypot, true);
});

test("mock responses and spec templates stay accurate and grounded", () => {
  assert.ok(getMockResponse("Tell me about ShiVi").includes("disaster response"));
  assert.ok(getMockResponse("Explain ShiVi").includes("disaster response"));
  assert.ok(getMockResponse("Explain ShiVi AI").includes("Ol Chiki"));
  assert.ok(getMockResponse("What is NCC-CMAS?").includes("19 Jharkhand Battalion NCC"));
  assert.ok(getMockResponse("Review Cisco certs").includes("SDSI"));
  assert.ok(getMockResponse("Ravi ki education batao").includes("L. A. Garden High School"));
  assert.ok(getMockResponse("रवि की एजुकेशन बताओ").includes("L. A. Garden High School"));
  assert.ok(getMockResponse("रवि का अनुभव बताओ").includes("PravRaha"));
  assert.ok(getMockResponse("शिवी प्रोजेक्ट").includes("disaster response"));
  assert.ok(getMockResponse("Tell me about Swachh Bharat volunteering").includes("626 members"));
  assert.ok(getMockResponse("How do I contact Ravi?").includes("raviranjansingh601520@gmail.com"));
  assert.ok(getMockSpec("Demo App", "Expert", "A resilient offline queue.").includes("Demo App"));
});

test("sanitizeChatHistory strips leading model turns and merges consecutive roles", () => {
  const cleaned = sanitizeChatHistory([
    { role: "assistant", content: "Welcome to RaviOS." },
    { role: "user", content: "Hello" },
    { role: "user", content: "Explain ShiVi" },
    { role: "model", content: "ShiVi is an offline platform." },
    { role: "user", content: "Trailing turn to drop" },
  ]);
  assert.equal(cleaned.length, 2);
  assert.equal(cleaned[0]?.role, "user");
  assert.ok(cleaned[0]?.parts[0]?.text.includes("Explain ShiVi"));
  assert.equal(cleaned[1]?.role, "model");
});

test("voice helpers strip URLs/Markdown and chunk long text below Chrome limit", () => {
  const raw =
    "**ShiVi** — offline platform. See https://github.com/Hellthefox808/ShiVi for details. " +
    "Sentence two provides additional architecture notes with local SQLite outbox sync queues. " +
    "Sentence three covers idempotent peer mesh synchronization under intermittent emergency bandwidth. " +
    "Sentence four wraps up verification and safety controls clearly.";
  const cleaned = cleanTextForSpeech(raw);
  assert.ok(!cleaned.includes("https://"));
  assert.ok(!cleaned.includes("**"));

  const chunks = chunkTextForSpeech(raw, 175);
  assert.ok(chunks.length >= 2);
  for (const chunk of chunks) {
    assert.ok(chunk.length <= 175, `Chunk exceeded 175 chars: ${chunk.length}`);
  }

  assert.ok((formatSpeechError("no-speech") ?? "").includes("Didn't catch"));
  assert.ok((formatSpeechError("not-allowed") ?? "").includes("Microphone permission"));
  assert.equal(formatTtsError("interrupted"), null);
  assert.ok((formatTtsError("network") ?? "").includes("local OS voice"));

  const hindiChunks = chunkTextForSpeech("पहला वाक्य। दूसरा वाक्य। तीसरा वाक्य।", 20);
  assert.ok(hindiChunks.length >= 2);

  const pickedLocal = pickPreferredVoice(
    [
      { name: "Google English India", lang: "en-IN", localService: false },
      { name: "Microsoft Heera - English (India)", lang: "en-IN", localService: true },
    ],
    "en-IN"
  );
  assert.equal(pickedLocal?.name, "Microsoft Heera - English (India)");

  const pickedIndianFallback = pickPreferredVoice(
    [
      { name: "Microsoft David - English (United States)", lang: "en-US", localService: true },
      { name: "Microsoft Ravi - English (India)", lang: "en-IN", localService: true },
    ],
    "hi-IN"
  );
  assert.equal(pickedIndianFallback?.name, "Microsoft Ravi - English (India)");
});

test("portfolio data invariants stay truthful and derived", () => {
  assert.equal(PORTFOLIO_METRICS.projects, PROJECTS_DATA.length);
  assert.equal(PORTFOLIO_METRICS.verifiedCredentials, CERTIFICATIONS_DATA.length);
  assert.equal(PORTFOLIO_METRICS.experienceRoles, EXPERIENCE_DATA.length);
  assert.equal(EXPERIENCE_DATA.length, 6);
  assert.ok(TIMELINE_MILESTONES.some((m) => m.title.includes("L. A. Garden High School")));
  assert.ok(RECOGNITION_AND_VOLUNTEERING.some((r) => r.title.includes("Best Cadet Award")));

  // Verify no fake placeholder GitHub accounts remain
  for (const skill of PLANETS_DATA) {
    for (const repo of skill.repositories) {
      assert.ok(repo.startsWith("Hellthefox808/"), `Unexpected repo owner: ${repo}`);
    }
  }
  const uniqueProjectIds = new Set(PROJECTS_DATA.map((p) => p.id));
  assert.equal(uniqueProjectIds.size, PROJECTS_DATA.length);
});
