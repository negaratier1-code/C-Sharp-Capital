import React, { useEffect, useState } from "react";
import { Eye, EyeOff, RotateCcw, Save, Shield, X } from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import { OwnerWhopConfig, UserTier } from "../../types/finance";
import { DEFAULT_OWNER_WHOP_CONFIG } from "../../utils/storage";

interface OwnerSetupDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTier: UserTier;
  onSelectPreviewTier: (tier: UserTier) => void;
  ownerConfig: OwnerWhopConfig;
  onSaveOwnerConfig: (config: OwnerWhopConfig) => void;
  onResetOwnerConfig: () => void;
}

export const OwnerSetupDrawer: React.FC<OwnerSetupDrawerProps> = ({
  isOpen,
  onClose,
  activeTier,
  onSelectPreviewTier,
  ownerConfig,
  onSaveOwnerConfig,
  onResetOwnerConfig,
}) => {
  const [draft, setDraft] = useState<OwnerWhopConfig>(ownerConfig);
  const [showApiKey, setShowApiKey] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraft(ownerConfig);
      setSavedNotice(null);
    }
  }, [isOpen, ownerConfig]);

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

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveOwnerConfig({
      proOneTimeCheckoutUrl:
        draft.proOneTimeCheckoutUrl.trim() ||
        DEFAULT_OWNER_WHOP_CONFIG.proOneTimeCheckoutUrl,
      labSubscriptionCheckoutUrl:
        draft.labSubscriptionCheckoutUrl.trim() ||
        DEFAULT_OWNER_WHOP_CONFIG.labSubscriptionCheckoutUrl,
      whopApiKey: draft.whopApiKey.trim(),
      whopProProductId: draft.whopProProductId.trim(),
      whopLabProductId: draft.whopLabProductId.trim(),
    });
    setSavedNotice("Runtime Whop configuration saved to local browser storage.");
  };

  const handleReset = () => {
    setDraft(DEFAULT_OWNER_WHOP_CONFIG);
    onResetOwnerConfig();
    setSavedNotice("Reset to appConfig.ts defaults.");
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-label="Owner Setup Drawer"
      data-testid="owner-setup-drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-md h-full bg-[#11141A] border-s border-[#1E2430] flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1E2430]">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-[#10B981]" />
            <div>
              <h2 className="font-display text-sm font-semibold text-[#F8FAFC]">
                Owner Setup & Tier Preview
              </h2>
              <p className="font-mono text-[10px] text-[#64748B]">
                Restricted Owner Access
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Owner Setup Drawer"
            className="p-1.5 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171C26]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-6 flex-1">
          {/* Private Preview Tier Switcher */}
          <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
              Private Preview Tier
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "FREE", label: "Free" },
                  { id: "PRO", label: "Pro" },
                  { id: "LAB", label: "Forensic Lab" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPreviewTier(item.id)}
                  data-testid={`owner-preview-tier-${item.id.toLowerCase()}`}
                  className={`px-2.5 py-2 rounded-md border text-xs font-mono transition-colors ${
                    activeTier === item.id
                      ? "border-[#10B981] bg-[#10B981]/15 text-[#10B981]"
                      : "border-[#1E2430] bg-[#11141A] text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Whop Runtime Configuration Overrides */}
          <form onSubmit={handleSave} className="space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
              Whop Checkout & API Overrides
            </div>

            <div>
              <label
                htmlFor="owner-pro-url"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                Tactical Pass Checkout URL ({APP_CONFIG.proOneTimePrice})
              </label>
              <input
                id="owner-pro-url"
                type="url"
                value={draft.proOneTimeCheckoutUrl}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    proOneTimeCheckoutUrl: e.target.value,
                  }))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-xs text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="owner-lab-url"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                Forensic Lab Checkout URL ({APP_CONFIG.labSubscriptionPrice})
              </label>
              <input
                id="owner-lab-url"
                type="url"
                value={draft.labSubscriptionCheckoutUrl}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    labSubscriptionCheckoutUrl: e.target.value,
                  }))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-xs text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="owner-whop-api-key"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                whopApiKey (optional — leave blank for Zero-Server mode)
              </label>
              <div className="relative">
                <input
                  id="owner-whop-api-key"
                  type={showApiKey ? "text" : "password"}
                  value={draft.whopApiKey}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, whopApiKey: e.target.value }))
                  }
                  placeholder="Optional Whop Bearer API key"
                  autoComplete="off"
                  className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] ps-3 pe-9 py-2 font-mono text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey((v) => !v)}
                  aria-label={showApiKey ? "Hide API key" : "Show API key"}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#F8FAFC]"
                >
                  {showApiKey ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="owner-pro-prod-id"
                  className="block text-xs text-[#94A3B8] mb-1"
                >
                  whopProProductId
                </label>
                <input
                  id="owner-pro-prod-id"
                  type="text"
                  value={draft.whopProProductId}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      whopProProductId: e.target.value,
                    }))
                  }
                  placeholder="prod_..."
                  className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="owner-lab-prod-id"
                  className="block text-xs text-[#94A3B8] mb-1"
                >
                  whopLabProductId
                </label>
                <input
                  id="owner-lab-prod-id"
                  type="text"
                  value={draft.whopLabProductId}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      whopLabProductId: e.target.value,
                    }))
                  }
                  placeholder="prod_..."
                  className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>
            </div>

            {savedNotice && (
              <p className="font-mono text-xs text-[#10B981]">{savedNotice}</p>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save Whop Config</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Defaults</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
