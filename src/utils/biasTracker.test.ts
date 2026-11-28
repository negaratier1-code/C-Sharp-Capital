import test from "node:test";
import assert from "node:assert/strict";
import type { CognitiveBiasTag, DecisionLedgerEntry } from "../types/finance";
import {
  COGNITIVE_BIAS_CATALOG,
  computeBiasAnalytics,
  normalizeCognitiveBiases,
  toggleCognitiveBias,
} from "./biasTracker";

function makeEntry(
  overrides: Partial<DecisionLedgerEntry>
): DecisionLedgerEntry {
  return {
    id: "dec-1",
    createdAt: "2026-10-01T10:00:00.000Z",
    title: "Test Entry",
    assetOrDomain: "Equities",
    capitalAtRisk: 10000,
    expectedValuePct: 8,
    baseRateSuccessPct: 60,
    thesis: "Disciplined allocation thesis with clear sizing limits.",
    falsificationTrigger: "Trigger breaks below 200-day support.",
    preMortemScenario: "Macro liquidity shock compresses valuation.",
    emotionalState: "CALM_ANALYTICAL",
    processDisciplineScore: 80,
    status: "OPEN",
    ...overrides,
  };
}

test("normalizeCognitiveBiases deduplicates, drops invalid values, and sorts by catalog", () => {
  const normalized = normalizeCognitiveBiases([
    "LOSS_AVERSION",
    "INVALID_BIAS",
    "CONFIRMATION_BIAS",
    "LOSS_AVERSION",
    123,
  ]);
  assert.deepEqual(normalized, ["CONFIRMATION_BIAS", "LOSS_AVERSION"]);
  assert.deepEqual(normalizeCognitiveBiases(undefined), []);
});

test("toggleCognitiveBias adds and removes tags cleanly without mutation", () => {
  const initial: CognitiveBiasTag[] = ["ANCHORING"];
  const added = toggleCognitiveBias(initial, "CONFIRMATION_BIAS");
  assert.deepEqual(initial, ["ANCHORING"]);
  assert.deepEqual(added, ["CONFIRMATION_BIAS", "ANCHORING"]);

  const removed = toggleCognitiveBias(added, "ANCHORING");
  assert.deepEqual(removed, ["CONFIRMATION_BIAS"]);
});

test("computeBiasAnalytics computes empty summary safely", () => {
  const summary = computeBiasAnalytics([]);
  assert.equal(summary.totalEntries, 0);
  assert.equal(summary.taggedEntriesCount, 0);
  assert.equal(summary.totalTagInstances, 0);
  assert.equal(summary.avgBiasesPerEntry, 0);
  assert.equal(summary.dominantBias, null);
  assert.equal(summary.stats.length, COGNITIVE_BIAS_CATALOG.length);
  assert.equal(summary.timeline.length, 0);
});

test("computeBiasAnalytics aggregates frequencies, falsification rates, and chronological timeline", () => {
  const entries: DecisionLedgerEntry[] = [
    makeEntry({
      id: "dec-late",
      createdAt: "2026-11-20T09:00:00.000Z",
      title: "Late Entry",
      capitalAtRisk: 30000,
      processDisciplineScore: 90,
      status: "VALIDATED",
      cognitiveBiases: ["CONFIRMATION_BIAS"],
    }),
    makeEntry({
      id: "dec-mid",
      createdAt: "2026-11-05T09:00:00.000Z",
      title: "Mid Entry",
      capitalAtRisk: 15000,
      processDisciplineScore: 50,
      status: "FALSIFIED",
      cognitiveBiases: ["CONFIRMATION_BIAS", "LOSS_AVERSION"],
    }),
    makeEntry({
      id: "dec-early",
      createdAt: "2026-10-10T09:00:00.000Z",
      title: "Early Entry",
      capitalAtRisk: 20000,
      processDisciplineScore: 60,
      status: "FALSIFIED",
      cognitiveBiases: ["LOSS_AVERSION", "OVERCONFIDENCE"],
    }),
    makeEntry({
      id: "dec-untagged",
      createdAt: "2026-11-25T09:00:00.000Z",
      title: "Untagged Entry",
      capitalAtRisk: 5000,
      processDisciplineScore: 88,
      status: "OPEN",
      cognitiveBiases: [],
    }),
  ];

  const summary = computeBiasAnalytics(entries);

  assert.equal(summary.totalEntries, 4);
  assert.equal(summary.taggedEntriesCount, 3);
  assert.equal(summary.totalTagInstances, 5);
  assert.equal(summary.avgBiasesPerEntry, 1.3);

  // CONFIRMATION_BIAS has count 2 and $45k capital vs LOSS_AVERSION count 2 and $35k
  assert.equal(summary.dominantBias, "CONFIRMATION_BIAS");

  const confStat = summary.stats.find((s) => s.bias === "CONFIRMATION_BIAS")!;
  assert.equal(confStat.count, 2);
  assert.equal(confStat.sharePct, 50);
  assert.equal(confStat.capitalExposed, 45000);
  assert.equal(confStat.avgDiscipline, 70);
  assert.equal(confStat.falsifiedCount, 1);
  assert.equal(confStat.falsifiedRatePct, 50);

  const lossStat = summary.stats.find((s) => s.bias === "LOSS_AVERSION")!;
  assert.equal(lossStat.count, 2);
  assert.equal(lossStat.falsifiedRatePct, 100);

  // Timeline must be strictly oldest -> newest
  assert.deepEqual(
    summary.timeline.map((p) => p.id),
    ["dec-early", "dec-mid", "dec-late", "dec-untagged"]
  );
  assert.deepEqual(
    summary.timeline.map((p) => p.biasCount),
    [2, 2, 1, 0]
  );
});
