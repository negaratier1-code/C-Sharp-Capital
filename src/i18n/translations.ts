export type LanguageCode =
  | "en"
  | "id"
  | "zh"
  | "es"
  | "hi"
  | "ar"
  | "pt"
  | "fr"
  | "de"
  | "ja"
  | "ko"
  | "ru"
  | "ms"
  | "vi"
  | "th"
  | "tr"
  | "it"
  | "nl"
  | "pl"
  | "bn";

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  locale: string;
  dir: "ltr" | "rtl";
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: "en", nativeName: "English", englishName: "English", locale: "en-US", dir: "ltr" },
  { code: "id", nativeName: "Bahasa Indonesia", englishName: "Indonesian", locale: "id-ID", dir: "ltr" },
  { code: "es", nativeName: "Español", englishName: "Spanish", locale: "es-ES", dir: "ltr" },
  { code: "fr", nativeName: "Français", englishName: "French", locale: "fr-FR", dir: "ltr" },
  { code: "de", nativeName: "Deutsch", englishName: "German", locale: "de-DE", dir: "ltr" },
  { code: "zh", nativeName: "简体中文", englishName: "Chinese (Simplified)", locale: "zh-CN", dir: "ltr" },
  { code: "hi", nativeName: "हिन्दी", englishName: "Hindi", locale: "hi-IN", dir: "ltr" },
  { code: "ar", nativeName: "العربية", englishName: "Arabic", locale: "ar-SA", dir: "rtl" },
  { code: "pt", nativeName: "Português", englishName: "Portuguese", locale: "pt-BR", dir: "ltr" },
  { code: "ja", nativeName: "日本語", englishName: "Japanese", locale: "ja-JP", dir: "ltr" },
  { code: "ko", nativeName: "한국어", englishName: "Korean", locale: "ko-KR", dir: "ltr" },
  { code: "ru", nativeName: "Русский", englishName: "Russian", locale: "ru-RU", dir: "ltr" },
  { code: "ms", nativeName: "Bahasa Melayu", englishName: "Malay", locale: "ms-MY", dir: "ltr" },
  { code: "vi", nativeName: "Tiếng Việt", englishName: "Vietnamese", locale: "vi-VN", dir: "ltr" },
  { code: "th", nativeName: "ไทย", englishName: "Thai", locale: "th-TH", dir: "ltr" },
  { code: "tr", nativeName: "Türkçe", englishName: "Turkish", locale: "tr-TR", dir: "ltr" },
  { code: "it", nativeName: "Italiano", englishName: "Italian", locale: "it-IT", dir: "ltr" },
  { code: "nl", nativeName: "Nederlands", englishName: "Dutch", locale: "nl-NL", dir: "ltr" },
  { code: "pl", nativeName: "Polski", englishName: "Polish", locale: "pl-PL", dir: "ltr" },
  { code: "bn", nativeName: "বাংলা", englishName: "Bengali", locale: "bn-BD", dir: "ltr" },
];

import type {
  BehavioralAxisKey,
  DecisionStatus,
  EmotionalState,
  MentalModelItem,
  ResearchBriefItem,
  StressTestOutput,
  UserTier,
} from "../types/finance";
import type { LicenseMessageCode } from "../utils/calculations";
import { UI_PACKS_A } from "./packs/uiPacksA";
import { UI_PACKS_B } from "./packs/uiPacksB";

export interface TranslationStrings {
  tagline: string;
  nav: {
    overview: string;
    overviewSub: string;
    diagnostic: string;
    diagnosticSub: string;
    stressTest: string;
    stressTestSub: string;
    ledger: string;
    ledgerSub: string;
    mentalModels: string;
    mentalModelsSub: string;
    researchBriefs: string;
    researchBriefsSub: string;
  };
  sidebar: {
    clientCustody: string;
    localOnly: string;
    accessLevel: string;
    footerNote: string;
    tiers: Record<UserTier, string>;
  };
  topbar: {
    tierFree: string;
    tierPro: string;
    tierLab: string;
    rationalityIndex: string;
    rationalityShort: string;
    privacyShield: string;
    backupData: string;
    upgradeKey: string;
    activateShort: string;
    selectLanguage: string;
    searchLanguage: string;
    openMenu: string;
    noLanguageMatch: string;
  };
  overview: {
    title: string;
    subtitle: string;
    nominalBtn: string;
    realBtn: string;
    kpiRationalBaseline: string;
    kpiBehavioralCost: string;
    kpiRationalityIndex: string;
    kpiSurvivalHorizon: string;
    contributed: string;
    wealthRetained: string;
    diagLabel: string;
    ledgerLabel: string;
    monthsLabel: string;
    regimeStatus: string;
    yrsUnit: string;
    perYrUnit: string;
    inputsTitle: string;
    reset: string;
    initialCapital: string;
    monthlyAdd: string;
    horizon: string;
    grossReturn: string;
    timingDrag: string;
    feeDrag: string;
    cpiErosion: string;
    totalFriction: string;
    chartBaseline: string;
    chartDragged: string;
    chartGap: string;
    chartYr: string;
    chartBaselineShort: string;
    chartDraggedShort: string;
    chartDragCostShort: string;
    chartScaleCeiling: string;
    chartNominal: string;
    chartReal: string;
    chartHoverHint: string;
    quickDiagnosticTitle: string;
    quickDiagnosticDesc: string;
    quickStressTitle: string;
    quickStressDesc: string;
    quickLedgerTitle: string;
    quickLedgerDesc: string;
  };
  diagnostic: {
    title: string;
    subtitle: string;
    printReport: string;
    retake: string;
    viewReport: string;
    dossierKicker: string;
    scoreHeading: string;
    overallBaseline: string;
    progress: string;
    scenariosCalibrated: string;
    scenarioLabel: string;
    recorded: string;
    incompleteError: string;
    submitBtn: string;
    axes: Record<BehavioralAxisKey, { label: string; shortLabel: string }>;
    interpHigh: string;
    interpMid: string;
    interpLow: string;
  };
  stress: {
    title: string;
    subtitle: string;
    resetBaseline: string;
    selectRegime: string;
    balanceSheetTitle: string;
    liquidCash: string;
    riskPortfolio: string;
    monthlyIncome: string;
    monthlyBurn: string;
    floatingDebt: string;
    debtApr: string;
    verdictTitle: string;
    liquidityHaircut: string;
    stressedPortfolio: string;
    effectiveBuffer: string;
    stressedCashflow: string;
    zeroIncomeRunway: string;
    perMoUnit: string;
    moUnit: string;
    eqShort: string;
    incShort: string;
    gaugeSurplus: string;
    gaugeDeficit: string;
    failureDiagnosis: string;
    classifications: Record<StressTestOutput["riskClassification"], string>;
    failureModes: Record<StressTestOutput["riskClassification"], string>;
  };
  ledger: {
    title: string;
    subtitle: string;
    logEntry: string;
    cancelEntry: string;
    meanDiscipline: string;
    loggedDecisions: string;
    searchPlaceholder: string;
    filterAll: string;
    printReceipt: string;
    commitEntry: string;
    thesis: string;
    falsification: string;
    preMortem: string;
    formTitle: string;
    formHint: string;
    fieldTitle: string;
    fieldDomain: string;
    fieldCapital: string;
    fieldEv: string;
    fieldBaseRate: string;
    fieldEmotion: string;
    emotionCalm: string;
    emotionFomo: string;
    emotionPanic: string;
    emotionEuphoric: string;
    fieldThesis: string;
    fieldFalsification: string;
    fieldPreMortem: string;
    placeholderTitle: string;
    placeholderThesis: string;
    placeholderFalsification: string;
    placeholderPreMortem: string;
    mandatoryError: string;
    cancelBtn: string;
    emptyFilter: string;
    logFirstBtn: string;
    riskLabel: string;
    baseRateLabel: string;
    disciplineLabel: string;
    stateLabel: string;
    sparklineTitle: string;
    sparklineEmpty: string;
    deleteEntry: string;
    printPdfBtn: string;
    downloadPdfBtn: string;
    pdfReportSubtitle: string;
    totalCapitalLabel: string;
    statuses: Record<DecisionStatus, string>;
    emotions: Record<EmotionalState, string>;
  };
  models: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allDomains: string;
    unlockedCount: string;
    coreAccess: string;
    tierLabel: string;
    requiresTier: string;
    failureMode: string;
    tacticalProtocol: string;
    unlockBtn: string;
    domains: Record<MentalModelItem["domain"], string>;
  };
  briefs: {
    title: string;
    subtitle: string;
    allCategories: string;
    minRead: string;
    loadShockBtn: string;
    mechanicsHeader: string;
    requiresTier: string;
    categories: Record<ResearchBriefItem["category"], string>;
  };
  modals: {
    licenseTitle: string;
    activateExisting: string;
    activateBtn: string;
    resetFree: string;
    revertedFree: string;
    accessTab: string;
    activateTab: string;
    selectPlanLabel: string;
    planProOption: string;
    planLabOption: string;
    keyPlaceholder: string;
    deactivateBtn: string;
    activeLicensePrefix: string;
    activatedOn: string;
    buyerGuideTitle: string;
    buyerGuideSteps: [string, string, string];
    getProBtn: string;
    getLabBtn: string;
    alreadyHaveKey: string;
    ownerPreviewLabel: string;
    activeBadge: string;
    purchaseCheckout: string;
    includedDefault: string;
    backupTitle: string;
    exportTab: string;
    privacyTab: string;
    backupDesc: string;
    entriesCount: string;
    downloadJson: string;
    importJson: string;
    exportedFeedback: string;
    restoredFeedback: string;
    purgedFeedback: string;
    parseError: string;
    custodyActive: string;
    custodyDesc: string;
    namespacedKeys: string;
    resetBaselineHint: string;
    purgeData: string;
    confirmPurge: string;
    exportPdfBtn: string;
    downloadPdfBtn: string;
    receiptTitle: string;
    loggedAt: string;
    processDiscipline: string;
    statusLabel: string;
    capitalAtRisk: string;
    expectedValue: string;
    refBaseRate: string;
    executionState: string;
    secThesis: string;
    secFalsification: string;
    secPreMortem: string;
    secPostMortem: string;
    documentId: string;
    custodyArchive: string;
    closeModal: string;
    tiers: Record<
      UserTier,
      { name: string; audience: string; cadence: string; limits: string[] }
    >;
    licenseMessages: Record<LicenseMessageCode, string>;
  };
}

const EN: TranslationStrings = {
  tagline: "Cold mechanics of money and the human mind.",
  nav: {
    overview: "Compound Engine",
    overviewSub: "Wealth Gap & Telemetry",
    diagnostic: "Bias Diagnostic",
    diagnosticSub: "4-Axis Calibration",
    stressTest: "Macro Stress Test",
    stressTestSub: "Runway & Solvency",
    ledger: "Decision Ledger",
    ledgerSub: "Pre-Mortem Accounting",
    mentalModels: "Mental Models",
    mentalModelsSub: "Quantitative Codex",
    researchBriefs: "Forensic Briefs",
    researchBriefsSub: "Case Studies",
  },
  sidebar: {
    clientCustody: "CLIENT CUSTODY",
    localOnly: "LOCAL-ONLY",
    accessLevel: "ACCESS LEVEL",
    footerNote: "Deterministic engine · Zero telemetry",
    tiers: { FREE: "FREE", PRO: "PRO", LAB: "LAB" },
  },
  topbar: {
    tierFree: "FREE DIAGNOSTIC",
    tierPro: "PRO TACTICAL PASS",
    tierLab: "FORENSIC LAB SUBSCRIBER",
    rationalityIndex: "Rationality Index",
    rationalityShort: "RI",
    privacyShield: "Privacy Shield: Local-Only",
    backupData: "Backup Data",
    upgradeKey: "Upgrade / Activate Key",
    activateShort: "Activate",
    selectLanguage: "Language",
    searchLanguage: "Search global languages...",
    openMenu: "Open navigation menu",
    noLanguageMatch: "No matching language.",
  },
  overview: {
    title: "Compound Mechanics & Behavioral Drag",
    subtitle:
      "Quantify the geometric cost of panic selling, FOMO chasing, and fee leakage over multi-decade compounding horizons.",
    nominalBtn: "Nominal Dollars",
    realBtn: "Real Purchasing Power",
    kpiRationalBaseline: "Rational Baseline",
    kpiBehavioralCost: "Compounding Behavioral Cost",
    kpiRationalityIndex: "Composite Rationality Index",
    kpiSurvivalHorizon: "Stressed Survival Horizon",
    contributed: "Contributed",
    wealthRetained: "Wealth retained",
    diagLabel: "Diag",
    ledgerLabel: "Ledger",
    monthsLabel: "Months",
    regimeStatus: "Regime status",
    yrsUnit: "yrs",
    perYrUnit: "yr",
    inputsTitle: "Friction & Capital Inputs",
    reset: "Reset",
    initialCapital: "Initial Capital ($)",
    monthlyAdd: "Monthly Add ($)",
    horizon: "Compounding Horizon",
    grossReturn: "Gross Expected Return",
    timingDrag: "Behavioral Timing Drag",
    feeDrag: "Fee & Turnover Tax Leakage",
    cpiErosion: "Assumed CPI Erosion",
    totalFriction: "Total effective annual friction:",
    chartBaseline: "Rational Baseline",
    chartDragged: "Behavioral + Fee Drag",
    chartGap: "Compounding Erosion Gap",
    chartYr: "YR",
    chartBaselineShort: "Baseline",
    chartDraggedShort: "Dragged",
    chartDragCostShort: "Drag Cost",
    chartScaleCeiling: "Scale ceiling",
    chartNominal: "Nominal",
    chartReal: "Inflation-Adjusted Real",
    chartHoverHint: "Hover curve columns for exact annual variance",
    quickDiagnosticTitle: "Calibrate 4-Axis Bias Profile",
    quickDiagnosticDesc:
      "Measure loss aversion, herding contagion, overconfidence, and hyperbolic time preference.",
    quickStressTitle: "Run Systemic Macro Stress Test",
    quickStressDesc:
      "Audit liquidity runway against stagflation, rate spikes, and credit haircuts.",
    quickLedgerTitle: "Log Pre-Mortem Decision Entry",
    quickLedgerDesc:
      "Lock falsification triggers before deploying capital and export PDF receipts.",
  },
  diagnostic: {
    title: "4-Axis Behavioral Bias Diagnostic",
    subtitle:
      "Clinical decision calibration measuring susceptibility to loss aversion, herding contagion, overconfidence, and hyperbolic time discounting.",
    printReport: "Print Report (PDF)",
    retake: "Recalibrate Assessment",
    viewReport: "View Current Report",
    dossierKicker: "BEHAVIORAL CALIBRATION DOSSIER",
    scoreHeading: "Overall Cognitive Discipline Score",
    overallBaseline: "Composite Diagnostic Baseline",
    progress: "Progress",
    scenariosCalibrated: "scenarios calibrated",
    scenarioLabel: "SCENARIO",
    recorded: "Recorded",
    incompleteError: "Complete all diagnostic scenarios before submitting.",
    submitBtn: "Compute 4-Axis Calibration Report",
    axes: {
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
    },
    interpHigh: "Disciplined mechanical execution.",
    interpMid: "Moderate behavioral vulnerability. Pre-commitment rules recommended.",
    interpLow: "Severe cognitive leakage. High probability of destructive action under volatility.",
  },
  stress: {
    title: "Systemic Macro-Micro Stress Tester",
    subtitle:
      "Simulate simultaneous asset drawdowns, collateral liquidity haircuts, income compression, and floating-rate debt shocks on your real balance sheet.",
    resetBaseline: "Reset Baseline",
    selectRegime: "Select Macroeconomic Regime Shock",
    balanceSheetTitle: "Micro Balance Sheet Structure",
    liquidCash: "Liquid Cash & T-Bills ($)",
    riskPortfolio: "Risk Portfolio Value ($)",
    monthlyIncome: "Monthly Net Income ($)",
    monthlyBurn: "Monthly Essential Burn ($)",
    floatingDebt: "Floating-Rate Debt ($)",
    debtApr: "Current Debt APR (%)",
    verdictTitle: "Stressed Runway & Solvency Verdict",
    liquidityHaircut: "Liquidity haircut",
    stressedPortfolio: "Stressed Portfolio",
    effectiveBuffer: "Effective Liquid Buffer",
    stressedCashflow: "Stressed Net Cashflow",
    zeroIncomeRunway: "Zero-Income Burn Runway",
    perMoUnit: "/mo",
    moUnit: "mo",
    eqShort: "EQ",
    incShort: "Inc",
    gaugeSurplus: "SURPLUS COVERAGE",
    gaugeDeficit: "DEFICIT RUNWAY",
    failureDiagnosis: "FAILURE DIAGNOSIS:",
    classifications: {
      ROBUST: "ROBUST",
      STRAINED: "STRAINED",
      FRAGILE: "FRAGILE",
      INSOLVENT: "INSOLVENT",
    },
    failureModes: {
      ROBUST: "Cashflow surplus covers stressed obligations with resilient liquidity buffer.",
      STRAINED:
        "Moderate buffer compression; avoid illiquid commitments until liquid cash >= 12x stressed monthly burn.",
      FRAGILE:
        "High sensitivity to income shock or floating-rate spikes; non-core risk exposure threatens forced selling.",
      INSOLVENT:
        "Immediate forced-liquidation risk: stressed burn exhausts liquid reserves inside 90 days.",
    },
  },
  ledger: {
    title: "Pre-Mortem Decision Ledger",
    subtitle:
      "Enforce falsification triggers and reference-class base rates before deploying capital. Print verifiable PDF receipts for every thesis.",
    logEntry: "Log Pre-Mortem Entry",
    cancelEntry: "Cancel New Entry",
    meanDiscipline: "Mean Process Discipline",
    loggedDecisions: "LOGGED DECISIONS",
    searchPlaceholder: "Filter by thesis, asset, or title...",
    filterAll: "ALL",
    printReceipt: "Pre-Mortem Receipt (PDF)",
    commitEntry: "Commit Pre-Mortem Entry",
    thesis: "THESIS",
    falsification: "FALSIFICATION TRIGGER",
    preMortem: "PRE-MORTEM FAILURE",
    formTitle: "New Pre-Mortem Allocation Contract",
    formHint: "Auto-scored by falsification rigor & emotional state",
    fieldTitle: "Decision Title *",
    fieldDomain: "Asset Class / Domain",
    fieldCapital: "Capital At Risk ($)",
    fieldEv: "Expected Return (%)",
    fieldBaseRate: "Ref. Base Rate (%)",
    fieldEmotion: "Cognitive State",
    emotionCalm: "Calm / Analytical",
    emotionFomo: "FOMO Urgency",
    emotionPanic: "Loss Panic",
    emotionEuphoric: "Euphoric Conviction",
    fieldThesis: "Core Allocation Thesis *",
    fieldFalsification: "Hard Falsification Trigger *",
    fieldPreMortem: "Pre-Mortem Failure Scenario *",
    placeholderTitle: "e.g. Establish 10% position in short-duration TIPS",
    placeholderThesis: "State the structural mechanism creating positive expected value...",
    placeholderFalsification: "Exact metric or event that forces mechanical exit...",
    placeholderPreMortem: "Assume 12 months from now this lost 40%. What broke?",
    mandatoryError:
      "Title, Thesis, Falsification Trigger, and Pre-Mortem Failure Scenario are all mandatory.",
    cancelBtn: "Cancel",
    emptyFilter: "No decision entries match the current filter.",
    logFirstBtn: "Log First Pre-Mortem",
    riskLabel: "Risk",
    baseRateLabel: "Base Rate",
    disciplineLabel: "DISCIPLINE",
    stateLabel: "STATE",
    sparklineTitle: "Process Discipline Trajectory",
    sparklineEmpty: "Log at least 1 Pre-Mortem entry to plot rationality trend.",
    deleteEntry: "Delete decision",
    printPdfBtn: "Print to PDF",
    downloadPdfBtn: "Download PDF",
    pdfReportSubtitle: "Pre-Mortem Decision Ledger Report",
    totalCapitalLabel: "Total Capital at Risk",
    statuses: {
      OPEN: "OPEN",
      VALIDATED: "VALIDATED",
      FALSIFIED: "FALSIFIED",
    },
    emotions: {
      CALM_ANALYTICAL: "Calm / Analytical",
      FOMO_URGENCY: "FOMO Urgency",
      LOSS_PANIC: "Loss Panic",
      EUPHORIC_CONVICTION: "Euphoric Conviction",
    },
  },
  models: {
    title: "Mental Models Codex",
    subtitle:
      "First-principles mathematical invariants and behavioral failure modes governing capital compounding and ruin avoidance.",
    searchPlaceholder: "Search formula, bias, or mechanic...",
    allDomains: "All",
    unlockedCount: "models unlocked",
    coreAccess: "CORE ACCESS",
    tierLabel: "TIER",
    requiresTier: "Requires",
    failureMode: "FAILURE MODE:",
    tacticalProtocol: "TACTICAL PROTOCOL:",
    unlockBtn: "Unlock",
    domains: {
      Behavioral: "Behavioral",
      Quantitative: "Quantitative",
      "Macro-Systemic": "Macro-Systemic",
      "Risk Mechanics": "Risk Mechanics",
    },
  },
  briefs: {
    title: "Forensic Research Briefs",
    subtitle:
      "Historical post-mortems of liquidity cascades, correlation spikes, and behavioral order-flow traps. Inject any brief's macro shock directly into your Stress Tester.",
    allCategories: "All",
    minRead: "min",
    loadShockBtn: "Load Shock into Stress Tester",
    mechanicsHeader: "FORENSIC MECHANICS BREAKDOWN",
    requiresTier: "Requires",
    categories: {
      "Liquidity Cascade": "Liquidity Cascade",
      "Behavioral Contagion": "Behavioral Contagion",
      "Sovereign Rates": "Sovereign Rates",
      "Leverage & Convexity": "Leverage & Convexity",
    },
  },
  modals: {
    licenseTitle: "Access Tier & License Activation",
    activateExisting: "Activate Existing License Key",
    activateBtn: "Activate Key",
    resetFree: "Reset Free",
    revertedFree: "Reverted to Free Diagnostic tier.",
    accessTab: "Get Instant Access",
    activateTab: "Activate License Key",
    selectPlanLabel: "Select Purchased Whop Plan",
    planProOption: "Tactical Pass — {price} (Pro · Full Access)",
    planLabOption: "Forensic Lab — {price} (Full Access)",
    keyPlaceholder: "Paste your unique Whop license key...",
    deactivateBtn: "Deactivate / Switch Key",
    activeLicensePrefix: "LICENSE",
    activatedOn: "Activated",
    buyerGuideTitle: "How Whop License Activation Works",
    buyerGuideSteps: [
      "Complete checkout on Whop for Tactical Pass ({proPrice}) or Forensic Lab ({labPrice}).",
      "Open the Software app inside your Whop dashboard immediately after checkout to copy your unique auto-generated License Key.",
      "Return here, select your purchased tier in the 'Activate License Key' tab, paste your unique key, and unlock the terminal.",
    ],
    getProBtn: "Get Tactical Pass — {price}",
    getLabBtn: "Get Forensic Lab — {price}",
    alreadyHaveKey: "Already purchased? Activate your unique Whop license key",
    ownerPreviewLabel: "OWNER PREVIEW SESSION",
    activeBadge: "ACTIVE",
    purchaseCheckout: "Purchase via Checkout",
    includedDefault: "Included by default",
    backupTitle: "Custody & JSON Backup Engine",
    exportTab: "JSON Export / Import",
    privacyTab: "Privacy Shield & Storage Inspector",
    backupDesc:
      "Zero cloud servers store your balance sheet or decision ledger. Export a portable JSON archive before clearing browser storage or migrating terminals.",
    entriesCount: "entries",
    downloadJson: "Download JSON Backup",
    importJson: "Import JSON Backup",
    exportedFeedback: "Exported full local JSON backup archive.",
    restoredFeedback: "Restored backup entries and simulation parameters.",
    purgedFeedback: "Cleared all localStorage keys and restored factory baseline.",
    parseError: "Failed to parse JSON backup file.",
    custodyActive: "100% Client-Side Custody Active",
    custodyDesc:
      "All financial parameters, bias diagnostics, and pre-mortem entries remain strictly inside your browser's localStorage namespace. No analytics trackers or external persistence APIs are invoked.",
    namespacedKeys: "NAMESPACED KEYS",
    resetBaselineHint: "Reset all local storage to default institutional baseline.",
    purgeData: "Purge Local Data",
    confirmPurge: "Confirm Purge Local Storage",
    exportPdfBtn: "Export / Print PDF",
    downloadPdfBtn: "Download PDF",
    receiptTitle: "Pre-Mortem Decision Record",
    loggedAt: "Logged",
    processDiscipline: "PROCESS DISCIPLINE",
    statusLabel: "STATUS",
    capitalAtRisk: "Capital At Risk",
    expectedValue: "Expected Value",
    refBaseRate: "Reference Base Rate",
    executionState: "Execution State",
    secThesis: "1. Core Allocation Thesis",
    secFalsification: "2. Hard Falsification Trigger",
    secPreMortem: "3. Pre-Mortem Failure Scenario",
    secPostMortem: "4. Post-Mortem Audit Notes",
    documentId: "DOCUMENT ID",
    custodyArchive: "CUSTODY: CLIENT LOCAL ARCHIVE",
    closeModal: "Close modal",
    tiers: {
      FREE: {
        name: "Free Diagnostic",
        audience: "For individual calibration",
        cadence: "Permanent local access",
        limits: [
          "Compound Wealth & Drag Simulator",
          "Full 12-question 4-Axis Diagnostic",
          "Unlimited Pre-Mortem Decision Ledger",
          "4 Core Mental Models + 2 Research Briefs",
        ],
      },
      PRO: {
        name: "C-Sharp Tactical Pass",
        audience: "For disciplined allocators",
        cadence: "One-Time Payment",
        limits: [
          "100% of all 6 terminal modules unlocked",
          "Full Mental Models Codex (8/8 models)",
          "All 5 Forensic Briefs (incl. LTCM & 1970s)",
          "1-Click Shock Injection & full PDF exports",
        ],
      },
      LAB: {
        name: "C-Sharp Forensic Lab",
        audience: "For systematic risk operators",
        cadence: "Monthly Subscription",
        limits: [
          "All Tactical Pass capabilities",
          "Full Mental Models Codex unlocked",
          "LTCM 1998 & 1970s Stagflation Briefs",
          "1-Click Shock Preset Injection from Briefs",
        ],
      },
    },
    licenseMessages: {
      empty: "Enter your unique Whop license key.",
      labUnlocked: "C-Sharp Forensic Lab access unlocked.",
      proUnlocked: "C-Sharp Tactical Pass unlocked.",
      serverVerified: "Verified via Whop license API.",
      rejected: "License key rejected by Whop verification API.",
      unreachable: "Unable to reach Whop verification endpoint.",
      labLocal: "Forensic Lab Whop license key verified.",
      proLocal: "Tactical Pass Whop license key verified.",
      unrecognized: "Invalid Whop license key format. Paste your unique 12–64 character key from the Whop Software app.",
    },
  },
};

const ID: TranslationStrings = {
  tagline: "Mekanika dingin uang dan pikiran manusia.",
  nav: {
    overview: "Mesin Kompon",
    overviewSub: "Kesenjangan Kekayaan",
    diagnostic: "Diagnostik Bias",
    diagnosticSub: "Kalibrasi 4-Sumbu",
    stressTest: "Uji Stres Makro",
    stressTestSub: "Runway & Solvabilitas",
    ledger: "Buku Keputusan",
    ledgerSub: "Akuntansi Pre-Mortem",
    mentalModels: "Model Mental",
    mentalModelsSub: "Kodeks Kuantitatif",
    researchBriefs: "Riset Forensik",
    researchBriefsSub: "Studi Kasus",
  },
  sidebar: {
    clientCustody: "KUSTODI KLIEN",
    localOnly: "LOKAL SAJA",
    accessLevel: "TINGKAT AKSES",
    footerNote: "Mesin deterministik · Tanpa telemetri",
    tiers: { FREE: "GRATIS", PRO: "PRO", LAB: "LAB" },
  },
  topbar: {
    tierFree: "DIAGNOSTIK GRATIS",
    tierPro: "PAS TAKTIS PRO",
    tierLab: "PELANGGAN LAB FORENSIK",
    rationalityIndex: "Indeks Rasionalitas",
    rationalityShort: "IR",
    privacyShield: "Perisai Privasi: Lokal Saja",
    backupData: "Cadangkan Data",
    upgradeKey: "Tingkatkan / Aktifkan Kunci",
    activateShort: "Aktivasi",
    selectLanguage: "Bahasa",
    searchLanguage: "Cari bahasa global...",
    openMenu: "Buka menu navigasi",
    noLanguageMatch: "Tidak ada bahasa yang cocok.",
  },
  overview: {
    title: "Mekanika Kompon & Beban Perilaku",
    subtitle:
      "Kuantifikasi biaya geometris dari panic selling, FOMO, dan kebocoran biaya dalam horizon investasi puluhan tahun.",
    nominalBtn: "Dolar Nominal",
    realBtn: "Daya Beli Riil",
    kpiRationalBaseline: "Baseline Rasional",
    kpiBehavioralCost: "Biaya Kompon Perilaku",
    kpiRationalityIndex: "Indeks Rasionalitas Komposit",
    kpiSurvivalHorizon: "Horizon Bertahan Stres",
    contributed: "Terkontribusi",
    wealthRetained: "Kekayaan bertahan",
    diagLabel: "Diag",
    ledgerLabel: "Buku",
    monthsLabel: "Bulan",
    regimeStatus: "Status rezim",
    yrsUnit: "thn",
    perYrUnit: "thn",
    inputsTitle: "Input Friksi & Modal",
    reset: "Atur Ulang",
    initialCapital: "Modal Awal ($)",
    monthlyAdd: "Setoran Bulanan ($)",
    horizon: "Horizon Kompon",
    grossReturn: "Imbal Hasil Kotor",
    timingDrag: "Beban Timing Perilaku",
    feeDrag: "Kebocoran Biaya & Pajak",
    cpiErosion: "Asumsi Erosi Inflasi",
    totalFriction: "Total friksi tahunan efektif:",
    chartBaseline: "Baseline Rasional",
    chartDragged: "Beban Perilaku + Biaya",
    chartGap: "Celah Erosi Kompon",
    chartYr: "THN",
    chartBaselineShort: "Baseline",
    chartDraggedShort: "Terbebani",
    chartDragCostShort: "Biaya Beban",
    chartScaleCeiling: "Batas skala",
    chartNominal: "Nominal",
    chartReal: "Riil Disesuaikan Inflasi",
    chartHoverHint: "Arahkan kursor ke grafik untuk varians tahunan",
    quickDiagnosticTitle: "Kalibrasi Profil Bias 4-Sumbu",
    quickDiagnosticDesc:
      "Ukur loss aversion, perilaku ikut-ikutan, overconfidence, dan preferensi waktu hiperbolik.",
    quickStressTitle: "Jalankan Uji Stres Makro Sistemik",
    quickStressDesc:
      "Audit ketahanan likuiditas terhadap stagflasi, lonjakan suku bunga, dan krisis kredit.",
    quickLedgerTitle: "Catat Keputusan Pre-Mortem",
    quickLedgerDesc:
      "Kunci pemicu falsifikasi sebelum menempatkan modal dan ekspor tanda terima PDF.",
  },
  diagnostic: {
    title: "Diagnostik Bias Perilaku 4-Sumbu",
    subtitle:
      "Kalibrasi keputusan klinis yang mengukur kerentanan terhadap keengganan rugi, penularan kawanan, kepercayaan diri berlebih, dan diskonto waktu hiperbolik.",
    printReport: "Cetak Laporan (PDF)",
    retake: "Kalibrasi Ulang",
    viewReport: "Lihat Laporan Saat Ini",
    dossierKicker: "DOSIR KALIBRASI PERILAKU",
    scoreHeading: "Skor Disiplin Kognitif Keseluruhan",
    overallBaseline: "Baseline Diagnostik Komposit",
    progress: "Progres",
    scenariosCalibrated: "skenario terkalibrasi",
    scenarioLabel: "SKENARIO",
    recorded: "Tercatat",
    incompleteError: "Selesaikan seluruh skenario diagnostik sebelum menghitung laporan.",
    submitBtn: "Hitung Laporan Kalibrasi 4-Sumbu",
    axes: {
      lossAversion: {
        label: "Keengganan Rugi & Asimetri Penurunan",
        shortLabel: "Keengganan Rugi",
      },
      herdingBias: {
        label: "Bias Keterkinian & Penularan Kawanan",
        shortLabel: "Kontrol Kawanan",
      },
      overconfidence: {
        label: "Kepercayaan Diri Berlebih & Kalibrasi",
        shortLabel: "Kalibrasi",
      },
      hyperbolicDiscounting: {
        label: "Preferensi Waktu Hiperbolik",
        shortLabel: "Disiplin Waktu",
      },
    },
    interpHigh: "Eksekusi mekanis yang sangat disiplin.",
    interpMid: "Kerentanan perilaku moderat. Aturan pra-komitmen sangat disarankan.",
    interpLow: "Kebocoran kognitif serius. Probabilitas tinggi bertindak destruktif saat volatilitas.",
  },
  stress: {
    title: "Penguji Stres Makro-Mikro Sistemik",
    subtitle:
      "Simulasikan penurunan nilai aset, haircut likuiditas jaminan, kompresi pendapatan, dan lonjakan bunga utang mengambang pada neraca Anda.",
    resetBaseline: "Atur Ulang Baseline",
    selectRegime: "Pilih Guncangan Rezim Makroekonomi",
    balanceSheetTitle: "Struktur Neraca Mikro",
    liquidCash: "Kas Likuid & T-Bills ($)",
    riskPortfolio: "Nilai Portofolio Berisiko ($)",
    monthlyIncome: "Pendapatan Bersih Bulanan ($)",
    monthlyBurn: "Pengeluaran Pokok Bulanan ($)",
    floatingDebt: "Utang Bunga Mengambang ($)",
    debtApr: "Bunga Utang Saat Ini (%)",
    verdictTitle: "Vonis Runway Stres & Solvabilitas",
    liquidityHaircut: "Haircut likuiditas",
    stressedPortfolio: "Portofolio Tertekan",
    effectiveBuffer: "Penyangga Likuid Efektif",
    stressedCashflow: "Arus Kas Bersih Stres",
    zeroIncomeRunway: "Runway Tanpa Pendapatan",
    perMoUnit: "/bln",
    moUnit: "bln",
    eqShort: "EKU",
    incShort: "Pndpt",
    gaugeSurplus: "CAKUPAN SURPLUS",
    gaugeDeficit: "RUNWAY DEFISIT",
    failureDiagnosis: "DIAGNOSIS KEGAGALAN:",
    classifications: {
      ROBUST: "KUAT (ROBUST)",
      STRAINED: "TERTEKAN (STRAINED)",
      FRAGILE: "RAPUH (FRAGILE)",
      INSOLVENT: "INSOLVEN",
    },
    failureModes: {
      ROBUST: "Surplus arus kas menutup kewajiban tertekan dengan penyangga likuiditas tangguh.",
      STRAINED:
        "Kompresi penyangga moderat; hindari komitmen tak likuid hingga kas >= 12x pengeluaran bulanan stres.",
      FRAGILE:
        "Sensitivitas tinggi terhadap guncangan pendapatan atau lonjakan bunga; risiko penjualan paksa meningkat.",
      INSOLVENT:
        "Risiko likuidasi paksa segera: pengeluaran stres menghabiskan cadangan likuid di bawah 90 hari.",
    },
  },
  ledger: {
    title: "Buku Besar Keputusan Pre-Mortem",
    subtitle:
      "Tetapkan pemicu falsifikasi dan tingkat dasar referensi sebelum menempatkan modal. Cetak tanda terima PDF untuk setiap tesis.",
    logEntry: "Catat Entri Pre-Mortem",
    cancelEntry: "Batalkan Entri",
    meanDiscipline: "Rata-rata Disiplin Proses",
    loggedDecisions: "KEPUTUSAN TERCATAT",
    searchPlaceholder: "Filter berdasarkan tesis, aset, atau judul...",
    filterAll: "SEMUA",
    printReceipt: "Tanda Terima Pre-Mortem (PDF)",
    commitEntry: "Simpan Entri Pre-Mortem",
    thesis: "TESIS",
    falsification: "PEMICU FALSIFIKASI",
    preMortem: "SKENARIO KEGAGALAN PRE-MORTEM",
    formTitle: "Kontrak Alokasi Pre-Mortem Baru",
    formHint: "Dinilai otomatis berdasarkan ketajaman falsifikasi & emosi",
    fieldTitle: "Judul Keputusan *",
    fieldDomain: "Kelas Aset / Domain",
    fieldCapital: "Modal Berisiko ($)",
    fieldEv: "Imbal Hasil Ekspektasi (%)",
    fieldBaseRate: "Tingkat Dasar Ref. (%)",
    fieldEmotion: "Kondisi Kognitif",
    emotionCalm: "Tenang / Analitis",
    emotionFomo: "Urgensi FOMO",
    emotionPanic: "Panik Kerugian",
    emotionEuphoric: "Keyakinan Euforia",
    fieldThesis: "Tesis Alokasi Inti *",
    fieldFalsification: "Pemicu Falsifikasi Keras *",
    fieldPreMortem: "Skenario Kegagalan Pre-Mortem *",
    placeholderTitle: "mis. Tempatkan posisi 10% di obligasi jangka pendek TIPS",
    placeholderThesis: "Jelaskan mekanisme struktural yang menciptakan nilai ekspektasi positif...",
    placeholderFalsification: "Metrik pasti atau kejadian yang memaksa keluar secara mekanis...",
    placeholderPreMortem: "Asumsikan 12 bulan ke depan posisi ini rugi 40%. Apa yang rusak?",
    mandatoryError:
      "Judul, Tesis, Pemicu Falsifikasi, dan Skenario Kegagalan Pre-Mortem wajib diisi.",
    cancelBtn: "Batal",
    emptyFilter: "Tidak ada entri keputusan yang cocok dengan filter saat ini.",
    logFirstBtn: "Catat Pre-Mortem Pertama",
    riskLabel: "Risiko",
    baseRateLabel: "Tingkat Dasar",
    disciplineLabel: "DISIPLIN",
    stateLabel: "KONDISI",
    sparklineTitle: "Lintasan Disiplin Proses",
    sparklineEmpty: "Catat minimal 1 entri Pre-Mortem untuk menampilkan tren.",
    deleteEntry: "Hapus keputusan",
    printPdfBtn: "Cetak ke PDF",
    downloadPdfBtn: "Unduh PDF",
    pdfReportSubtitle: "Laporan Buku Keputusan Pre-Mortem",
    totalCapitalLabel: "Total Modal Berisiko",
    statuses: {
      OPEN: "TERBUKA",
      VALIDATED: "TERVALIDASI",
      FALSIFIED: "TERFALSIFIKASI",
    },
    emotions: {
      CALM_ANALYTICAL: "Tenang / Analitis",
      FOMO_URGENCY: "Urgensi FOMO",
      LOSS_PANIC: "Panik Kerugian",
      EUPHORIC_CONVICTION: "Keyakinan Euforia",
    },
  },
  models: {
    title: "Kodeks Model Mental",
    subtitle:
      "Invarian matematika prinsip pertama dan mode kegagalan perilaku yang mengatur pertumbuhan modal dan pencegahan kehancuran.",
    searchPlaceholder: "Cari rumus, bias, atau mekanika...",
    allDomains: "Semua",
    unlockedCount: "model terbuka",
    coreAccess: "AKSES INTI",
    tierLabel: "TINGKAT",
    requiresTier: "Butuh",
    failureMode: "MODE KEGAGALAN:",
    tacticalProtocol: "PROTOKOL TAKTIS:",
    unlockBtn: "Buka Kunci",
    domains: {
      Behavioral: "Perilaku",
      Quantitative: "Kuantitatif",
      "Macro-Systemic": "Makro-Sistemik",
      "Risk Mechanics": "Mekanika Risiko",
    },
  },
  briefs: {
    title: "Ringkasan Riset Forensik",
    subtitle:
      "Post-mortem historis tentang kaskade likuiditas, lonjakan korelasi, dan jebakan perilaku pasar. Masukkan guncangan makro langsung ke Penguji Stres.",
    allCategories: "Semua",
    minRead: "mnt",
    loadShockBtn: "Muat Guncangan ke Uji Stres",
    mechanicsHeader: "RINCIAN MEKANIKA FORENSIK",
    requiresTier: "Butuh",
    categories: {
      "Liquidity Cascade": "Kaskade Likuiditas",
      "Behavioral Contagion": "Penularan Perilaku",
      "Sovereign Rates": "Suku Bunga Berdaulat",
      "Leverage & Convexity": "Leverage & Konveksitas",
    },
  },
  modals: {
    licenseTitle: "Tingkat Akses & Aktivasi Lisensi",
    activateExisting: "Aktifkan Kunci Lisensi yang Ada",
    activateBtn: "Aktifkan Kunci",
    resetFree: "Reset Gratis",
    revertedFree: "Dikembalikan ke tingkat Diagnostik Gratis.",
    accessTab: "Dapatkan Akses Instan",
    activateTab: "Aktifkan Kunci Lisensi",
    selectPlanLabel: "Pilih Paket Whop yang Dibeli",
    planProOption: "Tactical Pass — {price} (Pro · Akses Penuh)",
    planLabOption: "Forensic Lab — {price} (Akses Penuh)",
    keyPlaceholder: "Tempel kunci lisensi Whop unik Anda...",
    deactivateBtn: "Nonaktifkan / Ganti Kunci",
    activeLicensePrefix: "LISENSI",
    activatedOn: "Diaktifkan",
    buyerGuideTitle: "Panduan Aktivasi Kunci Whop Software",
    buyerGuideSteps: [
      "Selesaikan checkout di Whop untuk Tactical Pass ({proPrice}) atau Forensic Lab ({labPrice}).",
      "Buka aplikasi Software di dasbor Whop Anda segera setelah checkout untuk menyalin Kunci Lisensi unik yang dibuat otomatis.",
      "Kembali ke sini, pilih paket yang Anda beli di tab 'Aktifkan Kunci Lisensi', tempel kunci unik Anda, lalu buka terminal.",
    ],
    getProBtn: "Beli Tactical Pass — {price}",
    getLabBtn: "Beli Forensic Lab — {price}",
    alreadyHaveKey: "Sudah membeli? Aktifkan kunci lisensi Whop unik Anda",
    ownerPreviewLabel: "SESI PRATINJAU PEMILIK",
    activeBadge: "AKTIF",
    purchaseCheckout: "Beli via Checkout",
    includedDefault: "Termasuk secara default",
    backupTitle: "Kustodi & Mesin Cadangan JSON",
    exportTab: "Ekspor / Impor JSON",
    privacyTab: "Perisai Privasi & Inspektur Penyimpanan",
    backupDesc:
      "Tidak ada server cloud yang menyimpan neraca atau buku keputusan Anda. Ekspor arsip JSON portabel sebelum membersihkan browser.",
    entriesCount: "entri",
    downloadJson: "Unduh Cadangan JSON",
    importJson: "Impor Cadangan JSON",
    exportedFeedback: "Berhasil mengekspor arsip cadangan JSON lokal.",
    restoredFeedback: "Berhasil memulihkan entri keputusan dan parameter simulasi.",
    purgedFeedback: "Seluruh kunci localStorage dibersihkan dan dikembalikan ke awal.",
    parseError: "Gagal mengurai file cadangan JSON.",
    custodyActive: "Kustodi 100% Sisi Klien Aktif",
    custodyDesc:
      "Seluruh parameter keuangan, diagnostik bias, dan entri pre-mortem tetap berada di penyimpanan lokal browser Anda tanpa pelacak analitik.",
    namespacedKeys: "KUNCI PENYIMPANAN",
    resetBaselineHint: "Atur ulang seluruh penyimpanan lokal ke baseline awal.",
    purgeData: "Hapus Data Lokal",
    confirmPurge: "Konfirmasi Hapus Penyimpanan Lokal",
    exportPdfBtn: "Ekspor / Cetak PDF",
    downloadPdfBtn: "Unduh PDF",
    receiptTitle: "Catatan Keputusan Pre-Mortem",
    loggedAt: "Dicatat",
    processDiscipline: "DISIPLIN PROSES",
    statusLabel: "STATUS",
    capitalAtRisk: "Modal Berisiko",
    expectedValue: "Nilai Ekspektasi",
    refBaseRate: "Tingkat Dasar Ref.",
    executionState: "Kondisi Eksekusi",
    secThesis: "1. Tesis Alokasi Inti",
    secFalsification: "2. Pemicu Falsifikasi Keras",
    secPreMortem: "3. Skenario Kegagalan Pre-Mortem",
    secPostMortem: "4. Catatan Audit Post-Mortem",
    documentId: "ID DOKUMEN",
    custodyArchive: "KUSTODI: ARSIP LOKAL KLIEN",
    closeModal: "Tutup jendela",
    tiers: {
      FREE: {
        name: "Diagnostik Gratis",
        audience: "Untuk kalibrasi individu",
        cadence: "Akses lokal permanen",
        limits: [
          "Simulator Kompon Kekayaan & Beban",
          "Diagnostik 4-Sumbu Lengkap (12 Soal)",
          "Buku Keputusan Pre-Mortem Tanpa Batas",
          "4 Model Mental Inti + 2 Riset Forensik",
        ],
      },
      PRO: {
        name: "C-Sharp Tactical Pass",
        audience: "Untuk pengelola modal disiplin",
        cadence: "Pembayaran Sekali Bayar",
        limits: [
          "100% seluruh 6 modul terminal terbuka",
          "Seluruh Kodeks Model Mental (8/8 model)",
          "Semua 5 Riset Forensik (termasuk LTCM & 1970-an)",
          "Injeksi Guncangan 1-Klik & ekspor PDF penuh",
        ],
      },
      LAB: {
        name: "C-Sharp Forensic Lab",
        audience: "Untuk operator risiko sistematis",
        cadence: "Langganan Bulanan",
        limits: [
          "Semua kemampuan Tactical Pass",
          "Seluruh Kodeks Model Mental terbuka",
          "Riset LTCM 1998 & Stagflasi 1970-an",
          "Injeksi Preset Guncangan 1-Klik dari Riset",
        ],
      },
    },
    licenseMessages: {
      empty: "Masukkan kunci lisensi Whop unik Anda.",
      labUnlocked: "Akses C-Sharp Forensic Lab dibuka.",
      proUnlocked: "C-Sharp Tactical Pass dibuka.",
      serverVerified: "Terverifikasi melalui API lisensi Whop.",
      rejected: "Kunci lisensi ditolak oleh API verifikasi Whop.",
      unreachable: "Tidak dapat menghubungi server verifikasi Whop.",
      labLocal: "Kunci lisensi Whop Forensic Lab terverifikasi.",
      proLocal: "Kunci lisensi Whop Tactical Pass terverifikasi.",
      unrecognized: "Format kunci lisensi Whop tidak valid. Tempel kunci unik 12–64 karakter dari aplikasi Whop Software.",
    },
  },
};

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

function mergeSection<T extends Record<string, unknown>>(
  base: T,
  override?: DeepPartial<T>
): T {
  if (!override) return base;
  const result = { ...base };
  for (const key of Object.keys(override) as (keyof T)[]) {
    const val = override[key];
    if (val === undefined) continue;
    const baseVal = base[key];
    if (
      val &&
      typeof val === "object" &&
      !Array.isArray(val) &&
      baseVal &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal)
    ) {
      result[key] = mergeSection(
        baseVal as Record<string, unknown>,
        val as Record<string, unknown>
      ) as T[keyof T];
    } else {
      result[key] = val as T[keyof T];
    }
  }
  return result;
}

function mergeStrings(
  overrides: DeepPartial<TranslationStrings>
): TranslationStrings {
  return {
    tagline: overrides.tagline ?? EN.tagline,
    nav: mergeSection(EN.nav, overrides.nav),
    sidebar: mergeSection(EN.sidebar, overrides.sidebar),
    topbar: mergeSection(EN.topbar, overrides.topbar),
    overview: mergeSection(EN.overview, overrides.overview),
    diagnostic: mergeSection(EN.diagnostic, overrides.diagnostic),
    stress: mergeSection(EN.stress, overrides.stress),
    ledger: mergeSection(EN.ledger, overrides.ledger),
    models: mergeSection(EN.models, overrides.models),
    briefs: mergeSection(EN.briefs, overrides.briefs),
    modals: mergeSection(EN.modals, overrides.modals),
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  en: EN,
  id: ID,
  zh: {
    tagline: "金钱与人类心智的冷峻机制。",
    nav: {
      overview: "复利引擎",
      overviewSub: "财富差距与遥测",
      diagnostic: "偏差诊断",
      diagnosticSub: "四维行为校准",
      stressTest: "宏观压力测试",
      stressTestSub: "生存期与偿付力",
      ledger: "决策账本",
      ledgerSub: "事前验尸记录",
      mentalModels: "思维模型",
      mentalModelsSub: "量化法典",
      researchBriefs: "法医研究简报",
      researchBriefsSub: "历史案例",
    },
    sidebar: {
      clientCustody: "客户端托管",
      localOnly: "仅限本地",
      accessLevel: "访问权限",
      footerNote: "确定性引擎 · 零遥测",
      tiers: { FREE: "免费版", PRO: "专业版", LAB: "实验室" },
    },
    topbar: {
      tierFree: "免费诊断版",
      tierPro: "专业战术通行证",
      tierLab: "法医实验室订阅",
      rationalityIndex: "理性指数",
      rationalityShort: "理性",
      privacyShield: "隐私护盾：仅限本地",
      backupData: "备份数据",
      upgradeKey: "升级 / 激活密钥",
      activateShort: "激活",
      selectLanguage: "语言",
      searchLanguage: "搜索全球语言...",
      openMenu: "打开导航菜单",
      noLanguageMatch: "没有匹配的语言。",
    },
    overview: {
      title: "复利机制与行为损耗",
      subtitle: "量化恐慌抛售、盲目追高与费用漏损在数十年复利周期中的几何成本。",
      nominalBtn: "名义美元",
      realBtn: "实际购买力",
      kpiRationalBaseline: "理性基准",
      kpiBehavioralCost: "行为复利成本",
      kpiRationalityIndex: "综合理性指数",
      kpiSurvivalHorizon: "压力生存周期",
      contributed: "累计投入",
      wealthRetained: "财富保留率",
      diagLabel: "诊断",
      ledgerLabel: "账本",
      monthsLabel: "个月",
      regimeStatus: "情景状态",
      yrsUnit: "年",
      perYrUnit: "年",
      inputsTitle: "摩擦与资本参数",
      reset: "重置",
      initialCapital: "初始资本 ($)",
      monthlyAdd: "每月定投 ($)",
      horizon: "复利周期",
      grossReturn: "预期名义年化回报",
      timingDrag: "行为择时损耗",
      feeDrag: "费用与交易税损耗",
      cpiErosion: "通胀侵蚀假设",
      totalFriction: "有效年化总摩擦：",
      chartBaseline: "理性基准",
      chartDragged: "行为+费用损耗",
      chartGap: "复利侵蚀缺口",
      chartYr: "第",
      chartBaselineShort: "基准",
      chartDraggedShort: "损耗后",
      chartDragCostShort: "损耗成本",
      chartScaleCeiling: "坐标上限",
      chartNominal: "名义值",
      chartReal: "通胀调整实际值",
      chartHoverHint: "悬停曲线列查看逐年精确差异",
      quickDiagnosticTitle: "校准四维偏差档案",
      quickDiagnosticDesc: "评估损失厌恶、羊群效应、过度自信与双曲贴现偏好。",
      quickStressTitle: "运行系统性宏观压力测试",
      quickStressDesc: "针对滞胀、利率飙升与信贷折价审计流动性跑道。",
      quickLedgerTitle: "记录事前验尸决策",
      quickLedgerDesc: "在配置资金前锁定证伪触发条件并导出 PDF 凭证。",
    },
    diagnostic: {
      title: "四维行为偏差诊断",
      subtitle: "临床级决策校准，量化对损失厌恶、羊群传染、过度自信与双曲时间贴现的敏感度。",
      printReport: "打印报告 (PDF)",
      retake: "重新校准评估",
      viewReport: "查看当前报告",
      dossierKicker: "行为校准档案",
      scoreHeading: "综合认知纪律评分",
      overallBaseline: "综合诊断基准",
      progress: "进度",
      scenariosCalibrated: "个情景已校准",
      scenarioLabel: "情景",
      recorded: "已记录",
      incompleteError: "提交前请完成全部诊断情景。",
      submitBtn: "计算四维校准报告",
      axes: {
        lossAversion: {
          label: "损失厌恶与回撤不对称性",
          shortLabel: "损失厌恶",
        },
        herdingBias: {
          label: "近因偏差与羊群传染",
          shortLabel: "羊群控制",
        },
        overconfidence: {
          label: "过度自信与校准偏差",
          shortLabel: "自信校准",
        },
        hyperbolicDiscounting: {
          label: "双曲时间偏好贴现",
          shortLabel: "时间纪律",
        },
      },
      interpHigh: "高度自律的机械化执行。",
      interpMid: "存在中等行为脆弱性，建议采用事前承诺规则。",
      interpLow: "严重认知损耗：高波动环境下极易做出破坏性决策。",
    },
    stress: {
      title: "系统性宏微观压力测试仪",
      subtitle: "在真实资产负债表上同时模拟资产回撤、抵押品流动性折价、收入压缩及浮动利率债务冲击。",
      resetBaseline: "重置基准",
      selectRegime: "选择宏观经济冲击情景",
      balanceSheetTitle: "微观资产负债表结构",
      liquidCash: "现金及短期国债 ($)",
      riskPortfolio: "风险投资组合 ($)",
      monthlyIncome: "月净收入 ($)",
      monthlyBurn: "月刚性支出 ($)",
      floatingDebt: "浮动利率债务 ($)",
      debtApr: "当前债务年利率 (%)",
      verdictTitle: "压力生存期与偿付力评估",
      liquidityHaircut: "流动性折价",
      stressedPortfolio: "承压后组合市值",
      effectiveBuffer: "有效流动缓冲",
      stressedCashflow: "承压月净现金流",
      zeroIncomeRunway: "零收入生存月数",
      perMoUnit: "/月",
      moUnit: "月",
      eqShort: "股票",
      incShort: "收入",
      gaugeSurplus: "现金流盈余覆盖",
      gaugeDeficit: "赤字消耗跑道",
      failureDiagnosis: "失效诊断：",
      classifications: {
        ROBUST: "稳健",
        STRAINED: "承压",
        FRAGILE: "脆弱",
        INSOLVENT: "资不抵债",
      },
      failureModes: {
        ROBUST: "现金流盈余可覆盖压力期刚性支出，并保持充足流动性缓冲。",
        STRAINED: "缓冲空间中度压缩；在流动现金达到承压月支出12倍前应避免非流动性承诺。",
        FRAGILE: "对收入冲击或浮动利率飙升高度敏感；非核心风险敞口存在被迫抛售隐患。",
        INSOLVENT: "存在立即强制平仓风险：承压支出将在90天内耗尽全部流动储备。",
      },
    },
    ledger: {
      title: "事前验尸决策账本",
      subtitle: "在部署资本前强制设定证伪触发器与参考类基准概率，为每项论点打印可验证的 PDF 凭证。",
      logEntry: "记录事前验尸条目",
      cancelEntry: "取消新增",
      meanDiscipline: "平均流程纪律",
      loggedDecisions: "已记录决策",
      searchPlaceholder: "按论点、资产或标题筛选...",
      filterAll: "全部",
      printReceipt: "事前验尸凭据 (PDF)",
      commitEntry: "提交决策记录",
      thesis: "核心论点",
      falsification: "证伪触发条件",
      preMortem: "事前验尸失败情景",
      formTitle: "新建事前验尸配置契约",
      formHint: "根据证伪严谨度与情绪状态自动评分",
      fieldTitle: "决策标题 *",
      fieldDomain: "资产类别 / 领域",
      fieldCapital: "风险资本 ($)",
      fieldEv: "预期回报 (%)",
      fieldBaseRate: "参考基准胜率 (%)",
      fieldEmotion: "认知状态",
      emotionCalm: "冷静 / 分析型",
      emotionFomo: "FOMO 紧迫感",
      emotionPanic: "亏损恐慌",
      emotionEuphoric: "亢奋确信",
      fieldThesis: "核心配置论点 *",
      fieldFalsification: "硬性证伪触发器 *",
      fieldPreMortem: "事前验尸失败推演 *",
      placeholderTitle: "例如：建立10%短久期通胀保值国债仓位",
      placeholderThesis: "陈述产生正期望收益的结构性机制...",
      placeholderFalsification: "强制机械退出的明确指标或触发事件...",
      placeholderPreMortem: "假设12个月后该头寸亏损40%，是哪个环节失效？",
      mandatoryError: "决策标题、核心论点、证伪触发器与事前验尸推演均为必填项。",
      cancelBtn: "取消",
      emptyFilter: "没有符合当前筛选条件的决策记录。",
      logFirstBtn: "记录首条事前验尸",
      riskLabel: "风险敞口",
      baseRateLabel: "基准胜率",
      disciplineLabel: "纪律分",
      stateLabel: "状态",
      sparklineTitle: "流程纪律轨迹",
      sparklineEmpty: "至少记录 1 条事前验尸决策以绘制理性趋势。",
      deleteEntry: "删除决策",
      printPdfBtn: "打印为 PDF",
      downloadPdfBtn: "下载 PDF",
      pdfReportSubtitle: "事前验尸决策账本报告",
      totalCapitalLabel: "风险资本总额",
      statuses: {
        OPEN: "进行中",
        VALIDATED: "已验证",
        FALSIFIED: "已证伪",
      },
      emotions: {
        CALM_ANALYTICAL: "冷静 / 分析型",
        FOMO_URGENCY: "FOMO 紧迫感",
        LOSS_PANIC: "亏损恐慌",
        EUPHORIC_CONVICTION: "亢奋确信",
      },
    },
    models: {
      title: "思维模型法典",
      subtitle: "支配资本复利与规避毁灭的第一性原理数学不变量及行为失效模式。",
      searchPlaceholder: "搜索公式、偏差或机制...",
      allDomains: "全部",
      unlockedCount: "个模型已解锁",
      coreAccess: "核心权限",
      tierLabel: "等级",
      requiresTier: "需要",
      failureMode: "失效模式：",
      tacticalProtocol: "战术协议：",
      unlockBtn: "解锁",
      domains: {
        Behavioral: "行为金融",
        Quantitative: "量化统计",
        "Macro-Systemic": "宏观系统",
        "Risk Mechanics": "风险机制",
      },
    },
    briefs: {
      title: "法医研究简报",
      subtitle: "历史流动性踩踏、相关性飙升与订单流行为陷阱的事后解剖。可将宏观冲击直接注入压力测试仪。",
      allCategories: "全部",
      minRead: "分钟",
      loadShockBtn: "载入压力测试仪",
      mechanicsHeader: "法医机制拆解",
      requiresTier: "需要",
      categories: {
        "Liquidity Cascade": "流动性踩踏",
        "Behavioral Contagion": "行为传染",
        "Sovereign Rates": "主权利率冲击",
        "Leverage & Convexity": "杠杆与凸性",
      },
    },
    modals: {
      licenseTitle: "访问级别与密钥激活",
      activateExisting: "激活现有授权密钥",
      activateBtn: "激活密钥",
      resetFree: "重置免费版",
      revertedFree: "已恢复至免费诊断版。",
      accessTab: "立即获取权限",
      activateTab: "激活授权密钥",
      selectPlanLabel: "选择已购 Whop 方案",
      planProOption: "Tactical Pass — {price}（专业版·全权限）",
      planLabOption: "Forensic Lab — {price}（全权限）",
      keyPlaceholder: "粘贴您的唯一 Whop 授权密钥...",
      deactivateBtn: "停用 / 切换密钥",
      activeLicensePrefix: "授权密钥",
      activatedOn: "激活时间",
      buyerGuideTitle: "Whop 密钥激活步骤",
      buyerGuideSteps: [
        "在 Whop 完成 Tactical Pass（{proPrice}）或 Forensic Lab（{labPrice}）结账。",
        "结账后立即在 Whop 控制台打开 Software 应用，复制系统自动生成的唯一授权密钥。",
        "返回此处，在“激活授权密钥”选项卡中选择您购买的方案并粘贴密钥即可解锁。",
      ],
      getProBtn: "购买 Tactical Pass — {price}",
      getLabBtn: "订阅 Forensic Lab — {price}",
      alreadyHaveKey: "已购买？激活您的唯一 Whop 授权密钥",
      ownerPreviewLabel: "所有者预览模式",
      activeBadge: "已激活",
      purchaseCheckout: "前往购买",
      includedDefault: "默认包含",
      backupTitle: "托管与 JSON 备份引擎",
      exportTab: "JSON 导出 / 导入",
      privacyTab: "隐私护盾与存储检查器",
      backupDesc: "零云端服务器存储您的资产负债表或决策账本。清理浏览器存储前请导出便携 JSON 备份。",
      entriesCount: "条记录",
      downloadJson: "下载 JSON 备份",
      importJson: "导入 JSON 备份",
      exportedFeedback: "已导出完整本地 JSON 备份归档。",
      restoredFeedback: "已成功恢复决策记录与模拟参数。",
      purgedFeedback: "已清除所有本地存储键值并恢复出厂基准。",
      parseError: "解析 JSON 备份文件失败。",
      custodyActive: "100% 客户端本地托管已启用",
      custodyDesc: "所有财务参数、偏差诊断与事前验尸条目均严格保留在浏览器本地存储中，无任何第三方遥测追踪。",
      namespacedKeys: "本地存储键名",
      resetBaselineHint: "将所有本地存储重置为初始机构基准。",
      purgeData: "清除本地数据",
      confirmPurge: "确认清除本地存储",
      exportPdfBtn: "导出 / 打印 PDF",
      downloadPdfBtn: "下载 PDF",
      receiptTitle: "事前验尸决策记录",
      loggedAt: "记录时间",
      processDiscipline: "流程纪律分",
      statusLabel: "状态",
      capitalAtRisk: "风险资本",
      expectedValue: "预期收益",
      refBaseRate: "参考基准胜率",
      executionState: "执行认知状态",
      secThesis: "1. 核心配置论点",
      secFalsification: "2. 硬性证伪触发器",
      secPreMortem: "3. 事前验尸失败情景",
      secPostMortem: "4. 事后复盘审计记录",
      documentId: "文档编号",
      custodyArchive: "托管方式：客户端本地归档",
      closeModal: "关闭窗口",
      tiers: {
        FREE: {
          name: "免费诊断版",
          audience: "面向个人认知校准",
          cadence: "永久本地访问",
          limits: [
            "复利增长与行为损耗模拟器",
            "完整12题四维偏差诊断",
            "无限条事前验尸决策账本",
            "4个核心思维模型 + 2份研究简报",
          ],
        },
        PRO: {
          name: "专业战术通行证",
          audience: "面向自律资本配置者",
          cadence: "一次性战术授权",
          limits: [
            "全面解锁全部 6 大终端模块",
            "完整思维模型法典（8/8 模型全开）",
            "全部 5 份法医简报（含 LTCM 与 1970 年代）",
            "一键压力测试冲击注入与完整 PDF 导出",
          ],
        },
        LAB: {
          name: "法医实验室订阅",
          audience: "面向系统性风险操作员",
          cadence: "月度研究与实验室权限",
          limits: [
            "包含专业战术通行证全部功能",
            "解锁全部思维模型法典",
            "LTCM 1998与1970年代滞胀研究简报",
            "一键将简报宏观冲击载入压力测试仪",
          ],
        },
      },
      licenseMessages: {
        empty: "请输入授权密钥。",
        labUnlocked: "已解锁法医实验室订阅权限。",
        proUnlocked: "已解锁专业战术通行证。",
        serverVerified: "已通过授权服务器验证。",
        rejected: "验证服务器拒绝了该授权密钥。",
        unreachable: "无法连接验证服务器。",
        labLocal: "法医实验室密钥格式已在本地验证通过。",
        proLocal: "专业战术通行证密钥格式已在本地验证通过。",
        unrecognized: "Whop 授权密钥格式无效，请粘贴来自 Whop Software 应用的 12–64 位唯一密钥。",
      },
    },
  },
  es: {
    tagline: "La mecánica fría del dinero y la mente humana.",
    nav: {
      overview: "Motor Compuesto",
      overviewSub: "Brecha de Riqueza",
      diagnostic: "Diagnóstico de Sesgos",
      diagnosticSub: "Calibración 4 Ejes",
      stressTest: "Prueba de Estrés Macro",
      stressTestSub: "Supervivencia y Solvencia",
      ledger: "Libro de Decisiones",
      ledgerSub: "Contabilidad Pre-Mortem",
      mentalModels: "Modelos Mentales",
      mentalModelsSub: "Códice Cuantitativo",
      researchBriefs: "Informes Forenses",
      researchBriefsSub: "Casos de Estudio",
    },
    sidebar: {
      clientCustody: "CUSTODIA LOCAL",
      localOnly: "SOLO LOCAL",
      accessLevel: "NIVEL DE ACCESO",
      footerNote: "Motor determinista · Cero telemetría",
      tiers: { FREE: "GRATIS", PRO: "PRO", LAB: "LAB" },
    },
    topbar: {
      tierFree: "DIAGNÓSTICO GRATIS",
      tierPro: "PASE TÁCTICO PRO",
      tierLab: "SUSCRIPTOR LAB FORENSE",
      rationalityIndex: "Índice de Racionalidad",
      rationalityShort: "IR",
      privacyShield: "Escudo de Privacidad: Solo Local",
      backupData: "Respaldar Datos",
      upgradeKey: "Mejorar / Activar Clave",
      activateShort: "Activar",
      selectLanguage: "Idioma",
      searchLanguage: "Buscar idiomas globales...",
      openMenu: "Abrir menú de navegación",
      noLanguageMatch: "Ningún idioma coincide.",
    },
    overview: {
      title: "Mecánica Compuesta y Arrastre Conductual",
      subtitle:
        "Cuantifique el costo geométrico de las ventas por pánico, compras por FOMO y fugas por comisiones durante décadas.",
      nominalBtn: "Dólares Nominales",
      realBtn: "Poder Adquisitivo Real",
      kpiRationalBaseline: "Base Racional",
      kpiBehavioralCost: "Costo Conductual Compuesto",
      kpiRationalityIndex: "Índice de Racionalidad Compuesto",
      kpiSurvivalHorizon: "Horizonte de Supervivencia",
      contributed: "Aportado",
      wealthRetained: "Riqueza retenida",
      diagLabel: "Diag",
      ledgerLabel: "Libro",
      monthsLabel: "Meses",
      regimeStatus: "Estado del régimen",
      yrsUnit: "años",
      perYrUnit: "año",
      inputsTitle: "Parámetros de Capital y Fricción",
      reset: "Restablecer",
      initialCapital: "Capital Inicial ($)",
      monthlyAdd: "Aporte Mensual ($)",
      horizon: "Horizonte Compuesto",
      grossReturn: "Retorno Bruto Esperado",
      timingDrag: "Arrastre por Timing Conductual",
      feeDrag: "Fuga por Comisiones e Impuestos",
      cpiErosion: "Erosión por Inflación (IPC)",
      totalFriction: "Fricción anual efectiva total:",
      chartBaseline: "Base Racional",
      chartDragged: "Arrastre Conductual + Costos",
      chartGap: "Brecha de Erosión Compuesta",
      chartYr: "AÑO",
      chartBaselineShort: "Base",
      chartDraggedShort: "Con Arrastre",
      chartDragCostShort: "Costo Arrastre",
      chartScaleCeiling: "Límite de escala",
      chartNominal: "Nominal",
      chartReal: "Real Ajustado por Inflación",
      chartHoverHint: "Pase el cursor sobre el gráfico para ver la varianza anual",
      quickDiagnosticTitle: "Calibrar Perfil de Sesgos (4 Ejes)",
      quickDiagnosticDesc:
        "Mida aversión a pérdidas, contagio de rebaño, exceso de confianza y descuento hiperbólico.",
      quickStressTitle: "Ejecutar Prueba de Estrés Macro",
      quickStressDesc:
        "Audite su liquidez frente a estanflación, alza de tasas y recortes crediticios.",
      quickLedgerTitle: "Registrar Decisión Pre-Mortem",
      quickLedgerDesc:
        "Fije disparadores de falsación antes de asignar capital y exporte recibos PDF.",
    },
    diagnostic: {
      title: "Diagnóstico de Sesgos Conductuales (4 Ejes)",
      subtitle:
        "Calibración clínica de decisiones que mide la vulnerabilidad a aversión a pérdidas, efecto rebaño, exceso de confianza y descuento temporal.",
      printReport: "Imprimir Informe (PDF)",
      retake: "Recalibrar Evaluación",
      viewReport: "Ver Informe Actual",
      dossierKicker: "EXPEDIENTE DE CALIBRACIÓN CONDUCTUAL",
      scoreHeading: "Puntuación Global de Disciplina Cognitiva",
      overallBaseline: "Base Diagnóstica Compuesta",
      progress: "Progreso",
      scenariosCalibrated: "escenarios calibrados",
      scenarioLabel: "ESCENARIO",
      recorded: "Registrado",
      incompleteError: "Complete todos los escenarios de diagnóstico antes de enviar.",
      submitBtn: "Calcular Informe de Calibración",
      axes: {
        lossAversion: {
          label: "Aversión a Pérdidas y Asimetría",
          shortLabel: "Aversión Pérdida",
        },
        herdingBias: {
          label: "Sesgo Reciente y Efecto Rebaño",
          shortLabel: "Control Rebaño",
        },
        overconfidence: {
          label: "Exceso de Confianza y Calibración",
          shortLabel: "Calibración",
        },
        hyperbolicDiscounting: {
          label: "Preferencia Temporal Hiperbólica",
          shortLabel: "Disciplina Temp.",
        },
      },
      interpHigh: "Ejecución mecánica altamente disciplinada.",
      interpMid: "Vulnerabilidad conductual moderada. Se recomiendan reglas de pre-compromiso.",
      interpLow: "Fuga cognitiva severa. Alta probabilidad de acción destructiva bajo volatilidad.",
    },
    stress: {
      title: "Prueba de Estrés Sistémico Macro-Micro",
      subtitle:
        "Simule caídas de activos, recortes de liquidez en colateral, compresión de ingresos y choques de deuda variable en su balance.",
      resetBaseline: "Restablecer Base",
      selectRegime: "Seleccionar Régimen de Choque Macroeconómico",
      balanceSheetTitle: "Estructura del Balance Micro",
      liquidCash: "Efectivo Líquido y T-Bills ($)",
      riskPortfolio: "Portafolio de Riesgo ($)",
      monthlyIncome: "Ingreso Neto Mensual ($)",
      monthlyBurn: "Gasto Esencial Mensual ($)",
      floatingDebt: "Deuda a Tasa Variable ($)",
      debtApr: "Tasa Anual de Deuda (%)",
      verdictTitle: "Veredicto de Solvencia y Pista de Liquidez",
      liquidityHaircut: "Recorte de liquidez",
      stressedPortfolio: "Portafolio Estresado",
      effectiveBuffer: "Colchón Líquido Efectivo",
      stressedCashflow: "Flujo Neto Estresado",
      zeroIncomeRunway: "Supervivencia Sin Ingresos",
      perMoUnit: "/mes",
      moUnit: "meses",
      eqShort: "RV",
      incShort: "Ing",
      gaugeSurplus: "COBERTURA SUPERAVITARIA",
      gaugeDeficit: "PISTA EN DÉFICIT",
      failureDiagnosis: "DIAGNÓSTICO DE FALLO:",
      classifications: {
        ROBUST: "ROBUSTO",
        STRAINED: "TENSIONADO",
        FRAGILE: "FRÁGIL",
        INSOLVENT: "INSOLVENTE",
      },
      failureModes: {
        ROBUST: "El superávit de flujo cubre las obligaciones bajo estrés con un colchón resiliente.",
        STRAINED:
          "Compresión moderada del colchón; evite compromisos ilíquidos hasta tener efectivo >= 12x gasto mensual estresado.",
        FRAGILE:
          "Alta sensibilidad a choques de ingresos o alza de tasas; riesgo elevado de venta forzada.",
        INSOLVENT:
          "Riesgo inmediato de liquidación forzada: el gasto estresado agota reservas en menos de 90 días.",
      },
    },
    ledger: {
      title: "Libro de Decisiones Pre-Mortem",
      subtitle:
        "Imponga disparadores de falsación y tasas base de referencia antes de invertir capital. Imprima recibos verificables en PDF.",
      logEntry: "Registrar Decisión Pre-Mortem",
      cancelEntry: "Cancelar Nuevo Registro",
      meanDiscipline: "Disciplina Media del Proceso",
      loggedDecisions: "DECISIONES REGISTRADAS",
      searchPlaceholder: "Filtrar por tesis, activo o título...",
      filterAll: "TODOS",
      printReceipt: "Recibo Pre-Mortem (PDF)",
      commitEntry: "Guardar Registro Pre-Mortem",
      thesis: "TESIS",
      falsification: "DISPARADOR DE FALSACIÓN",
      preMortem: "ESCENARIO DE FALLO PRE-MORTEM",
      formTitle: "Nuevo Contrato de Asignación Pre-Mortem",
      formHint: "Puntuado automáticamente por rigor de falsación y estado emocional",
      fieldTitle: "Título de la Decisión *",
      fieldDomain: "Clase de Activo / Dominio",
      fieldCapital: "Capital en Riesgo ($)",
      fieldEv: "Retorno Esperado (%)",
      fieldBaseRate: "Tasa Base Ref. (%)",
      fieldEmotion: "Estado Cognitivo",
      emotionCalm: "Calmado / Analítico",
      emotionFomo: "Urgencia FOMO",
      emotionPanic: "Pánico de Pérdida",
      emotionEuphoric: "Convicción Eufórica",
      fieldThesis: "Tesis Central de Asignación *",
      fieldFalsification: "Disparador Estricto de Falsación *",
      fieldPreMortem: "Escenario de Fallo Pre-Mortem *",
      placeholderTitle: "ej. Asignar 10% a bonos TIPS de corta duración",
      placeholderThesis: "Describa el mecanismo estructural que genera valor esperado positivo...",
      placeholderFalsification: "Métrica o evento exacto que obliga a salir mecánicamente...",
      placeholderPreMortem: "Suponga que en 12 meses esto cayó 40%. ¿Qué falló?",
      mandatoryError:
        "Título, Tesis, Disparador de Falsación y Escenario Pre-Mortem son obligatorios.",
      cancelBtn: "Cancelar",
      emptyFilter: "Ninguna decisión coincide con el filtro actual.",
      logFirstBtn: "Registrar Primer Pre-Mortem",
      riskLabel: "Riesgo",
      baseRateLabel: "Tasa Base",
      disciplineLabel: "DISCIPLINA",
      stateLabel: "ESTADO",
      sparklineTitle: "Trayectoria de Disciplina del Proceso",
      sparklineEmpty: "Registre al menos 1 decisión Pre-Mortem para trazar la tendencia.",
      deleteEntry: "Eliminar decisión",
      printPdfBtn: "Imprimir a PDF",
      downloadPdfBtn: "Descargar PDF",
      pdfReportSubtitle: "Informe del Libro de Decisiones Pre-Mortem",
      totalCapitalLabel: "Capital Total en Riesgo",
      statuses: {
        OPEN: "ABIERTA",
        VALIDATED: "VALIDADA",
        FALSIFIED: "FALSADA",
      },
      emotions: {
        CALM_ANALYTICAL: "Calmado / Analítico",
        FOMO_URGENCY: "Urgencia FOMO",
        LOSS_PANIC: "Pánico de Pérdida",
        EUPHORIC_CONVICTION: "Convicción Eufórica",
      },
    },
    models: {
      title: "Códice de Modelos Mentales",
      subtitle:
        "Invariantes matemáticos de primeros principios y modos de fallo conductual que rigen el interés compuesto y la supervivencia.",
      searchPlaceholder: "Buscar fórmula, sesgo o mecánica...",
      allDomains: "Todos",
      unlockedCount: "modelos desbloqueados",
      coreAccess: "ACCESO BASE",
      tierLabel: "NIVEL",
      requiresTier: "Requiere",
      failureMode: "MODO DE FALLO:",
      tacticalProtocol: "PROTOCOLO TÁCTICO:",
      unlockBtn: "Desbloquear",
      domains: {
        Behavioral: "Conductual",
        Quantitative: "Cuantitativo",
        "Macro-Systemic": "Macro-Sistémico",
        "Risk Mechanics": "Mecánica de Riesgo",
      },
    },
    briefs: {
      title: "Informes de Investigación Forense",
      subtitle:
        "Autopsias históricas de cascadas de liquidez, picos de correlación y trampas de flujo de órdenes. Cargue cualquier choque en la prueba de estrés.",
      allCategories: "Todos",
      minRead: "min",
      loadShockBtn: "Cargar en Prueba de Estrés",
      mechanicsHeader: "DESGLOSE DE MECÁNICA FORENSE",
      requiresTier: "Requiere",
      categories: {
        "Liquidity Cascade": "Cascada de Liquidez",
        "Behavioral Contagion": "Contagio Conductual",
        "Sovereign Rates": "Tasas Soberanas",
        "Leverage & Convexity": "Apalancamiento y Convexidad",
      },
    },
    modals: {
      licenseTitle: "Nivel de Acceso y Activación",
      activateExisting: "Activar Clave de Licencia Existente",
      activateBtn: "Activar Clave",
      resetFree: "Restablecer Gratis",
      revertedFree: "Restablecido al nivel Diagnóstico Gratis.",
      accessTab: "Acceso Inmediato",
      activateTab: "Activar Clave de Licencia",
      selectPlanLabel: "Seleccione el Plan de Whop Adquirido",
      planProOption: "Tactical Pass — {price} (Pro · Acceso Total)",
      planLabOption: "Forensic Lab — {price} (Acceso Total)",
      keyPlaceholder: "Pegue su clave única de Whop...",
      deactivateBtn: "Desactivar / Cambiar Clave",
      activeLicensePrefix: "LICENCIA",
      activatedOn: "Activada",
      buyerGuideTitle: "Guía de Activación en Whop",
      buyerGuideSteps: [
        "Complete el pago en Whop para Tactical Pass ({proPrice}) o Forensic Lab ({labPrice}).",
        "Abra la aplicación Software en su panel de Whop justo tras pagar para copiar su clave única generada.",
        "Regrese aquí, elija su plan en la pestaña 'Activar Clave de Licencia', pegue su clave y desbloquee el terminal.",
      ],
      getProBtn: "Obtener Tactical Pass — {price}",
      getLabBtn: "Obtener Forensic Lab — {price}",
      alreadyHaveKey: "¿Ya compró? Active su clave única de Whop",
      ownerPreviewLabel: "VISTA PREVIA DEL PROPIETARIO",
      activeBadge: "ACTIVO",
      purchaseCheckout: "Comprar en Checkout",
      includedDefault: "Incluido por defecto",
      backupTitle: "Custodia y Motor de Respaldo JSON",
      exportTab: "Exportar / Importar JSON",
      privacyTab: "Escudo de Privacidad e Inspector",
      backupDesc:
        "Ningún servidor externo almacena su balance ni su libro de decisiones. Exporte un archivo JSON portátil antes de limpiar el navegador.",
      entriesCount: "registros",
      downloadJson: "Descargar Respaldo JSON",
      importJson: "Importar Respaldo JSON",
      exportedFeedback: "Archivo JSON local exportado con éxito.",
      restoredFeedback: "Registros y parámetros restaurados correctamente.",
      purgedFeedback: "Se limpió el almacenamiento local y se restauró la base.",
      parseError: "Error al analizar el archivo de respaldo JSON.",
      custodyActive: "Custodia 100% Local Activa",
      custodyDesc:
        "Todos los parámetros financieros, diagnósticos y registros permanecen exclusivamente en el localStorage de su navegador sin telemetría.",
      namespacedKeys: "CLAVES LOCALES",
      resetBaselineHint: "Restablecer todo el almacenamiento local a la base institucional.",
      purgeData: "Purgar Datos Locales",
      confirmPurge: "Confirmar Purga Local",
      exportPdfBtn: "Exportar / Imprimir PDF",
      downloadPdfBtn: "Descargar PDF",
      receiptTitle: "Registro de Decisión Pre-Mortem",
      loggedAt: "Registrado",
      processDiscipline: "DISCIPLINA DEL PROCESO",
      statusLabel: "ESTADO",
      capitalAtRisk: "Capital en Riesgo",
      expectedValue: "Valor Esperado",
      refBaseRate: "Tasa Base Ref.",
      executionState: "Estado de Ejecución",
      secThesis: "1. Tesis Central de Asignación",
      secFalsification: "2. Disparador Estricto de Falsación",
      secPreMortem: "3. Escenario de Fallo Pre-Mortem",
      secPostMortem: "4. Notas de Auditoría Post-Mortem",
      documentId: "ID DE DOCUMENTO",
      custodyArchive: "CUSTODIA: ARCHIVO LOCAL DEL CLIENTE",
      closeModal: "Cerrar ventana",
      tiers: {
        FREE: {
          name: "Diagnóstico Gratis",
          audience: "Para calibración individual",
          cadence: "Acceso local permanente",
          limits: [
            "Simulador de Riqueza Compuesta",
            "Diagnóstico Completo 4 Ejes (12 Preguntas)",
            "Libro de Decisiones Pre-Mortem Ilimitado",
            "4 Modelos Mentales + 2 Informes Forenses",
          ],
        },
        PRO: {
          name: "Pase Táctico Pro",
          audience: "Para asignadores disciplinados",
          cadence: "Licencia táctica pago único",
          limits: [
            "100% de los 6 módulos desbloqueados",
            "Códice completo de Modelos Mentales (8/8)",
            "Los 5 Informes Forenses (LTCM y 1970s incl.)",
            "Inyección de choques 1-clic y PDF completos",
          ],
        },
        LAB: {
          name: "Suscriptor Lab Forense",
          audience: "Para operadores sistemáticos de riesgo",
          cadence: "Acceso mensual a investigación",
          limits: [
            "Todas las funciones Pase Táctico Pro",
            "Códice completo de Modelos Mentales",
            "Informes LTCM 1998 y Estanflación 70s",
            "Inyección de choques en 1 clic a Estrés",
          ],
        },
      },
      licenseMessages: {
        empty: "Ingrese una clave de licencia.",
        labUnlocked: "Acceso Suscriptor Lab Forense desbloqueado.",
        proUnlocked: "Pase Táctico Pro desbloqueado.",
        serverVerified: "Verificado mediante servidor de licencias.",
        rejected: "Clave rechazada por el servidor de verificación.",
        unreachable: "No se pudo contactar al servidor de verificación.",
        labLocal: "Formato de clave Lab Forense verificado localmente.",
        proLocal: "Formato de clave Pro verificado localmente.",
        unrecognized: "Formato de clave Whop inválido. Pegue su clave única de 12–64 caracteres desde la app Software de Whop.",
      },
    },
  },
  fr: {
    tagline: "La mécanique froide de l'argent et de l'esprit humain.",
    nav: {
      overview: "Moteur Composé",
      overviewSub: "Écart de Richesse",
      diagnostic: "Diagnostic de Biais",
      diagnosticSub: "Calibration 4 Axes",
      stressTest: "Test de Stress Macro",
      stressTestSub: "Solvabilité & Piste",
      ledger: "Registre Décisionnel",
      ledgerSub: "Comptabilité Pré-Mortem",
      mentalModels: "Modèles Mentaux",
      mentalModelsSub: "Codex Quantitatif",
      researchBriefs: "Notes Forensiques",
      researchBriefsSub: "Études de Cas",
    },
    sidebar: {
      clientCustody: "GARDE CLIENT",
      localOnly: "LOCAL UNIQUEMENT",
      accessLevel: "NIVEAU D'ACCÈS",
      footerNote: "Moteur déterministe · Zéro télémétrie",
      tiers: { FREE: "GRATUIT", PRO: "PRO", LAB: "LAB" },
    },
    topbar: {
      tierFree: "DIAGNOSTIC GRATUIT",
      tierPro: "PASS TACTIQUE PRO",
      tierLab: "ABONNÉ LAB FORENSIQUE",
      rationalityIndex: "Indice de Rationalité",
      rationalityShort: "IR",
      privacyShield: "Bouclier Privé : Local",
      backupData: "Sauvegarder",
      upgradeKey: "Activer une Clé",
      activateShort: "Activer",
      selectLanguage: "Langue",
      searchLanguage: "Rechercher une langue...",
      openMenu: "Ouvrir le menu de navigation",
      noLanguageMatch: "Aucune langue correspondante.",
    },
    overview: {
      title: "Mécanique Composée & Friction Comportementale",
      subtitle:
        "Quantifiez le coût géométrique des ventes de panique, du FOMO et des frais cumulés sur plusieurs décennies.",
      nominalBtn: "Dollars Nominaux",
      realBtn: "Pouvoir d'Achat Réel",
      kpiRationalBaseline: "Base Rationnelle",
      kpiBehavioralCost: "Coût Comportemental Composé",
      kpiRationalityIndex: "Indice de Rationalité Composite",
      kpiSurvivalHorizon: "Horizon de Survie Stressé",
      contributed: "Versé",
      wealthRetained: "Richesse conservée",
      diagLabel: "Diag",
      ledgerLabel: "Registre",
      monthsLabel: "Mois",
      regimeStatus: "Statut du régime",
      yrsUnit: "ans",
      perYrUnit: "an",
      inputsTitle: "Paramètres de Capital & Friction",
      reset: "Réinitialiser",
      initialCapital: "Capital Initial ($)",
      monthlyAdd: "Apport Mensuel ($)",
      horizon: "Horizon Composé",
      grossReturn: "Rendement Brut Attendu",
      timingDrag: "Coût de Timing Comportemental",
      feeDrag: "Fuite Frais & Fiscalité",
      cpiErosion: "Érosion Inflation (IPC)",
      totalFriction: "Friction annuelle effective totale :",
      chartBaseline: "Base Rationnelle",
      chartDragged: "Friction Comportementale + Frais",
      chartGap: "Écart d'Érosion Composée",
      chartYr: "AN",
      chartBaselineShort: "Base",
      chartDraggedShort: "Dégradé",
      chartDragCostShort: "Coût Friction",
      chartScaleCeiling: "Plafond d'échelle",
      chartNominal: "Nominal",
      chartReal: "Réel Ajusté de l'Inflation",
      chartHoverHint: "Survolez les colonnes du graphique pour le détail annuel",
      quickDiagnosticTitle: "Calibrer le Profil de Biais (4 Axes)",
      quickDiagnosticDesc:
        "Mesurez l'aversion aux pertes, le mimétisme, la surconfiance et la préférence temporelle.",
      quickStressTitle: "Lancer le Test de Stress Macro",
      quickStressDesc:
        "Auditez votre trésorerie face à la stagflation, la hausse des taux et les décotes.",
      quickLedgerTitle: "Consigner une Décision Pré-Mortem",
      quickLedgerDesc:
        "Verrouillez les critères de falsification avant d'investir et exportez en PDF.",
    },
    diagnostic: {
      title: "Diagnostic des Biais Comportementaux (4 Axes)",
      subtitle:
        "Calibration décisionnelle clinique mesurant l'aversion aux pertes, la contagion grégaire, la surconfiance et l'actualisation hyperbolique.",
      printReport: "Imprimer (PDF)",
      retake: "Recalibrer l'Évaluation",
      viewReport: "Voir le Rapport Actuel",
      dossierKicker: "DOSSIER DE CALIBRATION COMPORTEMENTALE",
      scoreHeading: "Score Global de Discipline Cognitive",
      overallBaseline: "Base Diagnostique Composite",
      progress: "Progression",
      scenariosCalibrated: "scénarios calibrés",
      scenarioLabel: "SCÉNARIO",
      recorded: "Enregistré",
      incompleteError: "Complétez tous les scénarios de diagnostic avant de valider.",
      submitBtn: "Calculer le Rapport 4 Axes",
      axes: {
        lossAversion: {
          label: "Aversion aux Pertes & Asymétrie",
          shortLabel: "Aversion Pertes",
        },
        herdingBias: {
          label: "Biais Récent & Mimétisme Grégaire",
          shortLabel: "Contrôle Foule",
        },
        overconfidence: {
          label: "Surconfiance & Calibration",
          shortLabel: "Calibration",
        },
        hyperbolicDiscounting: {
          label: "Préférence Temporelle Hyperbolique",
          shortLabel: "Discipline Temp.",
        },
      },
      interpHigh: "Exécution mécanique hautement disciplinée.",
      interpMid: "Vulnérabilité comportementale modérée. Règles de pré-engagement recommandées.",
      interpLow: "Fuite cognitive sévère. Forte probabilité d'action destructrice sous volatilité.",
    },
    stress: {
      title: "Test de Stress Systémique Macro-Micro",
      subtitle:
        "Simulez simultanément les baisses d'actifs, décotes de liquidité, compression des revenus et chocs de dette variable sur votre bilan.",
      resetBaseline: "Réinitialiser",
      selectRegime: "Choisir un Régime de Choc Macroéconomique",
      balanceSheetTitle: "Structure du Bilan Micro",
      liquidCash: "Trésorerie & Bons du Trésor ($)",
      riskPortfolio: "Portefeuille à Risque ($)",
      monthlyIncome: "Revenu Net Mensuel ($)",
      monthlyBurn: "Dépenses Essentielles ($)",
      floatingDebt: "Dette à Taux Variable ($)",
      debtApr: "Taux Annuel de Dette (%)",
      verdictTitle: "Verdict de Solvabilité et Piste de Survie",
      liquidityHaircut: "Décote de liquidité",
      stressedPortfolio: "Portefeuille Stressé",
      effectiveBuffer: "Réserve Liquide Effective",
      stressedCashflow: "Flux Net Stressé",
      zeroIncomeRunway: "Autonomie Sans Revenu",
      perMoUnit: "/mois",
      moUnit: "mois",
      eqShort: "ACT",
      incShort: "Rev",
      gaugeSurplus: "COUVERTURE EXCÉDENTAIRE",
      gaugeDeficit: "PISTE EN DÉFICIT",
      failureDiagnosis: "DIAGNOSTIC DE DÉFAILLANCE :",
      classifications: {
        ROBUST: "ROBUSTE",
        STRAINED: "TENDU",
        FRAGILE: "FRAGILE",
        INSOLVENT: "INSOLVABLE",
      },
      failureModes: {
        ROBUST: "L'excédent de trésorerie couvre les obligations stressées avec une réserve résiliente.",
        STRAINED:
          "Compression modérée de la réserve ; évitez les engagements illiquides jusqu'à 12x les dépenses mensuelles.",
        FRAGILE:
          "Forte sensibilité aux chocs de revenus ou hausse des taux ; risque élevé de vente forcée.",
        INSOLVENT:
          "Risque immédiat de liquidation forcée : les dépenses stressées épuisent les réserves sous 90 jours.",
      },
    },
    ledger: {
      title: "Registre de Décisions Pré-Mortem",
      subtitle:
        "Imposez des seuils de falsification et des taux de base avant d'allouer du capital. Imprimez des reçus PDF vérifiables.",
      logEntry: "Enregistrer une Décision",
      cancelEntry: "Annuler la Saisie",
      meanDiscipline: "Discipline Moyenne du Processus",
      loggedDecisions: "DÉCISIONS CONSIGNÉES",
      searchPlaceholder: "Filtrer par thèse, actif ou titre...",
      filterAll: "TOUS",
      printReceipt: "Reçu Pré-Mortem (PDF)",
      commitEntry: "Valider l'Entrée Pré-Mortem",
      thesis: "THÈSE",
      falsification: "CRITÈRE DE FALSIFICATION",
      preMortem: "SCÉNARIO D'ÉCHEC PRÉ-MORTEM",
      formTitle: "Nouveau Contrat d'Allocation Pré-Mortem",
      formHint: "Noté selon la rigueur de falsification et l'état émotionnel",
      fieldTitle: "Titre de la Décision *",
      fieldDomain: "Classe d'Actifs / Domaine",
      fieldCapital: "Capital à Risque ($)",
      fieldEv: "Rendement Attendu (%)",
      fieldBaseRate: "Taux de Base Réf. (%)",
      fieldEmotion: "État Cognitif",
      emotionCalm: "Calme / Analytique",
      emotionFomo: "Urgence FOMO",
      emotionPanic: "Panique de Perte",
      emotionEuphoric: "Conviction Euphorique",
      fieldThesis: "Thèse Principale d'Allocation *",
      fieldFalsification: "Seuil Strict de Falsification *",
      fieldPreMortem: "Scénario d'Échec Pré-Mortem *",
      placeholderTitle: "ex. Allouer 10 % en obligations indexées TIPS court terme",
      placeholderThesis: "Décrivez le mécanisme structurel créant une espérance positive...",
      placeholderFalsification: "Métrique ou événement exact imposant une sortie mécanique...",
      placeholderPreMortem: "Supposez une perte de 40 % dans 12 mois. Qu'est-ce qui a cédé ?",
      mandatoryError:
        "Titre, Thèse, Seuil de Falsification et Scénario Pré-Mortem sont obligatoires.",
      cancelBtn: "Annuler",
      emptyFilter: "Aucune décision ne correspond au filtre actuel.",
      logFirstBtn: "Consigner le Premier Pré-Mortem",
      riskLabel: "Risque",
      baseRateLabel: "Taux de Base",
      disciplineLabel: "DISCIPLINE",
      stateLabel: "ÉTAT",
      sparklineTitle: "Trajectoire de Discipline",
      sparklineEmpty: "Consignez au moins 1 entrée Pré-Mortem pour tracer la tendance.",
      deleteEntry: "Supprimer la décision",
      printPdfBtn: "Imprimer en PDF",
      downloadPdfBtn: "Télécharger PDF",
      pdfReportSubtitle: "Rapport du Registre de Décisions Pré-Mortem",
      totalCapitalLabel: "Capital Total à Risque",
      statuses: {
        OPEN: "OUVERTE",
        VALIDATED: "VALIDÉE",
        FALSIFIED: "FALSIFIÉE",
      },
      emotions: {
        CALM_ANALYTICAL: "Calme / Analytique",
        FOMO_URGENCY: "Urgence FOMO",
        LOSS_PANIC: "Panique de Perte",
        EUPHORIC_CONVICTION: "Conviction Euphorique",
      },
    },
    models: {
      title: "Codex des Modèles Mentaux",
      subtitle:
        "Invariants mathématiques de premiers principes et modes de défaillance comportementale régissant la capitalisation et la survie.",
      searchPlaceholder: "Rechercher formule, biais ou mécanique...",
      allDomains: "Tous",
      unlockedCount: "modèles débloqués",
      coreAccess: "ACCÈS CŒUR",
      tierLabel: "NIVEAU",
      requiresTier: "Requiert",
      failureMode: "MODE DE DÉFAILLANCE :",
      tacticalProtocol: "PROTOCOLE TACTIQUE :",
      unlockBtn: "Débloquer",
      domains: {
        Behavioral: "Comportemental",
        Quantitative: "Quantitatif",
        "Macro-Systemic": "Macro-Systémique",
        "Risk Mechanics": "Mécanique du Risque",
      },
    },
    briefs: {
      title: "Notes de Recherche Forensique",
      subtitle:
        "Autopsies historiques des cascades de liquidité, pics de corrélation et pièges comportementaux. Injectez tout choc dans le test de stress.",
      allCategories: "Toutes",
      minRead: "min",
      loadShockBtn: "Charger dans le Stress Test",
      mechanicsHeader: "ANALYSE MÉCANIQUE FORENSIQUE",
      requiresTier: "Requiert",
      categories: {
        "Liquidity Cascade": "Cascade de Liquidité",
        "Behavioral Contagion": "Contagion Comportementale",
        "Sovereign Rates": "Taux Souverains",
        "Leverage & Convexity": "Levier & Convexité",
      },
    },
    modals: {
      licenseTitle: "Niveau d'Accès & Activation de Licence",
      activateExisting: "Activer une Clé de Licence Existante",
      activateBtn: "Activer la Clé",
      resetFree: "Revenir à Gratuit",
      revertedFree: "Revenu au niveau Diagnostic Gratuit.",
      accessTab: "Accès Immédiat",
      activateTab: "Activer une Clé de Licence",
      selectPlanLabel: "Sélectionnez votre Offre Whop",
      planProOption: "Tactical Pass — {price} (Pro · Accès Complet)",
      planLabOption: "Forensic Lab — {price} (Accès Complet)",
      keyPlaceholder: "Collez votre clé unique Whop...",
      deactivateBtn: "Désactiver / Changer de Clé",
      activeLicensePrefix: "LICENCE",
      activatedOn: "Activée",
      buyerGuideTitle: "Guide d'Activation Whop Software",
      buyerGuideSteps: [
        "Finalisez le paiement sur Whop pour Tactical Pass ({proPrice}) ou Forensic Lab ({labPrice}).",
        "Ouvrez l'application Software dans votre tableau de bord Whop juste après l'achat pour copier votre clé unique.",
        "Revenez ici, sélectionnez votre offre dans l'onglet « Activer une Clé de Licence », collez votre clé et débloquez le terminal.",
      ],
      getProBtn: "Obtenir Tactical Pass — {price}",
      getLabBtn: "Obtenir Forensic Lab — {price}",
      alreadyHaveKey: "Déjà acheté ? Activez votre clé unique Whop",
      ownerPreviewLabel: "APERÇU PROPRIÉTAIRE",
      activeBadge: "ACTIF",
      purchaseCheckout: "Acheter via Checkout",
      includedDefault: "Inclus par défaut",
      backupTitle: "Garde & Moteur de Sauvegarde JSON",
      exportTab: "Export / Import JSON",
      privacyTab: "Bouclier Privé & Stockage Local",
      backupDesc:
        "Aucun serveur cloud ne stocke votre bilan ou votre registre. Exportez une archive JSON portable avant de vider le navigateur.",
      entriesCount: "entrées",
      downloadJson: "Télécharger Sauvegarde JSON",
      importJson: "Importer Sauvegarde JSON",
      exportedFeedback: "Archive JSON locale exportée avec succès.",
      restoredFeedback: "Entrées et paramètres restaurés avec succès.",
      purgedFeedback: "Stockage local effacé et base restaurée.",
      parseError: "Échec de lecture du fichier de sauvegarde JSON.",
      custodyActive: "Garde 100% Locale Active",
      custodyDesc:
        "Tous les paramètres financiers, diagnostics et décisions restent strictement dans le localStorage du navigateur sans aucune télémétrie.",
      namespacedKeys: "CLÉS LOCALES",
      resetBaselineHint: "Réinitialiser tout le stockage local aux valeurs initiales.",
      purgeData: "Purger les Données Locales",
      confirmPurge: "Confirmer la Purge Locale",
      exportPdfBtn: "Exporter / Imprimer PDF",
      downloadPdfBtn: "Télécharger PDF",
      receiptTitle: "Reçu Décisionnel Pré-Mortem",
      loggedAt: "Enregistré",
      processDiscipline: "DISCIPLINE DU PROCESSUS",
      statusLabel: "STATUT",
      capitalAtRisk: "Capital à Risque",
      expectedValue: "Espérance de Gain",
      refBaseRate: "Taux de Base Réf.",
      executionState: "État d'Exécution",
      secThesis: "1. Thèse Principale d'Allocation",
      secFalsification: "2. Seuil Strict de Falsification",
      secPreMortem: "3. Scénario d'Échec Pré-Mortem",
      secPostMortem: "4. Notes d'Audit Post-Mortem",
      documentId: "ID DOCUMENT",
      custodyArchive: "GARDE : ARCHIVE LOCALE CLIENT",
      closeModal: "Fermer la fenêtre",
      tiers: {
        FREE: {
          name: "Diagnostic Gratuit",
          audience: "Pour la calibration individuelle",
          cadence: "Accès local permanent",
          limits: [
            "Simulateur de Capitalisation & Friction",
            "Diagnostic Complet 4 Axes (12 Questions)",
            "Registre Pré-Mortem Illimité",
            "4 Modèles Mentaux + 2 Notes Forensiques",
          ],
        },
        PRO: {
          name: "Pass Tactique Pro",
          audience: "Pour allocateurs disciplinés",
          cadence: "Licence tactique unique",
          limits: [
            "100 % des 6 modules du terminal débloqués",
            "Codex complet des Modèles Mentaux (8/8)",
            "Les 5 Notes Forensiques (LTCM & années 70 incl.)",
            "Injection de choc en 1 clic et exports PDF",
          ],
        },
        LAB: {
          name: "Abonné Lab Forensique",
          audience: "Pour opérateurs de risque systématique",
          cadence: "Accès mensuel recherche & lab",
          limits: [
            "Toutes les fonctions Pass Tactique Pro",
            "Codex complet des Modèles Mentaux",
            "Notes LTCM 1998 & Stagflation 70s",
            "Injection directe des chocs en Stress Test",
          ],
        },
      },
      licenseMessages: {
        empty: "Saisissez une clé de licence.",
        labUnlocked: "Accès Abonné Lab Forensique débloqué.",
        proUnlocked: "Pass Tactique Pro débloqué.",
        serverVerified: "Vérifié via le serveur de licences.",
        rejected: "Clé refusée par le serveur de vérification.",
        unreachable: "Impossible de joindre le serveur de vérification.",
        labLocal: "Format de clé Lab Forensique vérifié localement.",
        proLocal: "Format de clé Pass Tactique Pro vérifié localement.",
        unrecognized: "Format de clé Whop invalide. Collez votre clé unique de 12 à 64 caractères issue de l'app Whop Software.",
      },
    },
  },
  de: {
    tagline: "Die kalte Mechanik des Geldes und des menschlichen Geistes.",
    nav: {
      overview: "Zinseszins-Engine",
      overviewSub: "Vermögenslücke",
      diagnostic: "Bias-Diagnose",
      diagnosticSub: "4-Achsen-Kalibrierung",
      stressTest: "Makro-Stresstest",
      stressTestSub: "Reichweite & Solvenz",
      ledger: "Entscheidungsbuch",
      ledgerSub: "Pre-Mortem-Protokoll",
      mentalModels: "Mentale Modelle",
      mentalModelsSub: "Quantitativer Kodex",
      researchBriefs: "Forensische Berichte",
      researchBriefsSub: "Fallstudien",
    },
    sidebar: {
      clientCustody: "LOKALE VERWAHRUNG",
      localOnly: "NUR LOKAL",
      accessLevel: "ZUGRIFFSSTUFE",
      footerNote: "Deterministische Engine · Null Telemetrie",
      tiers: { FREE: "KOSTENLOS", PRO: "PRO", LAB: "LAB" },
    },
    topbar: {
      tierFree: "KOSTENLOSE DIAGNOSE",
      tierPro: "PRO TAKTIK-PASS",
      tierLab: "FORENSIK-LAB-ABO",
      rationalityIndex: "Rationalitätsindex",
      rationalityShort: "RI",
      privacyShield: "Datenschutz: Nur Lokal",
      backupData: "Daten sichern",
      upgradeKey: "Schlüssel aktivieren",
      activateShort: "Aktivieren",
      selectLanguage: "Sprache",
      searchLanguage: "Sprache suchen...",
      openMenu: "Navigationsmenü öffnen",
      noLanguageMatch: "Keine passende Sprache.",
    },
    overview: {
      title: "Zinseszins-Mechanik & Verhaltenskosten",
      subtitle:
        "Quantifizieren Sie die geometrischen Kosten von Panikverkäufen, FOMO und Gebührenverlusten über Jahrzehnte.",
      nominalBtn: "Nominal",
      realBtn: "Reale Kaufkraft",
      kpiRationalBaseline: "Rationale Basis",
      kpiBehavioralCost: "Kumulierte Verhaltenskosten",
      kpiRationalityIndex: "Komposit-Rationalitätsindex",
      kpiSurvivalHorizon: "Stresstest-Reichweite",
      contributed: "Eingezahlt",
      wealthRetained: "Vermögenserhalt",
      diagLabel: "Diag",
      ledgerLabel: "Buch",
      monthsLabel: "Monate",
      regimeStatus: "Regime-Status",
      yrsUnit: "J.",
      perYrUnit: "J.",
      inputsTitle: "Friktions- & Kapitalparameter",
      reset: "Zurücksetzen",
      initialCapital: "Startkapital ($)",
      monthlyAdd: "Monatliche Sparrate ($)",
      horizon: "Anlagehorizont",
      grossReturn: "Erwartete Bruttorendite",
      timingDrag: "Verhaltens-Timing-Verlust",
      feeDrag: "Gebühren- & Steuerabfluss",
      cpiErosion: "Inflationsannahme (VPI)",
      totalFriction: "Effektive jährliche Gesamtfriktion:",
      chartBaseline: "Rationale Basis",
      chartDragged: "Verhaltens- + Gebührenlast",
      chartGap: "Zinseszins-Erosionslücke",
      chartYr: "JAHR",
      chartBaselineShort: "Basis",
      chartDraggedShort: "Belastet",
      chartDragCostShort: "Verlustkosten",
      chartScaleCeiling: "Skalenobergrenze",
      chartNominal: "Nominal",
      chartReal: "Inflationsbereinigt Real",
      chartHoverHint: "Spalten überfahren für exakte jährliche Abweichung",
      quickDiagnosticTitle: "4-Achsen-Bias-Profil kalibrieren",
      quickDiagnosticDesc:
        "Messen Sie Verlustaversion, Herdenverhalten, Selbstüberschätzung und Zeitpräferenz.",
      quickStressTitle: "Systemischen Makro-Stresstest starten",
      quickStressDesc:
        "Prüfen Sie Ihre Liquiditätsreichweite gegen Stagflation, Zinsschocks und Kreditabschläge.",
      quickLedgerTitle: "Pre-Mortem-Entscheidung erfassen",
      quickLedgerDesc:
        "Definieren Sie Falsifikationskriterien vor Kapitaleinsatz und drucken Sie PDF-Belege.",
    },
    diagnostic: {
      title: "4-Achsen-Verhaltensbias-Diagnose",
      subtitle:
        "Klinische Entscheidungskalibrierung zur Messung von Verlustaversion, Herdenansteckung, Selbstüberschätzung und hyperbolischer Diskontierung.",
      printReport: "Bericht drucken (PDF)",
      retake: "Diagnose neu kalibrieren",
      viewReport: "Aktuellen Bericht ansehen",
      dossierKicker: "VERHALTENSKALIBRIERUNGS-DOSSIER",
      scoreHeading: "Gesamtwert Kognitive Disziplin",
      overallBaseline: "Komposit-Diagnosebasis",
      progress: "Fortschritt",
      scenariosCalibrated: "Szenarien kalibriert",
      scenarioLabel: "SZENARIO",
      recorded: "Erfasst",
      incompleteError: "Bitte beantworten Sie alle Diagnoseszenarien vor dem Absenden.",
      submitBtn: "4-Achsen-Bericht berechnen",
      axes: {
        lossAversion: {
          label: "Verlustaversion & Drawdown-Asymmetrie",
          shortLabel: "Verlustaversion",
        },
        herdingBias: {
          label: "Aktualitätsbias & Herdenansteckung",
          shortLabel: "Herdenkontrolle",
        },
        overconfidence: {
          label: "Selbstüberschätzung & Kalibrierung",
          shortLabel: "Kalibrierung",
        },
        hyperbolicDiscounting: {
          label: "Hyperbolische Zeitpräferenz",
          shortLabel: "Zeitdisziplin",
        },
      },
      interpHigh: "Hochdisziplinierte mechanische Ausführung.",
      interpMid: "Moderate Verhaltensanfälligkeit. Vorab-Verpflichtungsregeln empfohlen.",
      interpLow: "Schwerer kognitiver Verlust. Hohe Wahrscheinlichkeit destruktiver Handlungen bei Volatilität.",
    },
    stress: {
      title: "Systemischer Makro-Mikro-Stresstest",
      subtitle:
        "Simulieren Sie gleichzeitige Markteinbrüche, Liquiditätsabschläge, Einkommenseinbußen und variable Zinsschocks auf Ihre Bilanz.",
      resetBaseline: "Basis zurücksetzen",
      selectRegime: "Makroökonomisches Schock-Regime wählen",
      balanceSheetTitle: "Mikro-Bilanzstruktur",
      liquidCash: "Liquide Mittel & T-Bills ($)",
      riskPortfolio: "Risikoportfolio ($)",
      monthlyIncome: "Monatliches Nettoeinkommen ($)",
      monthlyBurn: "Monatliche Fixkosten ($)",
      floatingDebt: "Variabel verzinste Schulden ($)",
      debtApr: "Aktueller Schuldzins (%)",
      verdictTitle: "Stresstest-Reichweite & Solvenzurteil",
      liquidityHaircut: "Liquiditätsabschlag",
      stressedPortfolio: "Gestresstes Portfolio",
      effectiveBuffer: "Effektiver Liquiditätspuffer",
      stressedCashflow: "Gestresster Netto-Cashflow",
      zeroIncomeRunway: "Reichweite ohne Einkommen",
      perMoUnit: "/Mon.",
      moUnit: "Mon.",
      eqShort: "AKT",
      incShort: "Eink",
      gaugeSurplus: "ÜBERSCHUSSDECKUNG",
      gaugeDeficit: "DEFIZIT-REICHWEITE",
      failureDiagnosis: "FEHLERDIAGNOSE:",
      classifications: {
        ROBUST: "ROBUST",
        STRAINED: "ANGESPANNT",
        FRAGILE: "FRAGIL",
        INSOLVENT: "INSOLVENT",
      },
      failureModes: {
        ROBUST: "Cashflow-Überschuss deckt Stressverbindlichkeiten mit resilientem Puffer.",
        STRAINED:
          "Moderate Pufferkompression; vermeiden Sie illiquide Bindungen bis Liquidität >= 12x Monatsausgaben.",
        FRAGILE:
          "Hohe Sensitivität auf Einkommens- oder Zinsschocks; Risiko von Zwangsverkäufen.",
        INSOLVENT:
          "Unmittelbares Zwangsliquidationsrisiko: Stressausgaben zehren Reserven binnen 90 Tagen auf.",
      },
    },
    ledger: {
      title: "Pre-Mortem-Entscheidungsbuch",
      subtitle:
        "Erzwingen Sie Falsifikationsauslöser und Basisraten vor jeder Kapitalallokation. Exportieren Sie prüfbare PDF-Belege.",
      logEntry: "Eintrag erfassen",
      cancelEntry: "Eingabe abbrechen",
      meanDiscipline: "Mittlere Prozessdisziplin",
      loggedDecisions: "ERFASSTE ENTSCHEIDUNGEN",
      searchPlaceholder: "Nach These, Asset oder Titel filtern...",
      filterAll: "ALLE",
      printReceipt: "Pre-Mortem-Beleg (PDF)",
      commitEntry: "Pre-Mortem-Eintrag speichern",
      thesis: "THESE",
      falsification: "FALSIFIKATIONSAUSLÖSER",
      preMortem: "PRE-MORTEM-FEHLSCHLAG",
      formTitle: "Neuer Pre-Mortem-Allokationsvertrag",
      formHint: "Automatisch bewertet nach Falsifikationsstrenge & Emotionsstatus",
      fieldTitle: "Entscheidungstitel *",
      fieldDomain: "Anlageklasse / Bereich",
      fieldCapital: "Risikokapital ($)",
      fieldEv: "Erwartete Rendite (%)",
      fieldBaseRate: "Referenz-Basisrate (%)",
      fieldEmotion: "Kognitiver Zustand",
      emotionCalm: "Ruhig / Analytisch",
      emotionFomo: "FOMO-Dringlichkeit",
      emotionPanic: "Verlustpanik",
      emotionEuphoric: "Euphorische Überzeugung",
      fieldThesis: "Zentrale Allokationsthese *",
      fieldFalsification: "Harter Falsifikationsauslöser *",
      fieldPreMortem: "Pre-Mortem-Fehlerszenario *",
      placeholderTitle: "z. B. 10 % Position in kurzlaufenden TIPS aufbauen",
      placeholderThesis: "Beschreiben Sie den strukturellen Mechanismus mit positivem Erwartungswert...",
      placeholderFalsification: "Exakte Kennzahl oder Ereignis für den mechanischen Ausstieg...",
      placeholderPreMortem: "Angenommen in 12 Monaten -40 %. Was ist gebrochen?",
      mandatoryError:
        "Titel, These, Falsifikationsauslöser und Pre-Mortem-Szenario sind Pflichtfelder.",
      cancelBtn: "Abbrechen",
      emptyFilter: "Keine Einträge entsprechen dem aktuellen Filter.",
      logFirstBtn: "Ersten Pre-Mortem erfassen",
      riskLabel: "Risiko",
      baseRateLabel: "Basisrate",
      disciplineLabel: "DISZIPLIN",
      stateLabel: "ZUSTAND",
      sparklineTitle: "Verlauf der Prozessdisziplin",
      sparklineEmpty: "Erfassen Sie mindestens 1 Eintrag für den Rationalitätstrend.",
      deleteEntry: "Eintrag löschen",
      printPdfBtn: "Als PDF drucken",
      downloadPdfBtn: "PDF herunterladen",
      pdfReportSubtitle: "Pre-Mortem Entscheidungsbuch-Bericht",
      totalCapitalLabel: "Gesamtes Risikokapital",
      statuses: {
        OPEN: "OFFEN",
        VALIDATED: "BESTÄTIGT",
        FALSIFIED: "FALSIFIZIERT",
      },
      emotions: {
        CALM_ANALYTICAL: "Ruhig / Analytisch",
        FOMO_URGENCY: "FOMO-Dringlichkeit",
        LOSS_PANIC: "Verlustpanik",
        EUPHORIC_CONVICTION: "Euphorische Überzeugung",
      },
    },
    models: {
      title: "Kodex Mentaler Modelle",
      subtitle:
        "Mathematische Invarianten erster Prinzipien und Verhaltensfehler, die Kapitalwachstum und Ruinvermeidung steuern.",
      searchPlaceholder: "Formel, Bias oder Mechanik suchen...",
      allDomains: "Alle",
      unlockedCount: "Modelle freigeschaltet",
      coreAccess: "BASISZUGANG",
      tierLabel: "STUFE",
      requiresTier: "Benötigt",
      failureMode: "FEHLERMODUS:",
      tacticalProtocol: "TAKTISCHES PROTOKOLL:",
      unlockBtn: "Freischalten",
      domains: {
        Behavioral: "Verhaltensökonomie",
        Quantitative: "Quantitativ",
        "Macro-Systemic": "Makro-Systemisch",
        "Risk Mechanics": "Risikomechanik",
      },
    },
    briefs: {
      title: "Forensische Forschungsberichte",
      subtitle:
        "Historische Post-Mortems zu Liquiditätskaskaden, Korrelationssprüngen und Orderflow-Fallen. Schocks direkt in den Stresstest laden.",
      allCategories: "Alle",
      minRead: "Min.",
      loadShockBtn: "Schock in Stresstest laden",
      mechanicsHeader: "FORENSISCHE MECHANIK-ANALYSE",
      requiresTier: "Benötigt",
      categories: {
        "Liquidity Cascade": "Liquiditätskaskade",
        "Behavioral Contagion": "Verhaltensansteckung",
        "Sovereign Rates": "Staatsanleihen-Zinsen",
        "Leverage & Convexity": "Hebel & Konvexität",
      },
    },
    modals: {
      licenseTitle: "Zugriffsstufe & Lizenzaktivierung",
      activateExisting: "Vorhandenen Lizenzschlüssel aktivieren",
      activateBtn: "Schlüssel aktivieren",
      resetFree: "Auf Kostenlos zurücksetzen",
      revertedFree: "Auf kostenlose Diagnosestufe zurückgesetzt.",
      accessTab: "Sofortigen Zugang erhalten",
      activateTab: "Lizenzschlüssel aktivieren",
      selectPlanLabel: "Gekauften Whop-Tarif wählen",
      planProOption: "Tactical Pass — {price} (Pro · Vollzugriff)",
      planLabOption: "Forensic Lab — {price} (Vollzugriff)",
      keyPlaceholder: "Eindeutigen Whop-Lizenzschlüssel einfügen...",
      deactivateBtn: "Schlüssel deaktivieren / wechseln",
      activeLicensePrefix: "LIZENZ",
      activatedOn: "Aktiviert",
      buyerGuideTitle: "So aktivieren Sie Ihren Whop-Schlüssel",
      buyerGuideSteps: [
        "Schließen Sie den Checkout auf Whop für Tactical Pass ({proPrice}) oder Forensic Lab ({labPrice}) ab.",
        "Öffnen Sie direkt nach dem Kauf die Software-App in Ihrem Whop-Dashboard, um Ihren eindeutigen Schlüssel zu kopieren.",
        "Kehren Sie hierher zurück, wählen Sie Ihren Tarif im Tab ‚Lizenzschlüssel aktivieren‘, fügen Sie den Schlüssel ein und schalten Sie alles frei.",
      ],
      getProBtn: "Tactical Pass holen — {price}",
      getLabBtn: "Forensic Lab holen — {price}",
      alreadyHaveKey: "Bereits gekauft? Eindeutigen Whop-Schlüssel aktivieren",
      ownerPreviewLabel: "INHABER-VORSCHAU",
      activeBadge: "AKTIV",
      purchaseCheckout: "Über Checkout kaufen",
      includedDefault: "Standardmäßig enthalten",
      backupTitle: "Verwahrung & JSON-Backup-Engine",
      exportTab: "JSON-Export / Import",
      privacyTab: "Datenschutz & Speicher-Inspektor",
      backupDesc:
        "Keine Cloud-Server speichern Ihre Bilanz oder Ihr Entscheidungsbuch. Exportieren Sie vor dem Löschen des Browsers ein JSON-Archiv.",
      entriesCount: "Einträge",
      downloadJson: "JSON-Backup herunterladen",
      importJson: "JSON-Backup importieren",
      exportedFeedback: "Vollständiges lokales JSON-Backup exportiert.",
      restoredFeedback: "Einträge und Simulationsparameter wiederhergestellt.",
      purgedFeedback: "Alle lokalen Daten gelöscht und Werksbasis wiederhergestellt.",
      parseError: "Fehler beim Einlesen der JSON-Backupdatei.",
      custodyActive: "100% Lokale Verwahrung Aktiv",
      custodyDesc:
        "Alle Finanzparameter, Diagnosen und Einträge verbleiben ausschließlich im localStorage Ihres Browsers ohne jegliche Telemetrie.",
      namespacedKeys: "LOKALE SCHLÜSSEL",
      resetBaselineHint: "Gesamten lokalen Speicher auf die Ausgangsbasis zurücksetzen.",
      purgeData: "Lokale Daten löschen",
      confirmPurge: "Löschen bestätigen",
      exportPdfBtn: "PDF exportieren / drucken",
      downloadPdfBtn: "PDF herunterladen",
      receiptTitle: "Pre-Mortem-Entscheidungsbeleg",
      loggedAt: "Erfasst",
      processDiscipline: "PROZESSDISZIPLIN",
      statusLabel: "STATUS",
      capitalAtRisk: "Risikokapital",
      expectedValue: "Erwartungswert",
      refBaseRate: "Referenz-Basisrate",
      executionState: "Ausführungszustand",
      secThesis: "1. Zentrale Allokationsthese",
      secFalsification: "2. Harter Falsifikationsauslöser",
      secPreMortem: "3. Pre-Mortem-Fehlerszenario",
      secPostMortem: "4. Post-Mortem-Auditnotizen",
      documentId: "DOKUMENT-ID",
      custodyArchive: "VERWAHRUNG: LOKALES CLIENT-ARCHIV",
      closeModal: "Fenster schließen",
      tiers: {
        FREE: {
          name: "Kostenlose Diagnose",
          audience: "Für individuelle Kalibrierung",
          cadence: "Dauerhafter lokaler Zugriff",
          limits: [
            "Zinseszins- & Friktionssimulator",
            "Vollständige 4-Achsen-Diagnose (12 Fragen)",
            "Unbegrenztes Pre-Mortem-Entscheidungsbuch",
            "4 Kernmodelle + 2 Forensik-Berichte",
          ],
        },
        PRO: {
          name: "Pro Taktik-Pass",
          audience: "Für disziplinierte Allokatoren",
          cadence: "Einmalige Taktik-Lizenz",
          limits: [
            "Alle 6 Terminal-Module zu 100 % freigeschaltet",
            "Vollständiger Mental-Models-Kodex (8/8)",
            "Alle 5 Forensik-Briefs (inkl. LTCM & 1970er)",
            "1-Klick-Schock-Injektion & volle PDF-Exporte",
          ],
        },
        LAB: {
          name: "Forensik-Lab-Abo",
          audience: "Für systematische Risiko-Operatoren",
          cadence: "Monatlicher Forschungszugang",
          limits: [
            "Alle Funktionen des Pro Taktik-Passes",
            "Gesamter Kodex Mentaler Modelle",
            "LTCM 1998 & 1970er Stagflation-Berichte",
            "1-Klick-Schock-Injektion in den Stresstest",
          ],
        },
      },
      licenseMessages: {
        empty: "Lizenzschlüssel eingeben.",
        labUnlocked: "Forensik-Lab-Zugang freigeschaltet.",
        proUnlocked: "Pro Taktik-Pass freigeschaltet.",
        serverVerified: "Über Lizenzserver verifiziert.",
        rejected: "Lizenzschlüssel vom Prüfserver abgelehnt.",
        unreachable: "Prüfserver nicht erreichbar.",
        labLocal: "Forensik-Lab-Schlüsselformat lokal verifiziert.",
        proLocal: "Pro-Taktik-Pass-Schlüsselformat lokal verifiziert.",
        unrecognized: "Ungültiges Whop-Lizenzformat. Fügen Sie Ihren eindeutigen 12–64-stelligen Schlüssel aus der Whop-Software-App ein.",
      },
    },
  },
  hi: mergeStrings(UI_PACKS_B.hi),
  ar: mergeStrings(UI_PACKS_A.ar),
  pt: mergeStrings(UI_PACKS_A.pt),
  ja: mergeStrings(UI_PACKS_A.ja),
  ko: mergeStrings(UI_PACKS_A.ko),
  ru: mergeStrings(UI_PACKS_A.ru),
  ms: mergeStrings(UI_PACKS_A.ms),
  vi: mergeStrings(UI_PACKS_A.vi),
  th: mergeStrings(UI_PACKS_B.th),
  tr: mergeStrings(UI_PACKS_B.tr),
  it: mergeStrings(UI_PACKS_B.it),
  nl: mergeStrings(UI_PACKS_B.nl),
  pl: mergeStrings(UI_PACKS_B.pl),
  bn: mergeStrings(UI_PACKS_B.bn),
};

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0]
  );
}

export function detectBrowserLanguage(
  navigatorLang?: string | null
): LanguageCode {
  if (!navigatorLang) return "en";
  const normalized = navigatorLang.trim().toLowerCase();
  const base = normalized.split(/[-_]/)[0];

  const exact = SUPPORTED_LANGUAGES.find(
    (l) => l.code === base || l.locale.toLowerCase() === normalized
  );
  return exact ? exact.code : "en";
}
