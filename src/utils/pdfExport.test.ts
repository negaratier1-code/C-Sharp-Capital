import test from "node:test";
import assert from "node:assert/strict";
import { SEED_LEDGER_ENTRIES, parseBackupBundle } from "./storage";
import {
  buildLedgerPdfFilename,
  buildLedgerReportSummary,
  buildReceiptPdfFilename,
  formatSignedPct,
  wrapTextLines,
} from "./pdfHelpers";

test("buildLedgerReportSummary computes exact counts, mean discipline, and total capital at risk", () => {
  const empty = buildLedgerReportSummary([]);
  assert.deepEqual(empty, {
    count: 0,
    meanDiscipline: 0,
    totalCapitalAtRisk: 0,
  });

  const summary = buildLedgerReportSummary(SEED_LEDGER_ENTRIES);
  assert.equal(summary.count, 4);
  assert.equal(summary.meanDiscipline, 83); // (95+92+54+90)/4 = 82.75 -> 83
  assert.equal(summary.totalCapitalAtRisk, 54000 + 38000 + 14500 + 22000);
});

test("wrapTextLines wraps Latin words, newlines, and continuous CJK text within maxWidth", () => {
  const monoMeasure = (str: string) => str.length * 10;

  const latin = wrapTextLines(
    "Ring-fence 9-month Treasury bill operational floor",
    150,
    monoMeasure
  );
  assert.ok(latin.length >= 3);
  assert.ok(latin.every((line) => monoMeasure(line) <= 150));

  const cjk = wrapTextLines("事前验尸决策账本报告导出测试内容验证", 60, monoMeasure);
  assert.ok(cjk.length >= 3);
  assert.ok(cjk.every((line) => monoMeasure(line) <= 60));

  const multiPara = wrapTextLines("Line one\nLine two", 200, monoMeasure);
  assert.deepEqual(multiPara, ["Line one", "Line two"]);
});

test("buildLedgerPdfFilename, buildReceiptPdfFilename, and formatSignedPct handle edge cases", () => {
  const fixedDate = new Date("2026-11-28T08:00:00.000Z");
  assert.equal(
    buildLedgerPdfFilename(fixedDate),
    "csharp-capital-decision-ledger-2026-11-28.pdf"
  );
  assert.equal(
    buildReceiptPdfFilename("DEC-SEED-104"),
    "csharp-capital-premortem-dec-seed-104.pdf"
  );
  assert.equal(
    buildReceiptPdfFilename("  custom/id#99 "),
    "csharp-capital-premortem-custom-id-99.pdf"
  );
  assert.equal(formatSignedPct(10.5), "+10.5%");
  assert.equal(formatSignedPct(-4.2), "-4.2%");
  assert.equal(formatSignedPct(0), "+0.0%");
});

test("parseBackupBundle sanitizes unknown language codes and legacy license keys", () => {
  const parsed = parseBackupBundle(
    JSON.stringify({
      schemaVersion: 1,
      language: "unknown-lang",
      license: { tier: "PRO", licenseKey: "testkey12345" },
      wealthParams: { initialCapital: -500, horizonYears: 20 },
      stressInputs: { liquidCash: 10000 },
      ledger: [],
    })
  );
  assert.equal(parsed.language, "en");
  assert.equal(parsed.license.tier, "FREE");
  assert.equal(parsed.wealthParams.initialCapital, 0);
});
