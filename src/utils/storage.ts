import { APP_CONFIG } from "../config/appConfig";
import {
  CSharpBackupBundle,
  DecisionLedgerEntry,
  DiagnosticResult,
  LicenseState,
  OwnerWhopConfig,
  StressTestInputs,
  WealthGapParams,
} from "../types/finance";
import {
  detectBrowserLanguage,
  LanguageCode,
  SUPPORTED_LANGUAGES,
} from "../i18n/translations";
import {
  evaluateDiagnostic,
  hashLicenseKey,
  isValidWhopUniqueKeyFormat,
  maskLicenseKey,
} from "./calculations";
import { normalizeCognitiveBiases } from "./biasTracker";

export const STORAGE_KEYS = {
  language: "csharp_capital_v1_language",
  license: "csharp_capital_v1_license",
  wealthParams: "csharp_capital_v1_wealth_params",
  stressInputs: "csharp_capital_v1_stress_inputs",
  diagnostic: "csharp_capital_v1_diagnostic",
  ledger: "csharp_capital_v1_ledger",
} as const;

const OWNER_CONFIG_STORAGE_KEY = "csharp_capital_v1_owner_config";

export const DEFAULT_LICENSE: LicenseState = {
  tier: "FREE",
  maskedKey: null,
  rawKeyHash: null,
  activatedAt: null,
};

export const DEFAULT_OWNER_WHOP_CONFIG: OwnerWhopConfig = {
  proOneTimeCheckoutUrl: APP_CONFIG.proOneTimeCheckoutUrl,
  labSubscriptionCheckoutUrl: APP_CONFIG.labSubscriptionCheckoutUrl,
  whopApiKey: APP_CONFIG.whopApiKey,
  whopProProductId: APP_CONFIG.whopProProductId,
  whopLabProductId: APP_CONFIG.whopLabProductId,
};

export const DEFAULT_WEALTH_PARAMS: WealthGapParams = {
  initialCapital: 120000,
  monthlyContribution: 2000,
  horizonYears: 20,
  grossAnnualReturnPct: 8.5,
  behavioralTimingDragPct: 2.2,
  feeAndTaxLeakagePct: 1.1,
  inflationPct: 2.8,
};

export const DEFAULT_STRESS_INPUTS: StressTestInputs = {
  liquidCash: 48000,
  riskPortfolioValue: 165000,
  monthlyGrossIncome: 11000,
  monthlyEssentialBurn: 6800,
  floatingDebtBalance: 32000,
  currentDebtAprPct: 8.2,
  regimeId: "stagflation_squeeze",
};

export const SEED_DIAGNOSTIC: DiagnosticResult = evaluateDiagnostic(
  {
    la_01: "la_01_c",
    la_02: "la_02_b",
    la_03: "la_03_b",
    hb_01: "hb_01_c",
    hb_02: "hb_02_b",
    hb_03: "hb_03_c",
    oc_01: "oc_01_b",
    oc_02: "oc_02_c",
    oc_03: "oc_03_c",
    hd_01: "hd_01_c",
    hd_02: "hd_02_b",
    hd_03: "hd_03_c",
  },
  "2026-11-15T14:30:00.000Z"
);

export const SEED_LEDGER_ENTRIES: DecisionLedgerEntry[] = [
  {
    id: "dec-seed-104",
    createdAt: "2026-11-22T09:15:00.000Z",
    title: "Ring-fence 9-month Treasury bill operational floor",
    assetOrDomain: "Sovereign Liquidity",
    capitalAtRisk: 54000,
    expectedValuePct: 4.4,
    baseRateSuccessPct: 92,
    thesis:
      "Locking short-duration sovereign yield isolates household runway from equity drawdown correlation.",
    falsificationTrigger:
      "Realized CPI surge pushes short-end real yield below -1.5% without nominal step-up.",
    preMortemScenario:
      "Opportunity cost if risk assets rally +25%, tempting premature raid of the reserve bucket.",
    emotionalState: "CALM_ANALYTICAL",
    cognitiveBiases: ["ANCHORING"],
    processDisciplineScore: 95,
    status: "VALIDATED",
    postMortemNotes: "Maintained 100% reserve discipline through Q4 volatility spike.",
  },
  {
    id: "dec-seed-103",
    createdAt: "2026-11-10T16:40:00.000Z",
    title: "Trim concentrated semiconductor beta above 22% weight",
    assetOrDomain: "Public Equities",
    capitalAtRisk: 38000,
    expectedValuePct: 9.2,
    baseRateSuccessPct: 68,
    thesis:
      "Rebalance unintended drift back to 12% cap to avoid single-sector correlation shock.",
    falsificationTrigger:
      "Sector forward EV/EBIT compresses below 18x with expanding gross margins.",
    preMortemScenario:
      "Trimmed exposure rallies another +30% post-sale, triggering FOMO re-entry.",
    emotionalState: "CALM_ANALYTICAL",
    cognitiveBiases: ["LOSS_AVERSION", "ANCHORING"],
    processDisciplineScore: 92,
    status: "OPEN",
  },
  {
    id: "dec-seed-102",
    createdAt: "2026-10-28T11:20:00.000Z",
    title: "Chased high-beta breakout after 3 consecutive up weeks",
    assetOrDomain: "Tactical Momentum",
    capitalAtRisk: 14500,
    expectedValuePct: 12.0,
    baseRateSuccessPct: 38,
    thesis: "Entered mid-rally expecting continuation without sizing against ATR.",
    falsificationTrigger: "Close below 20-day realized volatility band.",
    preMortemScenario: "Mean-reversion pullback stops out position at -14% inside 9 days.",
    emotionalState: "FOMO_URGENCY",
    cognitiveBiases: ["HERDING_FOMO", "RECENCY_BIAS", "OVERCONFIDENCE"],
    processDisciplineScore: 54,
    status: "FALSIFIED",
    postMortemNotes:
      "Hit falsification trigger in 6 sessions. Exited mechanically per pre-mortem rule, capping loss.",
  },
  {
    id: "dec-seed-101",
    createdAt: "2026-10-04T08:50:00.000Z",
    title: "Extinguish 11.4% floating credit line ahead of capex",
    assetOrDomain: "Liability Management",
    capitalAtRisk: 22000,
    expectedValuePct: 11.4,
    baseRateSuccessPct: 100,
    thesis:
      "Guaranteed risk-free 11.4% hurdle rate dominates uncertain equity risk premium.",
    falsificationTrigger: "Refinance becomes available below 4.5% fixed APR.",
    preMortemScenario:
      "Temporary liquidity dip if cash reserve drops below 5 months burn.",
    emotionalState: "CALM_ANALYTICAL",
    cognitiveBiases: ["SUNK_COST_FALLACY"],
    processDisciplineScore: 90,
    status: "VALIDATED",
  },
];

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function normalizeLicenseState(raw: unknown): LicenseState {
  if (!raw || typeof raw !== "object") return DEFAULT_LICENSE;
  const candidate = raw as Partial<LicenseState> & { licenseKey?: string | null };
  const tier =
    candidate.tier === "PRO" || candidate.tier === "LAB" ? candidate.tier : "FREE";
  if (tier === "FREE") return DEFAULT_LICENSE;

  // Migrate legacy schema without keeping any raw key or demo key
  if (typeof candidate.licenseKey === "string" && candidate.licenseKey.trim()) {
    const legacyKey = candidate.licenseKey.trim();
    if (!isValidWhopUniqueKeyFormat(legacyKey)) {
      return DEFAULT_LICENSE;
    }
    return {
      tier,
      maskedKey: maskLicenseKey(legacyKey),
      rawKeyHash: hashLicenseKey(legacyKey),
      activatedAt: candidate.activatedAt ?? new Date().toISOString(),
    };
  }

  return {
    tier,
    maskedKey: typeof candidate.maskedKey === "string" ? candidate.maskedKey : null,
    rawKeyHash:
      typeof candidate.rawKeyHash === "string" ? candidate.rawKeyHash : null,
    activatedAt:
      typeof candidate.activatedAt === "string" ? candidate.activatedAt : null,
  };
}

function normalizeLanguage(raw: unknown, fallback: LanguageCode): LanguageCode {
  if (
    typeof raw === "string" &&
    SUPPORTED_LANGUAGES.some((item) => item.code === raw)
  ) {
    return raw as LanguageCode;
  }
  return fallback;
}

function finiteOr(value: unknown, fallback: number, min = -Infinity, max = Infinity): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function normalizeWealthParams(raw: unknown): WealthGapParams {
  if (!raw || typeof raw !== "object") return DEFAULT_WEALTH_PARAMS;
  const c = raw as Partial<WealthGapParams>;
  return {
    initialCapital: finiteOr(c.initialCapital, DEFAULT_WEALTH_PARAMS.initialCapital, 0),
    monthlyContribution: finiteOr(c.monthlyContribution, DEFAULT_WEALTH_PARAMS.monthlyContribution, 0),
    horizonYears: Math.round(finiteOr(c.horizonYears, DEFAULT_WEALTH_PARAMS.horizonYears, 1, 50)),
    grossAnnualReturnPct: finiteOr(c.grossAnnualReturnPct, DEFAULT_WEALTH_PARAMS.grossAnnualReturnPct, -20, 40),
    behavioralTimingDragPct: finiteOr(c.behavioralTimingDragPct, DEFAULT_WEALTH_PARAMS.behavioralTimingDragPct, 0, 20),
    feeAndTaxLeakagePct: finiteOr(c.feeAndTaxLeakagePct, DEFAULT_WEALTH_PARAMS.feeAndTaxLeakagePct, 0, 20),
    inflationPct: finiteOr(c.inflationPct, DEFAULT_WEALTH_PARAMS.inflationPct, 0, 25),
  };
}

function normalizeStressInputs(raw: unknown): StressTestInputs {
  if (!raw || typeof raw !== "object") return DEFAULT_STRESS_INPUTS;
  const c = raw as Partial<StressTestInputs>;
  return {
    liquidCash: finiteOr(c.liquidCash, DEFAULT_STRESS_INPUTS.liquidCash, 0),
    riskPortfolioValue: finiteOr(c.riskPortfolioValue, DEFAULT_STRESS_INPUTS.riskPortfolioValue, 0),
    monthlyGrossIncome: finiteOr(c.monthlyGrossIncome, DEFAULT_STRESS_INPUTS.monthlyGrossIncome, 0),
    monthlyEssentialBurn: finiteOr(c.monthlyEssentialBurn, DEFAULT_STRESS_INPUTS.monthlyEssentialBurn, 0),
    floatingDebtBalance: finiteOr(c.floatingDebtBalance, DEFAULT_STRESS_INPUTS.floatingDebtBalance, 0),
    currentDebtAprPct: finiteOr(c.currentDebtAprPct, DEFAULT_STRESS_INPUTS.currentDebtAprPct, 0, 100),
    regimeId: typeof c.regimeId === "string" && c.regimeId.trim() ? c.regimeId : DEFAULT_STRESS_INPUTS.regimeId,
  };
}

function normalizeLedgerEntries(raw: unknown, fallback: DecisionLedgerEntry[]): DecisionLedgerEntry[] {
  if (!Array.isArray(raw)) return fallback;
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
    .map((item, idx) => ({
      id: typeof item.id === "string" && item.id.trim() ? item.id : `dec-restored-${idx}`,
      createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString(),
      title: typeof item.title === "string" ? item.title : "Untitled Decision",
      assetOrDomain: typeof item.assetOrDomain === "string" ? item.assetOrDomain : "General",
      capitalAtRisk: finiteOr(item.capitalAtRisk, 0, 0),
      expectedValuePct: finiteOr(item.expectedValuePct, 0, -100, 1000),
      baseRateSuccessPct: finiteOr(item.baseRateSuccessPct, 50, 0, 100),
      thesis: typeof item.thesis === "string" ? item.thesis : "",
      falsificationTrigger: typeof item.falsificationTrigger === "string" ? item.falsificationTrigger : "",
      preMortemScenario: typeof item.preMortemScenario === "string" ? item.preMortemScenario : "",
      emotionalState:
        item.emotionalState === "CALM_ANALYTICAL" ||
        item.emotionalState === "FOMO_URGENCY" ||
        item.emotionalState === "LOSS_PANIC" ||
        item.emotionalState === "EUPHORIC_CONVICTION"
          ? item.emotionalState
          : "CALM_ANALYTICAL",
      cognitiveBiases: normalizeCognitiveBiases(item.cognitiveBiases),
      processDisciplineScore: Math.round(finiteOr(item.processDisciplineScore, 50, 0, 100)),
      status:
        item.status === "OPEN" || item.status === "VALIDATED" || item.status === "FALSIFIED"
          ? item.status
          : "OPEN",
      postMortemNotes: typeof item.postMortemNotes === "string" ? item.postMortemNotes : undefined,
    }));
}

export function loadAppState() {
  const detectedLang = detectBrowserLanguage(
    typeof navigator !== "undefined" ? navigator.language : "en"
  );
  const rawLicense = safeReadJson<unknown>(STORAGE_KEYS.license, DEFAULT_LICENSE);
  return {
    language: normalizeLanguage(
      safeReadJson<unknown>(STORAGE_KEYS.language, detectedLang),
      detectedLang
    ),
    license: normalizeLicenseState(rawLicense),
    wealthParams: normalizeWealthParams(
      safeReadJson<unknown>(STORAGE_KEYS.wealthParams, DEFAULT_WEALTH_PARAMS)
    ),
    stressInputs: normalizeStressInputs(
      safeReadJson<unknown>(STORAGE_KEYS.stressInputs, DEFAULT_STRESS_INPUTS)
    ),
    diagnostic: safeReadJson<DiagnosticResult | null>(
      STORAGE_KEYS.diagnostic,
      SEED_DIAGNOSTIC
    ),
    ledger: normalizeLedgerEntries(
      safeReadJson<unknown>(STORAGE_KEYS.ledger, SEED_LEDGER_ENTRIES),
      SEED_LEDGER_ENTRIES
    ),
  };
}

export function loadOwnerWhopConfig(): OwnerWhopConfig {
  const stored = safeReadJson<Partial<OwnerWhopConfig>>(
    OWNER_CONFIG_STORAGE_KEY,
    {}
  );
  return {
    proOneTimeCheckoutUrl:
      stored.proOneTimeCheckoutUrl?.trim() || APP_CONFIG.proOneTimeCheckoutUrl,
    labSubscriptionCheckoutUrl:
      stored.labSubscriptionCheckoutUrl?.trim() ||
      APP_CONFIG.labSubscriptionCheckoutUrl,
    whopApiKey: stored.whopApiKey ?? APP_CONFIG.whopApiKey,
    whopProProductId: stored.whopProProductId ?? APP_CONFIG.whopProProductId,
    whopLabProductId: stored.whopLabProductId ?? APP_CONFIG.whopLabProductId,
  };
}

export function saveOwnerWhopConfig(config: OwnerWhopConfig): void {
  safeWriteJson(OWNER_CONFIG_STORAGE_KEY, config);
}

export function clearOwnerWhopConfig(): void {
  try {
    window.localStorage.removeItem(OWNER_CONFIG_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function saveLanguage(language: LanguageCode): void {
  safeWriteJson(STORAGE_KEYS.language, language);
}

export function saveLicenseState(license: LicenseState): void {
  safeWriteJson(STORAGE_KEYS.license, license);
}

export function saveWealthParams(params: WealthGapParams): void {
  safeWriteJson(STORAGE_KEYS.wealthParams, params);
}

export function saveStressInputs(inputs: StressTestInputs): void {
  safeWriteJson(STORAGE_KEYS.stressInputs, inputs);
}

export function saveDiagnosticResult(result: DiagnosticResult | null): void {
  safeWriteJson(STORAGE_KEYS.diagnostic, result);
}

export function saveLedgerEntries(entries: DecisionLedgerEntry[]): void {
  safeWriteJson(STORAGE_KEYS.ledger, entries);
}

export function clearAllLocalData(): void {
  Object.values(STORAGE_KEYS).forEach((key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  });
}

export function getLocalStorageFootprint(): {
  keyCount: number;
  totalBytes: number;
  keys: { key: string; bytes: number }[];
} {
  const keys: { key: string; bytes: number }[] = [];
  let totalBytes = 0;

  for (const k of Object.values(STORAGE_KEYS)) {
    const val = window.localStorage.getItem(k) ?? "";
    const bytes = new Blob([val]).size;
    keys.push({ key: k, bytes });
    totalBytes += bytes;
  }

  return {
    keyCount: keys.filter((x) => x.bytes > 0).length,
    totalBytes,
    keys,
  };
}

export function parseBackupBundle(rawJson: string): CSharpBackupBundle {
  const parsed = JSON.parse(rawJson) as Partial<CSharpBackupBundle>;
  if (
    !parsed ||
    parsed.schemaVersion !== 1 ||
    !parsed.wealthParams ||
    !parsed.stressInputs ||
    !Array.isArray(parsed.ledger)
  ) {
    throw new Error(
      "Invalid C-Sharp Capital backup schema. Expected schemaVersion: 1."
    );
  }
  return {
    schemaVersion: 1,
    exportedAt:
      typeof parsed.exportedAt === "string"
        ? parsed.exportedAt
        : new Date().toISOString(),
    language: normalizeLanguage(parsed.language, "en"),
    license: normalizeLicenseState(parsed.license),
    wealthParams: normalizeWealthParams(parsed.wealthParams),
    stressInputs: normalizeStressInputs(parsed.stressInputs),
    diagnostic:
      parsed.diagnostic &&
      typeof parsed.diagnostic === "object" &&
      Array.isArray(parsed.diagnostic.axes)
        ? parsed.diagnostic
        : null,
    ledger: normalizeLedgerEntries(parsed.ledger, []),
  };
}
