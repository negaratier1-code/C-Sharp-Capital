/**
 * ============================================================================
 * C-SHARP CAPITAL — PLUG & PLAY WHOP MONETIZATION & LICENSE CONFIGURATION
 * ============================================================================
 * Non-technical owner instructions:
 * To connect live global payments and Whop Software license validation,
 * edit ONLY the constants below (or unlock the private owner drawer via
 * your dedicated owner key).
 */
export const APP_CONFIG = {
  brandName: "C-Sharp Capital",
  tagline: "Cold mechanics of money and the human mind.",
  proOneTimeCheckoutUrl: "https://whop.com/c-sharp-capital/c-sharp-tactical-pass-pro-access/",
  labSubscriptionCheckoutUrl: "https://whop.com/c-sharp-capital/c-sharp-forensic-lab-monthly-membership/",
  proOneTimePrice: "$26.99",
  labSubscriptionPrice: "$7.99/mo",
  // Optional Live Whop API Validation (leave empty for instant zero-server unique key mode):
  whopApiKey: "",
  whopProProductId: "",
  whopLabProductId: "",
} as const;
