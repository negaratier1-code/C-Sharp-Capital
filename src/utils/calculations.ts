import { APP_CONFIG } from "../config/appConfig";
import { DIAGNOSTIC_QUESTIONS } from "../data/diagnosticQuestions";
import { MACRO_REGIMES } from "../data/macroRegimes";
import {
  BehavioralAxisKey,
  BehavioralAxisScore,
  DecisionLedgerEntry,
  DiagnosticResult,
  MacroRegimePreset,
  StressTestInputs,
  StressTestOutput,
  UserTier,
  WealthGapParams,
  WealthGapPoint,
} from "../types/finance";

export const AXIS_METADATA: Record<
  BehavioralAxisKey,
  { label: string; shortLabel: string }
> = {
  lossAversion: {
    label: "Loss Aversion & Drawdown Asymmetry",
    shortLabel: "Loss Aversion",
  },
  herdingBias: {
    label: "Recency & Herding Contagion",
    shortLabel: "Herding Control",
  },
  overconfidence: {
    label: "Overconfidence & Calibration",
    shortLabel: "Calibration",
  },
  hyperbolicDiscounting: {
    label: "Hyperbolic Time Preference",
    shortLabel: "Time Discipline",
  },
};

/**
 * Generates year-by-year Compound Wealth Gap series comparing
 * a Rational Baseline (low-friction compounding) against Behavioral Drag
 * (panic timing drag + fee/tax leakage), in both nominal and real terms.
 */
export function calculateWealthGapSeries(
  params: WealthGapParams
): WealthGapPoint[] {
  const years = Math.max(1, Math.min(50, Math.round(params.horizonYears)));
  const initial = Math.max(0, params.initialCapital);
  const monthly = Math.max(0, params.monthlyContribution);

  const rationalAnnualNominal = params.grossAnnualReturnPct / 100;
  const totalDragPct =
    params.behavioralTimingDragPct + params.feeAndTaxLeakagePct;
  const biasedAnnualNominal =
    (params.grossAnnualReturnPct - totalDragPct) / 100;
  const inflationRate = Math.max(0, params.inflationPct) / 100;

  const rationalMonthlyRate = Math.pow(1 + rationalAnnualNominal, 1 / 12) - 1;
  const biasedMonthlyRate = Math.pow(1 + biasedAnnualNominal, 1 / 12) - 1;

  let rationalBal = initial;
  let biasedBal = initial;
  let totalContributed = initial;

  const points: WealthGapPoint[] = [
    {
      year: 0,
      rationalNominal: Math.round(rationalBal),
      biasedNominal: Math.round(biasedBal),
      rationalReal: Math.round(rationalBal),
      biasedReal: Math.round(biasedBal),
      cumulativeGap: 0,
      totalContributed: Math.round(totalContributed),
    },
  ];

  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      rationalBal = rationalBal * (1 + rationalMonthlyRate) + monthly;
      biasedBal = Math.max(0, biasedBal * (1 + biasedMonthlyRate) + monthly);
      totalContributed += monthly;
    }

    const deflator = Math.pow(1 + inflationRate, y);
    const rationalNominal = Math.round(rationalBal);
    const biasedNominal = Math.round(biasedBal);

    points.push({
      year: y,
      rationalNominal,
      biasedNominal,
      rationalReal: Math.round(rationalBal / deflator),
      biasedReal: Math.round(biasedBal / deflator),
      cumulativeGap: Math.max(0, rationalNominal - biasedNominal),
      totalContributed: Math.round(totalContributed),
    });
  }

  return points;
}

/**
 * Scores the 4-axis behavioral diagnostic questionnaire.
 */
export function evaluateDiagnostic(
  answers: Record<string, string>,
  completedAt: string = new Date().toISOString()
): DiagnosticResult {
  const axisBuckets: Record<BehavioralAxisKey, number[]> = {
    lossAversion: [],
    herdingBias: [],
    overconfidence: [],
    hyperbolicDiscounting: [],
  };

  for (const question of DIAGNOSTIC_QUESTIONS) {
    const selectedId = answers[question.id];
    const matchedOption = question.options.find((opt) => opt.id === selectedId);
    if (matchedOption) {
      axisBuckets[question.axis].push(matchedOption.rationalityScore);
    }
  }

  const axes: BehavioralAxisScore[] = (
    Object.keys(axisBuckets) as BehavioralAxisKey[]
  ).map((axis) => {
    const scores = axisBuckets[axis];
    const avg =
      scores.length > 0
        ? Math.round(scores.reduce((acc, v) => acc + v, 0) / scores.length)
        : 50;
    const biasExposure = Math.max(0, 100 - avg);

    let interpretation = "Disciplined mechanical execution.";
    if (avg < 45) {
      interpretation =
        "Severe cognitive leakage. High probability of destructive action under volatility.";
    } else if (avg < 75) {
      interpretation =
        "Moderate behavioral vulnerability. Pre-commitment rules recommended.";
    }

    return {
      axis,
      label: AXIS_METADATA[axis].label,
      shortLabel: AXIS_METADATA[axis].shortLabel,
      disciplineScore: avg,
      biasExposure,
      interpretation,
    };
  });

  const overallScore = Math.round(
    axes.reduce((sum, a) => sum + a.disciplineScore, 0) / axes.length
  );

  let primaryVulnerability: BehavioralAxisKey = axes[0].axis;
  let lowestScore = axes[0].disciplineScore;
  for (const ax of axes) {
    if (ax.disciplineScore < lowestScore) {
      lowestScore = ax.disciplineScore;
      primaryVulnerability = ax.axis;
    }
  }

  return {
    completedAt,
    answers,
    overallScore,
    axes,
    primaryVulnerability,
  };
}

/**
 * Computes the live composite Rationality Index (0 - 100) from the user's
 * Behavioral Diagnostic and Pre-Mortem Decision Ledger entries.
 */
export function computeRationalityIndex(
  diagnostic: DiagnosticResult | null,
  ledger: DecisionLedgerEntry[]
): number {
  const diagScore = diagnostic ? diagnostic.overallScore : 62;

  if (ledger.length === 0) {
    return diagScore;
  }

  const recentEntries = ledger.slice(0, 12);
  const ledgerAvg =
    recentEntries.reduce((sum, entry) => sum + entry.processDisciplineScore, 0) /
    recentEntries.length;

  // Weight 55% baseline behavioral calibration, 45% live decision execution discipline
  return Math.round(diagScore * 0.55 + ledgerAvg * 0.45);
}

/**
 * Computes process discipline score (0-100) for a Pre-Mortem Ledger entry
 * based on falsification rigor, base-rate anchoring, and emotional state.
 */
export function scoreDecisionProcess(params: {
  thesis: string;
  falsificationTrigger: string;
  preMortemScenario: string;
  baseRateSuccessPct: number;
  emotionalState: DecisionLedgerEntry["emotionalState"];
}): number {
  let score = 35;

  if (params.thesis.trim().length >= 24) score += 12;
  if (params.falsificationTrigger.trim().length >= 16) score += 18;
  if (params.preMortemScenario.trim().length >= 20) score += 17;

  // Penalize extreme overconfident base-rate assumptions (> 85% or < 5%)
  if (params.baseRateSuccessPct >= 15 && params.baseRateSuccessPct <= 80) {
    score += 8;
  }

  if (params.emotionalState === "CALM_ANALYTICAL") {
    score += 10;
  } else if (
    params.emotionalState === "FOMO_URGENCY" ||
    params.emotionalState === "LOSS_PANIC"
  ) {
    score -= 14;
  } else if (params.emotionalState === "EUPHORIC_CONVICTION") {
    score -= 10;
  }

  return Math.max(10, Math.min(100, Math.round(score)));
}

/**
 * Systemic Macro-Micro Balance Sheet Stress Test
 * Evaluates survival runway, monthly burn shock, debt service shock,
 * and liquidity haircut under a selected macro regime.
 */
export function runMacroStressTest(
  inputs: StressTestInputs,
  regimeOverride?: MacroRegimePreset
): StressTestOutput {
  const regime =
    regimeOverride ??
    MACRO_REGIMES.find((r) => r.id === inputs.regimeId) ??
    MACRO_REGIMES[0];

  const cash = Math.max(0, inputs.liquidCash);
  const portfolio = Math.max(0, inputs.riskPortfolioValue);
  const stressedPortfolioValue = Math.round(
    portfolio * (1 - regime.equityDrawdownPct / 100)
  );

  // Under systemic stress, risk assets receive an additional collateral/liquidity haircut
  const realizablePortfolioBuffer =
    stressedPortfolioValue * (1 - regime.liquidityHaircutPct / 100);
  const effectiveLiquidBuffer = Math.round(cash + realizablePortfolioBuffer * 0.65);

  const stressedMonthlyIncome = Math.round(
    Math.max(0, inputs.monthlyGrossIncome) *
      (1 - regime.incomeCompressionPct / 100)
  );

  // Essential burn scales with inflation shock, plus floating debt service shock
  const baselineMonthlyDebtInterest =
    (Math.max(0, inputs.floatingDebtBalance) *
      Math.max(0, inputs.currentDebtAprPct)) /
    100 /
    12;

  const stressedDebtApr =
    Math.max(0, inputs.currentDebtAprPct) + regime.floatingRateSpikeBps / 100;
  const stressedMonthlyDebtInterest =
    (Math.max(0, inputs.floatingDebtBalance) * stressedDebtApr) / 100 / 12;

  const extraDebtService = Math.max(
    0,
    stressedMonthlyDebtInterest - baselineMonthlyDebtInterest
  );
  const inflationBurnMultiplier = 1 + Math.max(0, regime.inflationShockPct - 2) / 100;

  const stressedMonthlyBurn = Math.round(
    Math.max(0, inputs.monthlyEssentialBurn) * inflationBurnMultiplier +
      extraDebtService
  );

  const monthlyNetCashflow = stressedMonthlyIncome - stressedMonthlyBurn;

  const zeroIncomeRunwayMonths =
    stressedMonthlyBurn > 0
      ? Math.min(
          60,
          Number((effectiveLiquidBuffer / stressedMonthlyBurn).toFixed(1))
        )
      : 60;

  let runwayMonths = 60;
  if (monthlyNetCashflow < 0) {
    const monthlyDeficit = Math.abs(monthlyNetCashflow);
    runwayMonths =
      monthlyDeficit > 0
        ? Math.min(60, Number((effectiveLiquidBuffer / monthlyDeficit).toFixed(1)))
        : 60;
  } else if (effectiveLiquidBuffer <= 0) {
    runwayMonths = 0;
  }

  let solvencyScore = 100;
  if (monthlyNetCashflow < 0) {
    solvencyScore = Math.max(
      5,
      Math.min(95, Math.round((runwayMonths / 24) * 85))
    );
  } else if (cash < stressedMonthlyBurn * 3) {
    solvencyScore = 76;
  }

  let riskClassification: StressTestOutput["riskClassification"] = "ROBUST";
  let failureMode =
    "Cashflow surplus covers stressed obligations with resilient liquidity buffer.";

  if (runwayMonths < 3 || solvencyScore < 25) {
    riskClassification = "INSOLVENT";
    failureMode =
      "Immediate forced-liquidation risk: stressed burn exhausts liquid reserves inside 90 days.";
  } else if (runwayMonths < 9 || solvencyScore < 55) {
    riskClassification = "FRAGILE";
    failureMode =
      "High sensitivity to income shock or floating-rate spikes; non-core risk exposure threatens forced selling.";
  } else if (runwayMonths < 18 || solvencyScore < 80) {
    riskClassification = "STRAINED";
    failureMode =
      "Moderate buffer compression; avoid illiquid commitments until liquid cash >= 12x stressed monthly burn.";
  }

  return {
    stressedPortfolioValue,
    effectiveLiquidBuffer,
    stressedMonthlyIncome,
    stressedMonthlyBurn,
    monthlyNetCashflow,
    runwayMonths,
    zeroIncomeRunwayMonths,
    solvencyScore,
    riskClassification,
    failureMode,
  };
}

export type LicenseMessageCode =
  | "empty"
  | "labUnlocked"
  | "proUnlocked"
  | "serverVerified"
  | "rejected"
  | "unreachable"
  | "labLocal"
  | "proLocal"
  | "unrecognized";

const WEAK_KEY_SUBSTRINGS = [
  "testkey",
  "demokey",
  "samplekey",
  "example",
  "dummy",
  "placeholder",
  "password",
  "qwerty",
  "asdfgh",
  "zxcvbn",
  "fakelicense",
  "fakekey",
  "trialkey",
  "freekey",
  "licensekey",
  "csharppro",
  "csharplab",
  "admin123",
];

function hasSequentialAlnumRun(alnumLower: string, minLen = 6): boolean {
  if (alnumLower.length < minLen) return false;
  let asc = 1;
  let desc = 1;
  for (let i = 1; i < alnumLower.length; i++) {
    const prev = alnumLower.charCodeAt(i - 1);
    const curr = alnumLower.charCodeAt(i);
    if (curr - prev === 1) {
      asc += 1;
      desc = 1;
    } else if (prev - curr === 1) {
      desc += 1;
      asc = 1;
    } else {
      asc = 1;
      desc = 1;
    }
    if (asc >= minLen || desc >= minLen) return true;
  }
  return false;
}

/**
 * Computes a deterministic non-reversible hex hash for storing license telemetry
 * without persisting raw buyer keys in localStorage.
 */
export function hashLicenseKey(rawKey: string): string {
  const normalized = rawKey.trim();
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < normalized.length; i++) {
    const code = normalized.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= code + ((i + 1) * 31);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, "0");
  const part2 = (h2 >>> 0).toString(16).padStart(8, "0");
  return `fnv_${part1}${part2}`;
}

/**
 * Formats an active key into a safe masked representation (e.g. WHOP-****-9X2A).
 */
export function maskLicenseKey(rawKey: string): string {
  const clean = rawKey.trim().toUpperCase();
  const alnum = clean.replace(/[^A-Z0-9]/g, "");
  if (!alnum) return "WHOP-****";
  const tail = alnum.slice(-4);
  const firstSegment = clean.split(/[-_]/)[0]?.replace(/[^A-Z0-9]/g, "") ?? "";
  const prefix =
    firstSegment.length >= 3 && firstSegment.length <= 6
      ? firstSegment
      : alnum.slice(0, 4);
  return `${prefix}-****-${tail}`;
}

/**
 * Strict validator for Whop Software auto-generated unique license keys
 * (12-64 chars, letters + numbers or valid UUID, rejecting weak/dummy patterns).
 */
export function isValidWhopUniqueKeyFormat(rawKey: string): boolean {
  const key = rawKey.trim();
  if (key.length < 12 || key.length > 64) return false;
  if (!/^[A-Za-z0-9_-]{12,64}$/.test(key)) return false;
  if (/^[-_]|[-_]$|--|__/.test(key)) return false;

  const alnum = key.replace(/[-_]/g, "");
  if (alnum.length < 10) return false;

  const isUuid =
    /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
      key
    );
  const hasLettersAndNumbers = /[A-Za-z]/.test(alnum) && /[0-9]/.test(alnum);
  if (!hasLettersAndNumbers && !isUuid) return false;

  const lower = alnum.toLowerCase();
  if (new Set(lower).size < 5) return false;
  if (/(.)\1{4,}/.test(lower)) return false;
  if (hasSequentialAlnumRun(lower, 6)) return false;
  if (WEAK_KEY_SUBSTRINGS.some((word) => lower.includes(word))) return false;

  return true;
}

/**
 * Dual-mode Whop license validation:
 * 1) Live Whop API validation when whopApiKey is configured.
 * 2) Zero-Server unique Whop key structure validation when whopApiKey is empty.
 */
export async function verifyLicenseKey(
  rawKey: string,
  selectedPlan: "PRO" | "LAB" = "PRO",
  runtimeConfig?: {
    whopApiKey?: string;
    whopProProductId?: string;
    whopLabProductId?: string;
  }
): Promise<{
  valid: boolean;
  tier: UserTier;
  maskedKey: string | null;
  rawKeyHash: string | null;
  message: string;
  messageCode: LicenseMessageCode;
}> {
  const trimmedKey = rawKey.trim();
  if (!trimmedKey) {
    return {
      valid: false,
      tier: "FREE",
      maskedKey: null,
      rawKeyHash: null,
      message: "Enter your unique Whop license key.",
      messageCode: "empty",
    };
  }

  const whopApiKey = (runtimeConfig?.whopApiKey ?? APP_CONFIG.whopApiKey).trim();
  const whopProProductId = (
    runtimeConfig?.whopProProductId ?? APP_CONFIG.whopProProductId
  ).trim();
  const whopLabProductId = (
    runtimeConfig?.whopLabProductId ?? APP_CONFIG.whopLabProductId
  ).trim();

  if (whopApiKey) {
    try {
      const response = await fetch(
        `https://api.whop.com/api/v2/memberships/${encodeURIComponent(trimmedKey)}/validate_license`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${whopApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ metadata: { app: "csharp-capital" } }),
        }
      );

      if (response.ok) {
        const data = (await response.json()) as {
          valid?: boolean;
          product_id?: string;
          product?: string | { id?: string };
        };
        if (data.valid === true) {
          const productId = (
            data.product_id ??
            (typeof data.product === "string"
              ? data.product
              : data.product?.id) ??
            ""
          ).trim();

          let resolvedTier: UserTier = selectedPlan;
          if (whopLabProductId && productId === whopLabProductId) {
            resolvedTier = "LAB";
          } else if (whopProProductId && productId === whopProProductId) {
            resolvedTier = "PRO";
          } else if (whopLabProductId && whopProProductId) {
            return {
              valid: false,
              tier: "FREE",
              maskedKey: null,
              rawKeyHash: null,
              message: "License key does not match a C-Sharp Capital product.",
              messageCode: "rejected",
            };
          }

          return {
            valid: true,
            tier: resolvedTier,
            maskedKey: maskLicenseKey(trimmedKey),
            rawKeyHash: hashLicenseKey(trimmedKey),
            message: `Verified via Whop API (${resolvedTier}).`,
            messageCode: "serverVerified",
          };
        }
      }

      return {
        valid: false,
        tier: "FREE",
        maskedKey: null,
        rawKeyHash: null,
        message: "License key rejected by Whop verification API.",
        messageCode: "rejected",
      };
    } catch {
      return {
        valid: false,
        tier: "FREE",
        maskedKey: null,
        rawKeyHash: null,
        message: "Unable to reach Whop verification endpoint.",
        messageCode: "unreachable",
      };
    }
  }

  if (isValidWhopUniqueKeyFormat(trimmedKey)) {
    return {
      valid: true,
      tier: selectedPlan,
      maskedKey: maskLicenseKey(trimmedKey),
      rawKeyHash: hashLicenseKey(trimmedKey),
      message:
        selectedPlan === "LAB"
          ? "Forensic Lab key verified locally."
          : "Tactical Pass key verified locally.",
      messageCode: selectedPlan === "LAB" ? "labLocal" : "proLocal",
    };
  }

  return {
    valid: false,
    tier: "FREE",
    maskedKey: null,
    rawKeyHash: null,
    message:
      "Invalid Whop license key format. Paste your unique 12–64 character Whop license key.",
    messageCode: "unrecognized",
  };
}

/**
 * Checks whether a user's active tier unlocks a resource requiring `requiredTier`.
 * Both paid tiers (PRO one-time and LAB monthly subscription) unlock all features.
 */
export function hasTierAccess(
  activeTier: UserTier,
  requiredTier: UserTier
): boolean {
  if (requiredTier === "FREE") return true;
  return activeTier === "PRO" || activeTier === "LAB";
}

export function formatCurrency(value: number): string {
  const abs = Math.abs(Math.round(value));
  const formatted = abs.toLocaleString("en-US");
  return value < 0 ? `-$${formatted}` : `$${formatted}`;
}
