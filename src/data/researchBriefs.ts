import { ResearchBriefItem } from "../types/finance";

/**
 * Modular Forensic Research Briefs
 * Expand by adding structured case-study objects to this array.
 */
export const RESEARCH_BRIEFS: ResearchBriefItem[] = [
  {
    id: "brief_2008_repo",
    code: "FRB-2008-01",
    title: "The 2008 Repo Haircut Spiral & Wholesale Funding Evaporation",
    era: "2007–2009",
    category: "Liquidity Cascade",
    readTimeMinutes: 7,
    executiveAbstract:
      "How overnight collateral haircuts jumped from 0–2% to 45%+ across structured credit, transforming seemingly solvent balance sheets into forced sellers within 72 hours.",
    quantitativeMetrics: [
      { label: "Peak Tri-Party Haircut Shift", value: "2% -> 45%" },
      { label: "S&P 500 Peak-to-Trough", value: "-56.8%" },
      { label: "Credit Spread Widening (HY)", value: "+1,680 bps" },
      { label: "Cross-Asset Correlation", value: "0.89" },
    ],
    mechanicsBreakdown: [
      "Maturity mismatch: short-term overnight liabilities funded long-duration, complex collateral.",
      "Margin pro-cyclicality: falling mark-to-market prices triggered higher haircuts, compounding capital deficits faster than asset sales could cure them.",
      "Behavioral freeze: institutional committees anchored to prior ratings delayed loss recognition until liquidity bids disappeared completely.",
    ],
    linkedRegimeId: "credit_crunch_tail",
    requiredTier: "FREE",
  },
  {
    id: "brief_disposition_retail",
    code: "FRB-2021-02",
    title: "Disposition Effect & Negative-Gamma Chasing in Retail Order Flow",
    era: "2020–2022",
    category: "Behavioral Contagion",
    readTimeMinutes: 6,
    executiveAbstract:
      "Empirical analysis of retail trading cohorts demonstrating how premature profit-taking on winners and averaging down on terminal losers creates -4.8% annualized behavioral drag.",
    quantitativeMetrics: [
      { label: "Annualized Timing Drag", value: "-4.80% / yr" },
      { label: "Winner vs. Loser Hold Ratio", value: "0.58x" },
      { label: "Turnover Fee & Slippage Drag", value: "-1.95% / yr" },
      { label: "10-Yr Compounding Gap ($100k)", value: "-$91,400" },
    ],
    mechanicsBreakdown: [
      "Loss aversion asymmetry incentivizes investors to harvest small +8% gains for emotional validation while allowing -40% drawdowns to fester.",
      "Herding spikes during peak implied volatility force participants to buy high-cost convexity right before volatility mean-reverts.",
      "Pre-commitment falsification triggers cut realized left-tail variance by over 41% in disciplined cohorts.",
    ],
    linkedRegimeId: "stagflation_squeeze",
    requiredTier: "FREE",
  },
  {
    id: "brief_uk_ldi_2022",
    code: "FRB-2022-03",
    title: "2022 UK Gilt LDI Margin Cascade & Duration Convexity Trap",
    era: "September 2022",
    category: "Sovereign Rates",
    readTimeMinutes: 8,
    executiveAbstract:
      "When 'risk-free' sovereign bond yields surged 130 bps in four sessions, leveraged Liability-Driven Investment (LDI) pension sleeves faced immediate collateral exhaustion.",
    quantitativeMetrics: [
      { label: "30Y Gilt Yield Spike (4 Days)", value: "+132 bps" },
      { label: "Long-Gilt Price Drawdown", value: "-31.4%" },
      { label: "Embedded LDI Leverage", value: "4.0x - 7.0x" },
      { label: "Emergency Liquidity Window", value: "< 48 hrs" },
    ],
    mechanicsBreakdown: [
      "Low-volatility regimes lulled trustees into treating 30-year sovereign duration as low-risk collateral despite extreme convexity.",
      "Pooled LDI vehicles lacked operational speed to call fresh cash from corporate sponsors inside 24-hour variation margin deadlines.",
      "Resulted in forced selling of the underlying gilt market itself until central bank intervention stabilized bid depth.",
    ],
    linkedRegimeId: "sovereign_yield_shock",
    requiredTier: "PRO",
  },
  {
    id: "brief_ltcm_1998",
    code: "FRB-1998-04",
    title: "LTCM 1998: Model Overconfidence & Value-at-Risk Blindness",
    era: "August–September 1998",
    category: "Leverage & Convexity",
    readTimeMinutes: 9,
    executiveAbstract:
      "How 25:1 balance-sheet leverage turned convergent statistical arbitrage trades into an existential liquidity crisis when Russia's default triggered global flight-to-quality.",
    quantitativeMetrics: [
      { label: "Balance Sheet Leverage", value: "25.4x" },
      { label: "VaR Model Daily Horizon Error", value: "8.3 sigma" },
      { label: "Peak Equity Drawdown", value: "-92.1%" },
      { label: "Off-Balance Notional", value: "$1.25T" },
    ],
    mechanicsBreakdown: [
      "Gaussian VaR models assumed historical covariance matrices remained stationary under market stress.",
      "Crowded consensus trades meant every rival desk liquidated identical convergence spreads simultaneously, widening spreads further.",
      "Demonstrates why statistical edge without solvency runway is mathematically fragile.",
    ],
    linkedRegimeId: "deflationary_shock",
    requiredTier: "LAB",
  },
  {
    id: "brief_1970s_stagflation",
    code: "FRB-1974-05",
    title: "Nominal Illusion vs. Real Purchasing Power Erosion (1973–1981)",
    era: "1973–1981",
    category: "Sovereign Rates",
    readTimeMinutes: 8,
    executiveAbstract:
      "Deconstructing money illusion: why flat nominal equity returns during persistent 7–11% inflation quietly destroyed over 48% of real household purchasing power.",
    quantitativeMetrics: [
      { label: "Cumulative CPI Surge", value: "+104.2%" },
      { label: "Real Equity Drawdown (1973-74)", value: "-53.6%" },
      { label: "Peak Policy Rate", value: "20.0%" },
      { label: "Real Bond Yield Compression", value: "-3.8% avg" },
    ],
    mechanicsBreakdown: [
      "Investors anchored to nominal account balances failed to adjust lifestyle burn and hurdle rates for monetary debasement.",
      "Multiple compression (P/E falling from 19x to 7x) overwhelmed nominal corporate earnings growth.",
      "Pricing-power cashflows and short-duration floating bills preserved optionality while long-duration fixed assets bled.",
    ],
    linkedRegimeId: "stagflation_squeeze",
    requiredTier: "LAB",
  },
];
