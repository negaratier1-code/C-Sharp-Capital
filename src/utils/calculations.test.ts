import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateWealthGapSeries,
  computeRationalityIndex,
  evaluateDiagnostic,
  hashLicenseKey,
  hasTierAccess,
  isValidWhopUniqueKeyFormat,
  maskLicenseKey,
  runMacroStressTest,
  scoreDecisionProcess,
  verifyLicenseKey,
} from "./calculations";
import { DIAGNOSTIC_QUESTIONS } from "../data/diagnosticQuestions";
import { MENTAL_MODELS } from "../data/mentalModels";
import { RESEARCH_BRIEFS } from "../data/researchBriefs";
import { DecisionLedgerEntry, StressTestInputs } from "../types/finance";
import { APP_CONFIG } from "../config/appConfig";
import { verifyOwnerAccessKey } from "./ownerAccess";

test("calculateWealthGapSeries computes zero gap when drags are 0%", () => {
  const series = calculateWealthGapSeries({
    initialCapital: 100000,
    monthlyContribution: 1000,
    horizonYears: 10,
    grossAnnualReturnPct: 8,
    behavioralTimingDragPct: 0,
    feeAndTaxLeakagePct: 0,
    inflationPct: 2.5,
  });

  assert.equal(series.length, 11);
  const last = series[series.length - 1];
  assert.equal(last.cumulativeGap, 0);
  assert.equal(last.rationalNominal, last.biasedNominal);
  assert.ok(last.rationalNominal > last.rationalReal);
});

test("calculateWealthGapSeries produces positive compounding gap under behavioral drag", () => {
  const series = calculateWealthGapSeries({
    initialCapital: 50000,
    monthlyContribution: 500,
    horizonYears: 20,
    grossAnnualReturnPct: 9,
    behavioralTimingDragPct: 2.5,
    feeAndTaxLeakagePct: 1.0,
    inflationPct: 2.5,
  });

  const yr20 = series[20];
  assert.ok(yr20.rationalNominal > yr20.biasedNominal);
  assert.equal(yr20.cumulativeGap, yr20.rationalNominal - yr20.biasedNominal);
  assert.ok(yr20.cumulativeGap > 100000);
});

test("evaluateDiagnostic scores disciplined vs biased answers accurately", () => {
  const disciplinedAnswers: Record<string, string> = {};
  const biasedAnswers: Record<string, string> = {};

  for (const q of DIAGNOSTIC_QUESTIONS) {
    const sorted = [...q.options].sort(
      (a, b) => b.rationalityScore - a.rationalityScore
    );
    disciplinedAnswers[q.id] = sorted[0].id;
    biasedAnswers[q.id] = sorted[sorted.length - 1].id;
  }

  const highResult = evaluateDiagnostic(disciplinedAnswers, "2026-01-01T00:00:00.000Z");
  const lowResult = evaluateDiagnostic(biasedAnswers, "2026-01-01T00:00:00.000Z");

  assert.ok(highResult.overallScore >= 90);
  assert.ok(lowResult.overallScore <= 25);
  assert.equal(highResult.axes.length, 4);
});

test("runMacroStressTest detects runway compression under systemic credit crunch", () => {
  const baseInputs: StressTestInputs = {
    liquidCash: 22000,
    riskPortfolioValue: 30000,
    monthlyGrossIncome: 8200,
    monthlyEssentialBurn: 6500,
    floatingDebtBalance: 40000,
    currentDebtAprPct: 7.5,
    regimeId: "baseline_expansion",
  };

  const baseline = runMacroStressTest(baseInputs);
  const crunch = runMacroStressTest({
    ...baseInputs,
    regimeId: "credit_crunch_tail",
  });

  assert.equal(baseline.riskClassification, "ROBUST");
  assert.ok(crunch.stressedMonthlyIncome < baseline.stressedMonthlyIncome);
  assert.ok(crunch.stressedPortfolioValue < baseline.stressedPortfolioValue);
  assert.ok(crunch.runwayMonths < baseline.runwayMonths);
  assert.ok(crunch.zeroIncomeRunwayMonths < baseline.zeroIncomeRunwayMonths);
});

test("scoreDecisionProcess rewards falsification triggers and penalizes FOMO", () => {
  const calmScore = scoreDecisionProcess({
    thesis: "Acquire short-duration T-bill ladder to match 18-month tax liability.",
    falsificationTrigger: "Real yields turn negative below -1.5% on 2Y TIPS.",
    preMortemScenario: "Unexpected inflation spike forces early liquidation for working capital.",
    baseRateSuccessPct: 75,
    emotionalState: "CALM_ANALYTICAL",
  });

  const fomoScore = scoreDecisionProcess({
    thesis: "Buy momentum.",
    falsificationTrigger: "None",
    preMortemScenario: "Maybe drops",
    baseRateSuccessPct: 95,
    emotionalState: "FOMO_URGENCY",
  });

  assert.ok(calmScore >= 85);
  assert.ok(fomoScore < 45);
});

test("computeRationalityIndex blends diagnostic and decision ledger discipline", () => {
  const sampleLedger: DecisionLedgerEntry[] = [
    {
      id: "dec-1",
      createdAt: "2026-02-01T12:00:00Z",
      title: "Size down equity beta",
      assetOrDomain: "Public Equities",
      capitalAtRisk: 25000,
      expectedValuePct: 8,
      baseRateSuccessPct: 65,
      thesis: "Valuation multiple expansion exceeds historical 90th percentile.",
      falsificationTrigger: "Forward real earnings yield rises above 6.5%.",
      preMortemScenario: "Liquidity melt-up continues another 18 months.",
      emotionalState: "CALM_ANALYTICAL",
      processDisciplineScore: 92,
      status: "OPEN",
    },
  ];

  const index = computeRationalityIndex(
    {
      completedAt: "2026-02-01T10:00:00Z",
      answers: {},
      overallScore: 80,
      axes: [],
      primaryVulnerability: "lossAversion",
    },
    sampleLedger
  );

  assert.equal(index, Math.round(80 * 0.55 + 92 * 0.45));
});

test("APP_CONFIG exposes production Whop pricing with zero demo keys", () => {
  assert.equal(APP_CONFIG.proOneTimePrice, "$26.99");
  assert.equal(APP_CONFIG.labSubscriptionPrice, "$7.99/mo");
  assert.equal("demoProKey" in APP_CONFIG, false);
  assert.equal("demoLabKey" in APP_CONFIG, false);
});

test("verifyLicenseKey enforces Whop unique key structure, rejects weak/demo keys, and masks stored key", async () => {
  const validKeys = [
    "WHOP-8F3K-29M1-9X2A",
    "whop_9k2m_7p4x_3b8n",
    "550e8400-e29b-41d4-a716-446655440000",
    "K9M2P7X4Q8R1",
  ];
  for (const key of validKeys) {
    assert.equal(isValidWhopUniqueKeyFormat(key), true, `Expected valid: ${key}`);
  }

  const invalidKeys = [
    "",
    "SHORT-123",
    "123456789012",
    "abcdefghijkl",
    "password1234",
    "testkey12345",
    "demokey12345",
    "AAAAAAAAAAAA",
    "A1A1A1A1A1A1",
    "CSHARP-PRO-2026",
    "CSHARP-LAB-2026",
    "WHOP-KEY-INVALID!",
  ];
  for (const bad of invalidKeys) {
    assert.equal(isValidWhopUniqueKeyFormat(bad), false, `Expected invalid: ${bad}`);
  }

  const proRes = await verifyLicenseKey("WHOP-8F3K-29M1-9X2A", "PRO");
  assert.equal(proRes.valid, true);
  assert.equal(proRes.tier, "PRO");
  assert.equal(proRes.messageCode, "proLocal");
  assert.equal(proRes.maskedKey, "WHOP-****-9X2A");
  assert.ok(proRes.rawKeyHash && proRes.rawKeyHash.startsWith("fnv_"));

  const labRes = await verifyLicenseKey("550e8400-e29b-41d4-a716-446655440000", "LAB");
  assert.equal(labRes.valid, true);
  assert.equal(labRes.tier, "LAB");
  assert.equal(labRes.messageCode, "labLocal");
  assert.equal(maskLicenseKey("WHOP-8F3K-29M1-9X2A"), "WHOP-****-9X2A");
  assert.equal(hashLicenseKey("WHOP-8F3K-29M1-9X2A"), proRes.rawKeyHash);

  const rejected = await verifyLicenseKey("testkey12345", "LAB");
  assert.equal(rejected.valid, false);
  assert.equal(rejected.tier, "FREE");
  assert.equal(rejected.maskedKey, null);
  assert.equal(rejected.rawKeyHash, null);

  assert.equal(hasTierAccess("FREE", "FREE"), true);
  assert.equal(hasTierAccess("FREE", "PRO"), false);
  assert.equal(hasTierAccess("FREE", "LAB"), false);
  assert.equal(hasTierAccess("PRO", "PRO"), true);
  assert.equal(hasTierAccess("PRO", "LAB"), true);
  assert.equal(hasTierAccess("LAB", "PRO"), true);
  assert.equal(hasTierAccess("LAB", "LAB"), true);

  for (const model of MENTAL_MODELS) {
    assert.equal(
      hasTierAccess("PRO", model.requiredTier),
      true,
      `PRO must unlock model ${model.id}`
    );
    assert.equal(
      hasTierAccess("LAB", model.requiredTier),
      true,
      `LAB must unlock model ${model.id}`
    );
  }
  for (const brief of RESEARCH_BRIEFS) {
    assert.equal(
      hasTierAccess("PRO", brief.requiredTier),
      true,
      `PRO must unlock brief ${brief.id}`
    );
    assert.equal(
      hasTierAccess("LAB", brief.requiredTier),
      true,
      `LAB must unlock brief ${brief.id}`
    );
  }
});

test("verifyLicenseKey delegates to Whop API v2 when whopApiKey is provided", async () => {
  const originalFetch = globalThis.fetch;
  let calledUrl = "";
  let calledAuth = "";
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calledUrl = String(input);
    const headers = init?.headers as Record<string, string> | undefined;
    calledAuth = headers?.Authorization ?? "";
    return {
      ok: true,
      json: async () => ({ valid: true, product_id: "prod_lab_999" }),
    } as Response;
  }) as typeof fetch;

  try {
    const res = await verifyLicenseKey("WHOP-LIVE-8A9B-4C2D", "PRO", {
      whopApiKey: "whop_secret_123",
      whopProProductId: "prod_pro_111",
      whopLabProductId: "prod_lab_999",
    });
    assert.equal(res.valid, true);
    assert.equal(res.tier, "LAB");
    assert.equal(res.messageCode, "serverVerified");
    assert.equal(
      calledUrl,
      "https://api.whop.com/api/v2/memberships/WHOP-LIVE-8A9B-4C2D/validate_license"
    );
    assert.equal(calledAuth, "Bearer whop_secret_123");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("verifyOwnerAccessKey rejects empty, dummy, and buyer license keys", () => {
  assert.equal(verifyOwnerAccessKey(""), false);
  assert.equal(verifyOwnerAccessKey("WHOP-8F3K-29M1-9X2A"), false);
  assert.equal(verifyOwnerAccessKey("wrong-passcode"), false);
});
