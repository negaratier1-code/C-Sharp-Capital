import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import { useI18n } from "../../i18n/I18nContext";
import { LicenseState, OwnerWhopConfig, UserTier } from "../../types/finance";
import { verifyLicenseKey } from "../../utils/calculations";
import { verifyOwnerAccessKey } from "../../utils/ownerAccess";

interface LicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  license: LicenseState;
  onUpdateLicense: (next: LicenseState) => void;
  ownerConfig: OwnerWhopConfig;
  onOpenOwnerDrawer: () => void;
}

export const LicenseModal: React.FC<LicenseModalProps> = ({
  isOpen,
  onClose,
  license,
  onUpdateLicense,
  ownerConfig,
  onOpenOwnerDrawer,
}) => {
  const { meta, t } = useI18n();
  const [activeTab, setActiveTab] = useState<"access" | "activate">(
    license.tier !== "FREE" ? "activate" : "access"
  );
  const [selectedPlan, setSelectedPlan] = useState<"PRO" | "LAB">(
    license.tier === "LAB" ? "LAB" : "PRO"
  );
  const [keyInput, setKeyInput] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(license.tier !== "FREE" ? "activate" : "access");
    setSelectedPlan(license.tier === "LAB" ? "LAB" : "PRO");
    setStatusMessage(null);
    setIsError(false);
  }, [isOpen, license.tier]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tiers: {
    id: UserTier;
    name: string;
    audience: string;
    price: string;
    cadence: string;
    limits: string[];
    checkoutUrl?: string;
    ctaLabel?: string;
  }[] = [
    {
      id: "FREE",
      ...t.modals.tiers.FREE,
      price: "$0",
    },
    {
      id: "PRO",
      ...t.modals.tiers.PRO,
      price: APP_CONFIG.proOneTimePrice,
      checkoutUrl: ownerConfig.proOneTimeCheckoutUrl,
      ctaLabel: t.modals.getProBtn.replace("{price}", APP_CONFIG.proOneTimePrice),
    },
    {
      id: "LAB",
      ...t.modals.tiers.LAB,
      price: APP_CONFIG.labSubscriptionPrice,
      checkoutUrl: ownerConfig.labSubscriptionCheckoutUrl,
      ctaLabel: t.modals.getLabBtn.replace(
        "{price}",
        APP_CONFIG.labSubscriptionPrice
      ),
    },
  ];

  const buyerSteps = t.modals.buyerGuideSteps.map((step) =>
    step
      .replace("{proPrice}", APP_CONFIG.proOneTimePrice)
      .replace("{labPrice}", APP_CONFIG.labSubscriptionPrice)
  );

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyOwnerAccessKey(keyInput)) {
      setKeyInput("");
      setStatusMessage(null);
      setIsError(false);
      setIsSubmitting(false);
      onOpenOwnerDrawer();
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    const result = await verifyLicenseKey(keyInput, selectedPlan, {
      whopApiKey: ownerConfig.whopApiKey,
      whopProProductId: ownerConfig.whopProProductId,
      whopLabProductId: ownerConfig.whopLabProductId,
    });

    setIsSubmitting(false);
    setIsError(!result.valid);
    setStatusMessage(t.modals.licenseMessages[result.messageCode]);

    if (result.valid) {
      onUpdateLicense({
        tier: result.tier,
        maskedKey: result.maskedKey,
        rawKeyHash: result.rawKeyHash,
        activatedAt: new Date().toISOString(),
      });
      setKeyInput("");
    }
  };

  const handleDeactivate = () => {
    setKeyInput("");
    setIsError(false);
    setStatusMessage(t.modals.revertedFree);
    onUpdateLicense({
      tier: "FREE",
      maskedKey: null,
      rawKeyHash: null,
      activatedAt: null,
    });
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.modals.licenseTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-4xl rounded-xl border border-[#1E2430] bg-[#11141A] overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E2430]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              {t.modals.licenseTitle}
            </h2>
            <p className="text-xs text-[#94A3B8]">
              {APP_CONFIG.brandName} · {t.tagline}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.closeModal}
            className="p-2 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171C26]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Segmented Modal Tabs */}
        <div className="px-6 pt-3 flex items-center justify-between gap-3 border-b border-[#1E2430] bg-[#090B0E]/40">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("access")}
              data-testid="license-tab-access"
              className={`px-3.5 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === "access"
                  ? "border-[#10B981] text-[#F8FAFC]"
                  : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              {t.modals.accessTab}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("activate")}
              data-testid="license-tab-activate"
              className={`px-3.5 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === "activate"
                  ? "border-[#10B981] text-[#F8FAFC]"
                  : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              {t.modals.activateTab}
            </button>
          </div>

          {license.tier !== "FREE" && (
            <div className="hidden sm:flex items-center gap-2 pb-2 font-mono text-[11px] text-[#10B981]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>
                {t.modals.activeLicensePrefix}:{" "}
                {license.maskedKey ?? t.modals.ownerPreviewLabel}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 space-y-6">
          {activeTab === "access" ? (
            <>
              {/* Tier Comparison Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tiers.map((plan) => {
                  const isCurrent = license.tier === plan.id;
                  const isLab = plan.id === "LAB";
                  return (
                    <div
                      key={plan.id}
                      className={`flex flex-col justify-between p-4 rounded-lg border ${
                        isCurrent
                          ? "border-[#10B981] bg-[#171C26]"
                          : isLab
                            ? "border-[#38BDF8]/40 bg-[#090B0E]"
                            : "border-[#1E2430] bg-[#090B0E]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#94A3B8]">
                            {plan.audience}
                          </span>
                          {isCurrent && (
                            <span className="font-mono text-[10px] font-semibold text-[#10B981]">
                              {t.modals.activeBadge}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">
                          {plan.name}
                        </h3>
                        <div className="mt-2 flex items-baseline gap-2">
                          <span className="font-mono text-2xl font-bold text-[#F8FAFC] tabular-nums">
                            {plan.price}
                          </span>
                          <span className="text-xs text-[#64748B]">
                            {plan.cadence}
                          </span>
                        </div>

                        <ul className="mt-4 space-y-2 border-t border-[#1E2430] pt-3">
                          {plan.limits.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#94A3B8]"
                            >
                              <Check className="h-3.5 w-3.5 text-[#10B981] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#1E2430]">
                        {plan.checkoutUrl ? (
                          <a
                            href={plan.checkoutUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`checkout-cta-${plan.id.toLowerCase()}`}
                            className={`w-full inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                              isLab
                                ? "bg-[#10B981] text-[#090B0E] hover:bg-[#34D399]"
                                : "border border-[#38BDF8]/50 bg-[#11141A] text-[#F8FAFC] hover:bg-[#171C26]"
                            }`}
                          >
                            <span>{plan.ctaLabel ?? t.modals.purchaseCheckout}</span>
                            <ExternalLink
                              className={`h-3.5 w-3.5 ${
                                isLab ? "text-[#090B0E]" : "text-[#38BDF8]"
                              }`}
                            />
                          </a>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                            <Lock className="h-3.5 w-3.5" />
                            <span>{t.modals.includedDefault}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 3-Step Whop Buyer Activation Guide */}
              <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                    {t.modals.buyerGuideTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab("activate")}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#10B981] hover:underline"
                  >
                    <span>{t.modals.alreadyHaveKey}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#94A3B8]">
                  {buyerSteps.map((step, index) => (
                    <li
                      key={index}
                      className="p-3 rounded-md border border-[#1E2430] bg-[#11141A] flex items-start gap-2.5"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#10B981] shrink-0">
                        0{index + 1}.
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* Active Session Telemetry */}
              {license.tier !== "FREE" && (
                <div
                  data-testid="active-license-telemetry"
                  className="p-4 rounded-lg border border-[#10B981]/40 bg-[#10B981]/5 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-mono text-xs font-bold text-[#F8FAFC]">
                        {t.modals.activeLicensePrefix}:{" "}
                        {license.maskedKey ?? t.modals.ownerPreviewLabel}
                      </div>
                      <div className="text-xs text-[#94A3B8]">
                        {t.modals.tiers[license.tier].name}
                        {license.activatedAt
                          ? ` · ${t.modals.activatedOn}: ${new Date(
                              license.activatedAt
                            ).toLocaleString(meta.locale)}`
                          : ""}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleDeactivate}
                    data-testid="deactivate-license-btn"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#11141A] px-3 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#EF4444] hover:border-[#EF4444]/40 transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.modals.deactivateBtn}</span>
                  </button>
                </div>
              )}

              {/* Whop Unique License Key Activation Form */}
              <form
                onSubmit={handleActivate}
                className="p-5 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[#F8FAFC]">
                    {t.modals.selectPlanLabel}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedPlan("PRO")}
                      data-testid="select-plan-pro"
                      aria-pressed={selectedPlan === "PRO"}
                      className={`px-3.5 py-2.5 rounded-md border text-xs font-mono text-start transition-colors ${
                        selectedPlan === "PRO"
                          ? "border-[#38BDF8] bg-[#171C26] text-[#F8FAFC]"
                          : "border-[#1E2430] bg-[#11141A] text-[#94A3B8] hover:text-[#F8FAFC]"
                      }`}
                    >
                      {t.modals.planProOption.replace(
                        "{price}",
                        APP_CONFIG.proOneTimePrice
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedPlan("LAB")}
                      data-testid="select-plan-lab"
                      aria-pressed={selectedPlan === "LAB"}
                      className={`px-3.5 py-2.5 rounded-md border text-xs font-mono text-start transition-colors ${
                        selectedPlan === "LAB"
                          ? "border-[#10B981] bg-[#171C26] text-[#F8FAFC]"
                          : "border-[#1E2430] bg-[#11141A] text-[#94A3B8] hover:text-[#F8FAFC]"
                      }`}
                    >
                      {t.modals.planLabOption.replace(
                        "{price}",
                        APP_CONFIG.labSubscriptionPrice
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="license-key-input"
                    className="block text-xs font-medium text-[#F8FAFC]"
                  >
                    {t.modals.activateExisting}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      id="license-key-input"
                      type="text"
                      value={keyInput}
                      onChange={(e) => setKeyInput(e.target.value)}
                      placeholder={t.modals.keyPlaceholder}
                      autoComplete="off"
                      spellCheck={false}
                      className="flex-1 rounded-md border border-[#1E2430] bg-[#11141A] px-3 py-2 font-mono text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      data-testid="activate-license-btn"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399] disabled:opacity-50 whitespace-nowrap shrink-0"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>{isSubmitting ? "..." : t.modals.activateBtn}</span>
                    </button>
                  </div>
                </div>

                {statusMessage && (
                  <p
                    data-testid="license-status-message"
                    className={`text-xs font-mono ${
                      isError ? "text-[#EF4444]" : "text-[#10B981]"
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
