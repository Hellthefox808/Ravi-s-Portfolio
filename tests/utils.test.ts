import test from "node:test";
import assert from "node:assert/strict";
import {
  computeRocMetrics,
  computeTrapezoidalAuc,
  getCategoryColors,
  getRocPoint,
} from "../src/constants.ts";
import {
  CERTIFICATIONS_DATA,
  EXPERIENCE_DATA,
  PLANETS_DATA,
  PORTFOLIO_METRICS,
  PROJECTS_DATA,
} from "../src/data.ts";
import {
  escapeHtml,
  getMockResponse,
  getMockSpec,
  validateContactPayload,
} from "../server/core.ts";

test("getRocPoint and computeRocMetrics match exact analytic curve", () => {
  const low = getRocPoint(0);
  assert.equal(low.fpr, 1);
  assert.equal(low.tpr, 1);

  const high = getRocPoint(1);
  assert.equal(high.fpr, 0);
  assert.equal(high.tpr, 0);

  // Peak Youden's J = 2t(1 - t) occurs at t = 0.50 with J = 0.500
  const mid = computeRocMetrics(0.5);
  assert.equal(mid.fpr, 0.25);
  assert.equal(mid.tpr, 0.75);
  assert.equal(mid.youdenIndex, 0.5);
  assert.equal(mid.truePositives + mid.falseNegatives, 200);
  assert.equal(mid.falsePositives + mid.trueNegatives, 800);

  // Exact integral of (1 - t^2) d(fpr) over [0, 1] is 5/6 ≈ 0.833
  const auc = computeTrapezoidalAuc(200);
  assert.ok(Math.abs(auc - 0.833) < 0.005, `Expected AUC ~0.833, received ${auc}`);
});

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

  // Verify no fake placeholder GitHub accounts remain
  for (const skill of PLANETS_DATA) {
    for (const repo of skill.repositories) {
      assert.ok(repo.startsWith("Hellthefox808/"), `Unexpected repo owner: ${repo}`);
    }
  }
  const uniqueProjectIds = new Set(PROJECTS_DATA.map((p) => p.id));
  assert.equal(uniqueProjectIds.size, PROJECTS_DATA.length);
});
