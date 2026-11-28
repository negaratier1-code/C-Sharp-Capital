import React, { useEffect, useState } from "react";
import { Download, Printer, X } from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import { useI18n } from "../../i18n/I18nContext";
import { getBiasStrings } from "../../i18n/biasTranslations";
import { getLocalizedLedgerEntry } from "../../i18n/localizedContent";
import { DecisionLedgerEntry } from "../../types/finance";
import {
  getCognitiveBiasMeta,
  normalizeCognitiveBiases,
} from "../../utils/biasTracker";
import { formatCurrency } from "../../utils/calculations";
import { formatSignedPct } from "../../utils/pdfHelpers";

interface PreMortemReceiptModalProps {
  entry: DecisionLedgerEntry | null;
  onClose: () => void;
}

export const PreMortemReceiptModal: React.FC<PreMortemReceiptModalProps> = ({
  entry,
  onClose,
}) => {
  const { language, meta, t } = useI18n();
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  useEffect(() => {
    if (!entry) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [entry, onClose]);

  if (!entry) return null;

  const localized = getLocalizedLedgerEntry(entry, language);
  const bt = getBiasStrings(language);
  const taggedBiases = normalizeCognitiveBiases(localized.cognitiveBiases);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      const { downloadDecisionReceiptPdf } = await import(
        "../../utils/pdfExport"
      );
      downloadDecisionReceiptPdf({
        entry: localized,
        t,
        locale: meta.locale,
        dir: meta.dir,
      });
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div
      className="print-modal-root fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.modals.receiptTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="print-modal-card w-full max-w-2xl rounded-xl border border-[#1E2430] bg-[#11141A] overflow-hidden my-auto">
        <div className="no-print flex items-center justify-between px-6 py-4 border-b border-[#1E2430]">
          <span className="font-mono text-xs text-[#94A3B8]">
            {localized.id.toUpperCase()}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              data-testid="receipt-download-pdf-btn"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:bg-[#171C26] disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.modals.downloadPdfBtn}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              data-testid="receipt-print-pdf-btn"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3.5 py-1.5 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{t.modals.exportPdfBtn}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modals.closeModal}
              className="p-1.5 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171C26]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Receipt Document Body */}
        <div className="p-6 sm:p-8 space-y-6 print-surface">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2430] pb-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#10B981] print-accent">
                {APP_CONFIG.brandName} · {t.modals.receiptTitle}
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                {localized.title}
              </h2>
              <div className="mt-1 text-xs text-[#94A3B8] print-muted font-mono">
                {localized.assetOrDomain} · {t.modals.loggedAt}{" "}
                {new Date(localized.createdAt).toLocaleString(meta.locale)}
              </div>
            </div>
            <div className="text-end font-mono">
              <div className="text-[11px] text-[#64748B] print-muted">
                {t.modals.processDiscipline}
              </div>
              <div className="text-2xl font-bold text-[#10B981] print-accent">
                {localized.processDisciplineScore}/100
              </div>
              <div className="text-xs text-[#94A3B8] print-muted">
                {t.modals.statusLabel}: {t.ledger.statuses[localized.status]}
              </div>
            </div>
          </div>

          {/* Quantitative Parameters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-[#1E2430] pb-4">
            <div>
              <div className="text-[11px] text-[#64748B] print-muted">
                {t.modals.capitalAtRisk}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC]">
                {formatCurrency(localized.capitalAtRisk)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#64748B] print-muted">
                {t.modals.expectedValue}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC]">
                {formatSignedPct(localized.expectedValuePct)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#64748B] print-muted">
                {t.modals.refBaseRate}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC]">
                {localized.baseRateSuccessPct}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#64748B] print-muted">
                {t.modals.executionState}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC]">
                {t.ledger.emotions[localized.emotionalState]}
              </div>
            </div>
          </div>

          {taggedBiases.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-b border-[#1E2430] pb-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8] print-muted">
                {bt.fieldBiasesLabel}:
              </span>
              {taggedBiases.map((tag) => {
                const bMeta = getCognitiveBiasMeta(tag);
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded border border-[#1E2430] bg-[#090B0E] px-2 py-0.5 font-mono text-[11px] text-[#F8FAFC] print-muted"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-xs shrink-0"
                      style={{ backgroundColor: bMeta.color }}
                      aria-hidden="true"
                    />
                    <span>{bt.biases[tag]}</span>
                  </span>
                );
              })}
            </div>
          )}

          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8] print-muted mb-1">
                {t.modals.secThesis}
              </h3>
              <p className="text-[#F8FAFC] leading-relaxed">{localized.thesis}</p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mb-1">
                {t.modals.secFalsification}
              </h3>
              <p className="text-[#F8FAFC] leading-relaxed">
                {localized.falsificationTrigger}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#EF4444] mb-1">
                {t.modals.secPreMortem}
              </h3>
              <p className="text-[#F8FAFC] leading-relaxed">
                {localized.preMortemScenario}
              </p>
            </div>

            {localized.postMortemNotes && (
              <div className="pt-2 border-t border-[#1E2430]">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#38BDF8] mb-1">
                  {t.modals.secPostMortem}
                </h3>
                <p className="text-[#F8FAFC] leading-relaxed">
                  {localized.postMortemNotes}
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#1E2430] flex items-center justify-between text-[11px] font-mono text-[#64748B] print-muted">
            <span>
              {t.modals.documentId}: {localized.id}
            </span>
            <span>{t.modals.custodyArchive}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
