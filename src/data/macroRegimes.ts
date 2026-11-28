import { MacroRegimePreset } from "../types/finance";

/**
 * Modular Macro Regime Presets
 * Add new regime scenarios here to expand the Systemic Macro-Micro Stress Tester.
 */
export const MACRO_REGIMES: MacroRegimePreset[] = [
  {
    id: "baseline_expansion",
    name: "Orderly Disinflationary Baseline",
    regimeCode: "REG-01",
    summary: "Contained inflation, steady credit availability, and moderate equity volatility without systemic deleveraging.",
    inflationShockPct: 2.5,
    equityDrawdownPct: 10,
    floatingRateSpikeBps: 0,
    incomeCompressionPct: 0,
    liquidityHaircutPct: 0,
    historicalAnalogue: "2017 Low-Volatility Expansion",
  },
  {
    id: "stagflation_squeeze",
    name: "Stagflationary Margin Compression",
    regimeCode: "REG-02",
    summary: "Persistent cost-push inflation erodes real purchasing power while central banks hold policy rates restrictive.",
    inflationShockPct: 7.5,
    equityDrawdownPct: 28,
    floatingRateSpikeBps: 300,
    incomeCompressionPct: 12,
    liquidityHaircutPct: 10,
    historicalAnalogue: "1973-1974 / 2022 Dual Bond-Equity Drawdown",
  },
  {
    id: "credit_crunch_tail",
    name: "Systemic Credit Crunch & Deleveraging",
    regimeCode: "REG-03",
    summary: "Interbank funding freezes, credit spreads blow out, illiquid assets face steep haircuts, and employment contracts.",
    inflationShockPct: 1.5,
    equityDrawdownPct: 48,
    floatingRateSpikeBps: 225,
    incomeCompressionPct: 30,
    liquidityHaircutPct: 25,
    historicalAnalogue: "2008 Q4 Repo & Collateral Spiral",
  },
  {
    id: "sovereign_yield_shock",
    name: "Sovereign Term-Premium & Rate Shock",
    regimeCode: "REG-04",
    summary: "Long-end sovereign yields reprice rapidly, punishing duration-heavy portfolios and floating-rate borrowers simultaneously.",
    inflationShockPct: 5.2,
    equityDrawdownPct: 32,
    floatingRateSpikeBps: 450,
    incomeCompressionPct: 15,
    liquidityHaircutPct: 12,
    historicalAnalogue: "1994 Bond Massacre / 2022 UK Gilt LDI Crisis",
  },
  {
    id: "deflationary_shock",
    name: "Acute Demand Shock & Liquidity Freeze",
    regimeCode: "REG-05",
    summary: "Sudden cashflow interruption forces leveraged operators to liquidate productive assets at distressed bids.",
    inflationShockPct: 0.5,
    equityDrawdownPct: 38,
    floatingRateSpikeBps: 100,
    incomeCompressionPct: 40,
    liquidityHaircutPct: 18,
    historicalAnalogue: "March 2020 Dash-for-Cash",
  },
];
