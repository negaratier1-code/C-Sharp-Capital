export type UserTier = "FREE" | "PRO" | "LAB";

export type NavSection =
  | "overview"
  | "diagnostic"
  | "stress-test"
  | "ledger"
  | "mental-models"
  | "research-briefs";

export type BehavioralAxisKey =
  | "lossAversion"
  | "herdingBias"
  | "overconfidence"
  | "hyperbolicDiscounting";

export interface DiagnosticOption {
  id: string;
  label: string;
  rationale: string;
  /** Rationality score contribution (0 = severe cognitive bias, 100 = disciplined calibration) */
  rationalityScore: number;
}

export interface DiagnosticQuestion {
  id: string;
  axis: BehavioralAxisKey;
  axisLabel: string;
  scenario: string;
  prompt: string;
  options: DiagnosticOption[];
}

export interface BehavioralAxisScore {
  axis: BehavioralAxisKey;
  label: string;
  shortLabel: string;
  /** 0-100 where 100 = highest cognitive discipline / lowest bias susceptibility */
  disciplineScore: number;
  /** 0-100 where 100 = highest bias susceptibility */
  biasExposure: number;
  interpretation: string;
}

export interface DiagnosticResult {
  completedAt: string;
  answers: Record<string, string>;
  overallScore: number;
  axes: BehavioralAxisScore[];
  primaryVulnerability: BehavioralAxisKey;
}

export interface WealthGapParams {
  initialCapital: number;
  monthlyContribution: number;
  horizonYears: number;
  grossAnnualReturnPct: number;
  /** Annualized behavioral drag from panic selling / market timing / FOMO chasing (%) */
  behavioralTimingDragPct: number;
  /** Annualized fee & tax leakage (%) */
  feeAndTaxLeakagePct: number;
  /** Annualized inflation erosion (%) */
  inflationPct: number;
}

export interface WealthGapPoint {
  year: number;
  rationalNominal: number;
  biasedNominal: number;
  rationalReal: number;
  biasedReal: number;
  cumulativeGap: number;
  totalContributed: number;
}

export interface MacroRegimePreset {
  id: string;
  name: string;
  regimeCode: string;
  summary: string;
  inflationShockPct: number;
  equityDrawdownPct: number;
  floatingRateSpikeBps: number;
  incomeCompressionPct: number;
  liquidityHaircutPct: number;
  historicalAnalogue: string;
}

export interface StressTestInputs {
  liquidCash: number;
  riskPortfolioValue: number;
  monthlyGrossIncome: number;
  monthlyEssentialBurn: number;
  floatingDebtBalance: number;
  currentDebtAprPct: number;
  regimeId: string;
}

export interface StressTestOutput {
  stressedPortfolioValue: number;
  effectiveLiquidBuffer: number;
  stressedMonthlyIncome: number;
  stressedMonthlyBurn: number;
  monthlyNetCashflow: number;
  runwayMonths: number;
  zeroIncomeRunwayMonths: number;
  solvencyScore: number;
  riskClassification: "ROBUST" | "STRAINED" | "FRAGILE" | "INSOLVENT";
  failureMode: string;
}

export type DecisionStatus = "OPEN" | "VALIDATED" | "FALSIFIED";

export type EmotionalState =
  | "CALM_ANALYTICAL"
  | "FOMO_URGENCY"
  | "LOSS_PANIC"
  | "EUPHORIC_CONVICTION";

export type CognitiveBiasTag =
  | "CONFIRMATION_BIAS"
  | "LOSS_AVERSION"
  | "HERDING_FOMO"
  | "OVERCONFIDENCE"
  | "RECENCY_BIAS"
  | "SUNK_COST_FALLACY"
  | "ANCHORING"
  | "HYPERBOLIC_DISCOUNTING";

export interface DecisionLedgerEntry {
  id: string;
  createdAt: string;
  title: string;
  assetOrDomain: string;
  capitalAtRisk: number;
  expectedValuePct: number;
  baseRateSuccessPct: number;
  thesis: string;
  falsificationTrigger: string;
  preMortemScenario: string;
  emotionalState: EmotionalState;
  cognitiveBiases?: CognitiveBiasTag[];
  processDisciplineScore: number;
  status: DecisionStatus;
  postMortemNotes?: string;
}

export interface MentalModelItem {
  id: string;
  title: string;
  domain: "Behavioral" | "Quantitative" | "Macro-Systemic" | "Risk Mechanics";
  formulaOrRule: string;
  coreMechanism: string;
  failureMode: string;
  tacticalProtocol: string;
  requiredTier: UserTier;
}

export interface ResearchBriefItem {
  id: string;
  code: string;
  title: string;
  era: string;
  category: "Liquidity Cascade" | "Leverage & Convexity" | "Behavioral Contagion" | "Sovereign Rates";
  readTimeMinutes: number;
  executiveAbstract: string;
  quantitativeMetrics: { label: string; value: string }[];
  mechanicsBreakdown: string[];
  linkedRegimeId: string;
  requiredTier: UserTier;
}

export interface LicenseState {
  tier: UserTier;
  maskedKey: string | null;
  rawKeyHash: string | null;
  activatedAt: string | null;
}

export interface OwnerWhopConfig {
  proOneTimeCheckoutUrl: string;
  labSubscriptionCheckoutUrl: string;
  whopApiKey: string;
  whopProProductId: string;
  whopLabProductId: string;
}

import { LanguageCode } from "../i18n/translations";

export interface CSharpBackupBundle {
  schemaVersion: 1;
  exportedAt: string;
  language?: LanguageCode;
  license: LicenseState;
  wealthParams: WealthGapParams;
  stressInputs: StressTestInputs;
  diagnostic: DiagnosticResult | null;
  ledger: DecisionLedgerEntry[];
}
