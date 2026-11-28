import React, { useEffect } from "react";
import { FileCheck2, KeyRound, Scale, ShieldCheck, X } from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import { useI18n } from "../../i18n/I18nContext";
import { getLegalStrings } from "../../i18n/legalTranslations";

interface LegalDisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LegalDisclaimerModal: React.FC<LegalDisclaimerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { language } = useI18n();
  const legal = getLegalStrings(language);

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

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={legal.modalTitle}
      data-testid="legal-disclaimer-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl rounded-xl border border-[#1E2430] bg-[#11141A] overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E2430]">
          <div className="min-w-0">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#10B981]">
              {APP_CONFIG.brandName}
            </div>
            <h2 className="mt-0.5 font-display text-lg font-semibold text-[#F8FAFC]">
              {legal.modalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={legal.closeLabel}
            className="p-2 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171C26]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            {legal.modalSubtitle}
          </p>

          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
                <Scale className="h-4 w-4 text-[#F59E0B] shrink-0" />
                <span>{legal.disclaimerTitle}</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {legal.disclaimerBody}
              </p>
            </div>

            <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
                <ShieldCheck className="h-4 w-4 text-[#10B981] shrink-0" />
                <span>{legal.privacyTitle}</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {legal.privacyBody}
              </p>
            </div>

            <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
                <KeyRound className="h-4 w-4 text-[#38BDF8] shrink-0" />
                <span>{legal.licensingTitle}</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {legal.licensingBody}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#1E2430]">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#64748B]">
              <FileCheck2 className="h-3.5 w-3.5 text-[#10B981]" />
              <span>{APP_CONFIG.brandName} · Zero-Server Edition</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
            >
              {legal.closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
