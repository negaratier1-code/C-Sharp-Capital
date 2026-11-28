import test from "node:test";
import assert from "node:assert/strict";
import { DIAGNOSTIC_QUESTIONS } from "../data/diagnosticQuestions";
import { MACRO_REGIMES } from "../data/macroRegimes";
import { MENTAL_MODELS } from "../data/mentalModels";
import { RESEARCH_BRIEFS } from "../data/researchBriefs";
import { SEED_LEDGER_ENTRIES } from "../utils/storage";
import { verifyLicenseKey } from "../utils/calculations";
import {
  getLocalizedDiagnosticQuestion,
  getLocalizedLedgerEntry,
  getLocalizedMacroRegime,
  getLocalizedMentalModel,
  getLocalizedResearchBrief,
} from "./localizedContent";
import {
  detectBrowserLanguage,
  getLanguageMeta,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
} from "./translations";
import { BIAS_TRANSLATIONS } from "./biasTranslations";
import { LEGAL_TRANSLATIONS } from "./legalTranslations";

test("SUPPORTED_LANGUAGES includes Indonesian and 20 global languages", () => {
  assert.equal(SUPPORTED_LANGUAGES.length, 20);
  const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
  assert.ok(codes.includes("id"));
  assert.ok(codes.includes("en"));
  assert.ok(codes.includes("zh"));
  assert.ok(codes.includes("ar"));
  assert.ok(codes.includes("ja"));
  assert.ok(codes.includes("es"));
});

test("Every supported language has complete non-empty translation dictionary", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const dict = TRANSLATIONS[lang.code];
    assert.ok(dict, `Missing dictionary for ${lang.code}`);
    assert.ok(dict.tagline.length > 0);
    assert.ok(dict.nav.overview.length > 0);
    assert.ok(dict.sidebar.tiers.FREE.length > 0);
    assert.ok(dict.topbar.rationalityIndex.length > 0);
    assert.ok(dict.overview.title.length > 0);
    assert.ok(dict.diagnostic.title.length > 0);
    assert.ok(dict.stress.title.length > 0);
    assert.ok(dict.ledger.title.length > 0);
    assert.ok(dict.ledger.deleteEntry.length > 0);
    assert.ok(dict.ledger.printPdfBtn.length > 0);
    assert.ok(dict.ledger.downloadPdfBtn.length > 0);
    assert.ok(dict.ledger.pdfReportSubtitle.length > 0);
    assert.ok(dict.ledger.totalCapitalLabel.length > 0);
    assert.ok(dict.models.title.length > 0);
    assert.ok(dict.briefs.title.length > 0);
    assert.ok(dict.modals.receiptTitle.length > 0);
    assert.ok(dict.modals.downloadPdfBtn.length > 0);
    assert.ok(dict.modals.accessTab.length > 0);
    assert.ok(dict.modals.activateTab.length > 0);
    assert.ok(dict.modals.selectPlanLabel.length > 0);
    assert.ok(dict.modals.keyPlaceholder.length > 0);
    assert.ok(dict.modals.deactivateBtn.length > 0);
    assert.ok(dict.modals.buyerGuideTitle.length > 0);
    assert.equal(dict.modals.buyerGuideSteps.length, 3);
    assert.ok(dict.modals.closeModal.length > 0);
    assert.equal(dict.modals.licenseMessages.unrecognized.includes("CSHARP-PRO"), false);
    assert.equal(dict.modals.licenseMessages.unrecognized.includes("CSHARP-LAB"), false);
  }
});

test("All 19 non-English languages have full UI translations across views, sidebar, enums, and modals", () => {
  const nonEnglish = SUPPORTED_LANGUAGES.map((l) => l.code).filter(
    (code) => code !== "en"
  );
  const en = TRANSLATIONS.en;

  for (const code of nonEnglish) {
    const dict = TRANSLATIONS[code];
    assert.notEqual(dict.overview.title, en.overview.title, `${code} overview.title`);
    assert.notEqual(dict.overview.contributed, en.overview.contributed, `${code} overview.contributed`);
    assert.notEqual(dict.diagnostic.title, en.diagnostic.title, `${code} diagnostic.title`);
    assert.notEqual(dict.diagnostic.recorded, en.diagnostic.recorded, `${code} diagnostic.recorded`);
    assert.notEqual(dict.diagnostic.axes.lossAversion.label, en.diagnostic.axes.lossAversion.label, `${code} diagnostic axis`);
    assert.notEqual(dict.stress.title, en.stress.title, `${code} stress.title`);
    assert.notEqual(dict.stress.classifications.STRAINED, en.stress.classifications.STRAINED, `${code} stress.classifications`);
    assert.notEqual(dict.stress.failureModes.ROBUST, en.stress.failureModes.ROBUST, `${code} stress.failureModes`);
    assert.notEqual(dict.ledger.title, en.ledger.title, `${code} ledger.title`);
    assert.notEqual(dict.ledger.mandatoryError, en.ledger.mandatoryError, `${code} ledger.mandatoryError`);
    assert.notEqual(dict.ledger.statuses.OPEN, en.ledger.statuses.OPEN, `${code} ledger.statuses`);
    assert.notEqual(dict.ledger.deleteEntry, en.ledger.deleteEntry, `${code} ledger.deleteEntry`);
    assert.notEqual(dict.ledger.printPdfBtn, en.ledger.printPdfBtn, `${code} ledger.printPdfBtn`);
    assert.notEqual(dict.ledger.downloadPdfBtn, en.ledger.downloadPdfBtn, `${code} ledger.downloadPdfBtn`);
    assert.notEqual(dict.ledger.pdfReportSubtitle, en.ledger.pdfReportSubtitle, `${code} ledger.pdfReportSubtitle`);
    assert.notEqual(dict.ledger.totalCapitalLabel, en.ledger.totalCapitalLabel, `${code} ledger.totalCapitalLabel`);
    assert.notEqual(dict.models.title, en.models.title, `${code} models.title`);
    assert.notEqual(dict.models.domains.Behavioral, en.models.domains.Behavioral, `${code} models.domains`);
    assert.notEqual(dict.briefs.title, en.briefs.title, `${code} briefs.title`);
    assert.notEqual(dict.briefs.categories["Liquidity Cascade"], en.briefs.categories["Liquidity Cascade"], `${code} briefs.categories`);
    assert.notEqual(dict.modals.tiers.FREE.name, en.modals.tiers.FREE.name, `${code} modals.tiers.FREE`);
    assert.notEqual(dict.modals.accessTab, en.modals.accessTab, `${code} modals.accessTab`);
    assert.notEqual(dict.modals.activateTab, en.modals.activateTab, `${code} modals.activateTab`);
    assert.notEqual(dict.modals.keyPlaceholder, en.modals.keyPlaceholder, `${code} modals.keyPlaceholder`);
    assert.notEqual(dict.modals.buyerGuideTitle, en.modals.buyerGuideTitle, `${code} modals.buyerGuideTitle`);
    assert.notEqual(dict.modals.receiptTitle, en.modals.receiptTitle, `${code} modals.receiptTitle`);
    assert.notEqual(dict.modals.downloadPdfBtn, en.modals.downloadPdfBtn, `${code} modals.downloadPdfBtn`);
    assert.notEqual(dict.modals.closeModal, en.modals.closeModal, `${code} modals.closeModal`);
    assert.notEqual(dict.modals.licenseMessages.unrecognized, en.modals.licenseMessages.unrecognized, `${code} modals.licenseMessages`);
  }
});

test("All 19 non-English languages localize every diagnostic question, macro regime, mental model, research brief, and seed ledger entry", () => {
  const nonEnglish = SUPPORTED_LANGUAGES.map((l) => l.code).filter(
    (code) => code !== "en"
  );
  for (const code of nonEnglish) {
    for (const r of MACRO_REGIMES) {
      const loc = getLocalizedMacroRegime(r, code);
      assert.notEqual(loc.name, r.name, `${code} regime ${r.id}`);
      assert.notEqual(loc.summary, r.summary, `${code} regime summary ${r.id}`);
    }
    for (const q of DIAGNOSTIC_QUESTIONS) {
      const loc = getLocalizedDiagnosticQuestion(q, code);
      assert.notEqual(loc.axisLabel, q.axisLabel, `${code} axisLabel ${q.id}`);
      assert.notEqual(loc.scenario, q.scenario, `${code} question ${q.id}`);
      assert.notEqual(loc.prompt, q.prompt, `${code} prompt ${q.id}`);
      for (let i = 0; i < q.options.length; i++) {
        assert.notEqual(loc.options[i].label, q.options[i].label, `${code} option ${q.options[i].id}`);
      }
    }
    for (const m of MENTAL_MODELS) {
      const loc = getLocalizedMentalModel(m, code);
      assert.notEqual(loc.coreMechanism, m.coreMechanism, `${code} model ${m.id}`);
      assert.notEqual(loc.tacticalProtocol, m.tacticalProtocol, `${code} protocol ${m.id}`);
    }
    for (const b of RESEARCH_BRIEFS) {
      const loc = getLocalizedResearchBrief(b, code);
      assert.notEqual(loc.title, b.title, `${code} brief ${b.id}`);
      assert.notEqual(loc.executiveAbstract, b.executiveAbstract, `${code} brief abstract ${b.id}`);
      assert.equal(loc.mechanicsBreakdown.length, b.mechanicsBreakdown.length);
    }
    for (const entry of SEED_LEDGER_ENTRIES) {
      const loc = getLocalizedLedgerEntry(entry, code);
      assert.notEqual(loc.title, entry.title, `${code} ledger seed title ${entry.id}`);
      assert.notEqual(loc.assetOrDomain, entry.assetOrDomain, `${code} ledger seed domain ${entry.id}`);
      assert.notEqual(loc.thesis, entry.thesis, `${code} ledger seed thesis ${entry.id}`);
      assert.notEqual(loc.falsificationTrigger, entry.falsificationTrigger, `${code} ledger seed trigger ${entry.id}`);
      assert.notEqual(loc.preMortemScenario, entry.preMortemScenario, `${code} ledger seed premortem ${entry.id}`);
      if (entry.postMortemNotes) {
        assert.notEqual(loc.postMortemNotes, entry.postMortemNotes, `${code} ledger seed postmortem ${entry.id}`);
      }
    }
  }
});

test("verifyLicenseKey returns localized messageCode keys for Whop unique keys", async () => {
  assert.equal((await verifyLicenseKey("", "PRO")).messageCode, "empty");
  assert.equal((await verifyLicenseKey("WHOP-8F3K-29M1-9X2A", "PRO")).messageCode, "proLocal");
  assert.equal((await verifyLicenseKey("WHOP-8F3K-29M1-9X2A", "LAB")).messageCode, "labLocal");
  assert.equal((await verifyLicenseKey("CSHARP-PRO-2026", "PRO")).messageCode, "unrecognized");
  assert.equal((await verifyLicenseKey("BAD-KEY", "PRO")).messageCode, "unrecognized");
});

test("detectBrowserLanguage resolves Indonesian, regional variants, and fallback", () => {
  assert.equal(detectBrowserLanguage("id-ID"), "id");
  assert.equal(detectBrowserLanguage("id"), "id");
  assert.equal(detectBrowserLanguage("es-ES"), "es");
  assert.equal(detectBrowserLanguage("fr-FR"), "fr");
  assert.equal(detectBrowserLanguage("de-DE"), "de");
  assert.equal(detectBrowserLanguage("zh-CN"), "zh");
  assert.equal(detectBrowserLanguage("ar-SA"), "ar");
  assert.equal(detectBrowserLanguage("ja-JP"), "ja");
  assert.equal(detectBrowserLanguage("zz-UNKNOWN"), "en");
  assert.equal(detectBrowserLanguage(undefined), "en");
});

test("getLanguageMeta marks Arabic as RTL and others as LTR", () => {
  assert.equal(getLanguageMeta("ar").dir, "rtl");
  assert.equal(getLanguageMeta("id").dir, "ltr");
  assert.equal(getLanguageMeta("en").dir, "ltr");
});

test("Every supported language has localized cognitive bias tracker strings and bias labels", () => {
  const enBias = BIAS_TRANSLATIONS.en;
  for (const lang of SUPPORTED_LANGUAGES) {
    const bt = BIAS_TRANSLATIONS[lang.code];
    assert.ok(bt, `Missing bias translations for ${lang.code}`);
    assert.ok(bt.sectionTitle.length > 0);
    assert.ok(bt.biases.CONFIRMATION_BIAS.length > 0);
    assert.ok(bt.biases.LOSS_AVERSION.length > 0);
    if (lang.code !== "en") {
      assert.notEqual(bt.sectionTitle, enBias.sectionTitle, `${lang.code} bias sectionTitle`);
      assert.notEqual(bt.biases.CONFIRMATION_BIAS, enBias.biases.CONFIRMATION_BIAS, `${lang.code} confirmation bias`);
      assert.notEqual(bt.biases.LOSS_AVERSION, enBias.biases.LOSS_AVERSION, `${lang.code} loss aversion`);
    }
  }
});

test("Every supported language has legal disclosure and clean workspace strings", () => {
  const enLegal = LEGAL_TRANSLATIONS.en;
  for (const lang of SUPPORTED_LANGUAGES) {
    const lt = LEGAL_TRANSLATIONS[lang.code];
    assert.ok(lt, `Missing legal translations for ${lang.code}`);
    assert.ok(lt.footerBtnLabel.length > 0);
    assert.ok(lt.modalTitle.length > 0);
    assert.ok(lt.cleanWorkspaceBtn.length > 0);
    if (lang.code !== "en") {
      assert.notEqual(lt.footerBtnLabel, enLegal.footerBtnLabel, `${lang.code} legal footerBtnLabel`);
      assert.notEqual(lt.cleanWorkspaceBtn, enLegal.cleanWorkspaceBtn, `${lang.code} cleanWorkspaceBtn`);
    }
  }
});
