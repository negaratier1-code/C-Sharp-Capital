import { MentalModelItem } from "../types/finance";

/**
 * Modular Mental Models Codex
 * Append new framework objects to expand the codex without touching UI components.
 */
export const MENTAL_MODELS: MentalModelItem[] = [
  {
    id: "ergodicity_ruin",
    title: "Ergodicity & Non-Linear Ruin",
    domain: "Risk Mechanics",
    formulaOrRule: "Ensemble Avg != Time Avg; P(Ruin) > 0 => Long-Run E[Wealth] -> 0",
    coreMechanism:
      "An individual investor experiences a single sequential path over time, not the average across 1,000 parallel universes. A strategy with +15% arithmetic expectation but a 5% annual probability of total wipeout eventually reaches zero with certainty.",
    failureMode:
      "Using cross-sectional industry averages or leveraged backtests to justify position sizes that expose the balance sheet to an absorbing barrier (margin call or forced liquidation).",
    tacticalProtocol:
      "Hard-cap single-thesis downside so worst-case correlated stress leaves >= 12 months of liquid operational runway untouched.",
    requiredTier: "FREE",
  },
  {
    id: "fractional_kelly",
    title: "Fractional Kelly Sizing",
    domain: "Quantitative",
    formulaOrRule: "f* = (bp - q) / b ; Tactical Allocation = 0.25f* to 0.50f*",
    coreMechanism:
      "Full Kelly maximizes geometric growth only when edge (p) and payoff odds (b) are known with zero estimation error. Because real-world parameters drift, half-Kelly captures 75% of maximum growth rate while cutting portfolio variance by 50%.",
    failureMode:
      "Over-estimating win probability (p) during bull regimes, resulting in over-betting past the peak of the growth curve where higher size produces lower long-term wealth.",
    tacticalProtocol:
      "Never size above 0.50x implied Kelly. Apply a 25% hair-cut to estimated win probability when correlations exceed 0.60.",
    requiredTier: "FREE",
  },
  {
    id: "prospect_asymmetry",
    title: "Prospect Theory & Disposition Asymmetry",
    domain: "Behavioral",
    formulaOrRule: "v(-x) ~ 2.25 * v(+x) | Risk-Averse in Gains, Risk-Seeking in Losses",
    coreMechanism:
      "Humans experience roughly 2.25x more pain from a unit loss than pleasure from an equivalent gain. Paradoxically, this causes investors to sell winners prematurely to lock in certainty while holding losers hoping to 'break even'.",
    failureMode:
      "Portfolio becomes a collection of deteriorating underperformers while compounding powerhouses are trimmed early for psychological comfort.",
    tacticalProtocol:
      "Evaluate every existing holding daily as if entering fresh with cash today. If you would not buy it at market price, entry cost basis is irrelevant.",
    requiredTier: "FREE",
  },
  {
    id: "base_rate_neglect",
    title: "Outside View & Base Rate Calibration",
    domain: "Behavioral",
    formulaOrRule: "Posterior P(H|E) = [P(E|H) * P(H)] / P(E)",
    coreMechanism:
      "Decision-makers naturally construct vivid 'inside-view' narratives around specific deals while ignoring the statistical reference class of similar past ventures.",
    failureMode:
      "Assigning 70% success probability to an early-stage venture or turnaround trade when the empirical reference class succeeds < 15% of the time.",
    tacticalProtocol:
      "Mandate a reference-class base rate line item in every Pre-Mortem entry before calculating expected value.",
    requiredTier: "FREE",
  },
  {
    id: "convexity_concavity",
    title: "Payoff Convexity vs. Short-Volatility Concavity",
    domain: "Quantitative",
    formulaOrRule: "f((x+y)/2) <= (f(x)+f(y))/2 => Positive Second Derivative (Gamma > 0)",
    coreMechanism:
      "Convex structures cap downside while preserving unbounded or accelerating upside under volatility. Concave structures ('picking up pennies in front of a steamroller') generate steady small yields until a tail event erases years of carry.",
    failureMode:
      "Confusing low historical volatility or high Sharpe ratio in calm markets with low structural risk when the underlying payoff is short tail-volatility.",
    tacticalProtocol:
      "Audit yield-bearing instruments for hidden short-put exposure, illiquidity gates, or covenant cliff triggers.",
    requiredTier: "PRO",
  },
  {
    id: "minsky_instability",
    title: "Minsky Financial Instability Cycle",
    domain: "Macro-Systemic",
    formulaOrRule: "Hedge Finance -> Speculative Finance -> Ponzi Refinancing",
    coreMechanism:
      "Prolonged macroeconomic stability induces lenders and borrowers to compress risk margins, transitioning balance sheets from cashflow-covered debt (Hedge) to interest-only rollover (Speculative) to asset-appreciation dependence (Ponzi).",
    failureMode:
      "Assuming historical credit availability persists during rate shocks, leaving floating-rate liabilities stranded when collateral values reprice.",
    tacticalProtocol:
      "Stress-test personal and business debt service coverage ratios against +350 bps floating rate shocks.",
    requiredTier: "PRO",
  },
  {
    id: "liquidity_spirals",
    title: "Second-Order Collateral & Haircut Spirals",
    domain: "Macro-Systemic",
    formulaOrRule: "Margin Call -> Forced Sale -> Lower Mark -> Higher Haircut -> Deeper Margin Call",
    coreMechanism:
      "During stress, asset correlations converge toward 1.0 not because fundamentals merge, but because multi-asset funds sell whatever remains liquid to meet collateral calls on illiquid holdings.",
    failureMode:
      "Relying on 'uncorrelated' risk assets as emergency liquidity reserves during acute systemic deleveraging.",
    tacticalProtocol:
      "Segregate survival liquidity exclusively into sovereign T-bills or FDIC-insured cash; assign zero emergency liquidity credit to risk assets.",
    requiredTier: "LAB",
  },
  {
    id: "hyperbolic_drag",
    title: "Hyperbolic Time-Preference Erosion",
    domain: "Behavioral",
    formulaOrRule: "V(t) = A / (1 + k * D) vs. Exponential e^(-r*t)",
    coreMechanism:
      "Human discounting drops sharply between 'now' and 'next month', then flattens out. This time-inconsistency explains why disciplined 20-year plans collapse in year 3 when immediate gratification or panic demands relief.",
    failureMode:
      "Sacrificing a high-IRR compounding runway for immediate dopamine, premature lifestyle inflation, or chronic fee leakage.",
    tacticalProtocol:
      "Pre-commit rebalancing rules and impose a mandatory 72-hour cooling-off ledger entry before altering long-horizon allocations.",
    requiredTier: "LAB",
  },
];
