import { DiagnosticQuestion } from "../types/finance";

/**
 * Modular Diagnostic Question Bank
 * Add new objects to this array to expand the 4-axis behavioral assessment.
 */
export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "la_01",
    axis: "lossAversion",
    axisLabel: "Loss Aversion & Drawdown Asymmetry",
    scenario: "A core position drops 22% following an earnings miss that leaves your 5-year cashflow thesis intact.",
    prompt: "How do you execute capital allocation over the next 48 hours?",
    options: [
      {
        id: "la_01_a",
        label: "Liquidate the entire position to stop further psychological pain",
        rationale: "Realizes drawdown at peak volatility due to asymmetric loss pain.",
        rationalityScore: 15,
      },
      {
        id: "la_01_b",
        label: "Hold motionless while checking price ticks every 15 minutes",
        rationale: "Freeze response; avoids explicit realization while degrading attention.",
        rationalityScore: 45,
      },
      {
        id: "la_01_c",
        label: "Re-underwrite the falsification criteria before sizing up or trimming",
        rationale: "Separates mark-to-market noise from thesis invalidation.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "la_02",
    axis: "lossAversion",
    axisLabel: "Loss Aversion & Drawdown Asymmetry",
    scenario: "You hold two positions: Asset A is up +38%, Asset B is down -29%. You must raise $15,000 in cash immediately.",
    prompt: "Which position do you liquidate without new fundamental data?",
    options: [
      {
        id: "la_02_a",
        label: "Sell Asset A exclusively to lock in a 'guaranteed win'",
        rationale: "Classic disposition effect: cutting winners to avoid booking a loss.",
        rationalityScore: 20,
      },
      {
        id: "la_02_b",
        label: "Sell equal halves of A and B regardless of forward expected value",
        rationale: "Naive diversification heuristic ignores tax-loss and EV asymmetry.",
        rationalityScore: 55,
      },
      {
        id: "la_02_c",
        label: "Rank forward expected return and tax-adjusted cost, ignoring entry price",
        rationale: "Eliminates anchoring to historical cost basis.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "la_03",
    axis: "lossAversion",
    axisLabel: "Loss Aversion & Drawdown Asymmetry",
    scenario: "A coin-flip investment offers +150% upside on heads and -50% downside on tails (positive EV = +50%).",
    prompt: "At 3% portfolio sizing, how do you treat repeated independent bets?",
    options: [
      {
        id: "la_03_a",
        label: "Decline the bet because losing 50% feels worse than gaining 150%",
        rationale: "Myopic loss aversion rejects strong positive expectation at safe sizing.",
        rationalityScore: 25,
      },
      {
        id: "la_03_b",
        label: "Take it once, then stop if the first flip loses",
        rationale: "Outcome bias disrupts repeated independent statistical edge.",
        rationalityScore: 50,
      },
      {
        id: "la_03_c",
        label: "Execute systematically across trials using fractional Kelly sizing",
        rationale: "Captures ergodic geometric compounding without ruin exposure.",
        rationalityScore: 100,
      },
    ],
  },
  {
    id: "hb_01",
    axis: "herdingBias",
    axisLabel: "Recency & Herding Contagion",
    scenario: "An asset class has compounded +42% annually for 3 straight years and dominates mainstream media narratives.",
    prompt: "How does recent trailing performance influence your allocation model?",
    options: [
      {
        id: "hb_01_a",
        label: "Increase weight aggressively so you do not miss the generational shift",
        rationale: "Performance chasing at compressed forward risk premiums.",
        rationalityScore: 15,
      },
      {
        id: "hb_01_b",
        label: "Match consensus benchmark weighting to avoid underperforming peers",
        rationale: "Career/social risk minimization substitutes for absolute risk control.",
        rationalityScore: 50,
      },
      {
        id: "hb_01_c",
        label: "Evaluate valuation multiple expansion and implied forward IRR",
        rationale: "Recognizes mean reversion of multiples and crowding fragility.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "hb_02",
    axis: "herdingBias",
    axisLabel: "Recency & Herding Contagion",
    scenario: "Three respected macro commentators simultaneously predict an imminent systemic market crash within 60 days.",
    prompt: "What happens to your pre-planned portfolio rebalancing schedule?",
    options: [
      {
        id: "hb_02_a",
        label: "Move 80% to cash immediately until consensus turns bullish again",
        rationale: "Replaces probabilistic base rates with narrative salience.",
        rationalityScore: 15,
      },
      {
        id: "hb_02_b",
        label: "Pause scheduled contributions while waiting for 'clarity'",
        rationale: "Behavioral paralysis creates uncompensated timing drag.",
        rationalityScore: 45,
      },
      {
        id: "hb_02_c",
        label: "Verify solvency runway first, then adhere to mechanical rebalancing bands",
        rationale: "Separates liquidity protection from consensus panic.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "hb_03",
    axis: "herdingBias",
    axisLabel: "Recency & Herding Contagion",
    scenario: "Your last 4 consecutive trades or decisions ended in small losses despite following a sound checklist.",
    prompt: "How do you adjust risk rules on trade #5?",
    options: [
      {
        id: "hb_03_a",
        label: "Abandon the system and adopt whatever strategy outperformed last month",
        rationale: "Recency-driven strategy hopping destroys long-run statistical edge.",
        rationalityScore: 20,
      },
      {
        id: "hb_03_b",
        label: "Double position size to recover the 4-loss drawdown quickly",
        rationale: "Martingale tilt compounds variance into catastrophic ruin risk.",
        rationalityScore: 10,
      },
      {
        id: "hb_03_c",
        label: "Audit sample size against expected variance before changing parameters",
        rationale: "Distinguishes variance clusters from structural regime breaks.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "oc_01",
    axis: "overconfidence",
    axisLabel: "Overconfidence & Calibration",
    scenario: "You are sizing a concentrated high-conviction bet where you believe you possess an informational edge.",
    prompt: "What confidence interval do you assign to your base-case outcome?",
    options: [
      {
        id: "oc_01_a",
        label: "Narrow range (+/- 5%), allocating 35% of liquid net worth",
        rationale: "Precision illusion and severe under-estimation of fat tails.",
        rationalityScore: 15,
      },
      {
        id: "oc_01_b",
        label: "Moderate range (+/- 15%) with an informal mental stop-loss",
        rationale: "Unwritten mental stops routinely fail during gap openings.",
        rationalityScore: 45,
      },
      {
        id: "oc_01_c",
        label: "Wide 90% confidence interval with capped max-loss and pre-mortem trigger",
        rationale: "Respects epistemic uncertainty and protects geometric survival.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "oc_02",
    axis: "overconfidence",
    axisLabel: "Overconfidence & Calibration",
    scenario: "Over the past year, a concentrated portfolio bet gained +68% during a broad liquidity expansion.",
    prompt: "How do you attribute the primary driver of that return?",
    options: [
      {
        id: "oc_02_a",
        label: "Superior thesis selection and analytical skill; increase leverage",
        rationale: "Self-attribution bias mistakes beta tailwinds for repeatable alpha.",
        rationalityScore: 15,
      },
      {
        id: "oc_02_b",
        label: "Mostly skill with minor market help; keep concentration uncapped",
        rationale: "Underweights regime correlation risk.",
        rationalityScore: 45,
      },
      {
        id: "oc_02_c",
        label: "Decompose beta vs. idiosyncratic alpha and rebalance back to risk budget",
        rationale: "Prevents unintended concentration drift after bull runs.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "oc_03",
    axis: "overconfidence",
    axisLabel: "Overconfidence & Calibration",
    scenario: "Before committing capital to a private deal or illiquid venture, only upside projections are provided.",
    prompt: "What is your first analytical step?",
    options: [
      {
        id: "oc_03_a",
        label: "Accept the sponsor's base-case IRR and invest before the window closes",
        rationale: "Scarcity urgency bypasses independent downside modeling.",
        rationalityScore: 15,
      },
      {
        id: "oc_03_b",
        label: "Haircut the sponsor's projected IRR by 20% as a rule of thumb",
        rationale: "Arbitrary haircut misses structural leverage or liquidity covenants.",
        rationalityScore: 55,
      },
      {
        id: "oc_03_c",
        label: "Run an explicit Pre-Mortem using historical base-rate failure statistics",
        rationale: "Anchors analysis in outside-view base rates rather than inside-view pitch.",
        rationalityScore: 100,
      },
    ],
  },
  {
    id: "hd_01",
    axis: "hyperbolicDiscounting",
    axisLabel: "Hyperbolic Discounting & Time Preference",
    scenario: "You receive an unexpected $25,000 bonus while maintaining an unhedged 3-month emergency reserve.",
    prompt: "How do you allocate the cash windfall?",
    options: [
      {
        id: "hd_01_a",
        label: "Upgrade recurring fixed lifestyle obligations immediately",
        rationale: "Ratchets monthly burn permanently upward and compresses runway.",
        rationalityScore: 15,
      },
      {
        id: "hd_01_b",
        label: "Deploy 100% into high-volatility speculative assets for rapid multiplication",
        rationale: "Impatience converts liquidity buffer into correlated tail exposure.",
        rationalityScore: 35,
      },
      {
        id: "hd_01_c",
        label: "Fund the 6-month T-bill runway floor first, then deploy surplus mechanically",
        rationale: "Secures optionality and eliminates forced-seller risk.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "hd_02",
    axis: "hyperbolicDiscounting",
    axisLabel: "Hyperbolic Discounting & Time Preference",
    scenario: "Compare two structures: Option X pays 100% in 12 months; Option Y compounds quietly at 11% for 15 years.",
    prompt: "Which friction most frequently breaks your long-horizon compounding plans?",
    options: [
      {
        id: "hd_02_a",
        label: "Boredom in years 2-4 leads me to rotate into fast-moving narratives",
        rationale: "Interrupting compounding early sacrifices exponential back-loaded curve.",
        rationalityScore: 20,
      },
      {
        id: "hd_02_b",
        label: "Ignoring annual fee drag (1.5%+) because it looks small on year 1 statements",
        rationale: "Linear intuition underestimates compound fee erosion over decades.",
        rationalityScore: 45,
      },
      {
        id: "hd_02_c",
        label: "Neither — I automate core compounding and isolate speculation in a capped bucket",
        rationale: "Institutional ring-fencing preserves the compounding core.",
        rationalityScore: 95,
      },
    ],
  },
  {
    id: "hd_03",
    axis: "hyperbolicDiscounting",
    axisLabel: "Hyperbolic Discounting & Time Preference",
    scenario: "Short-term debt at 19% APR sits alongside an opportunity claiming 14% projected annual returns.",
    prompt: "Which liability vs. asset action holds mathematical priority?",
    options: [
      {
        id: "hd_03_a",
        label: "Pay minimums on the 19% debt to keep capital chasing the 14% upside",
        rationale: "Negative carry trade guaranteed to destroy net equity.",
        rationalityScore: 10,
      },
      {
        id: "hd_03_b",
        label: "Split cash 50/50 between debt paydown and speculative upside",
        rationale: "Emotional compromise leaves high-cost negative compounding active.",
        rationalityScore: 45,
      },
      {
        id: "hd_03_c",
        label: "Extinguish the 19% guaranteed negative carry immediately after minimum liquidity",
        rationale: "Captures risk-free, tax-free 19% hurdle rate before risky deployment.",
        rationalityScore: 100,
      },
    ],
  },
];
