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
  validateContactPayload,
} from "../server/core.js";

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
  assert.ok(getMockSpec("Demo App", "Expert", "A resilient offline queue.").includes("Demo App"));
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
