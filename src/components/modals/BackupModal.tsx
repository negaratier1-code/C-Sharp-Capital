import React, { useEffect, useRef, useState } from "react";
import { Download, Eraser, ShieldCheck, Trash2, Upload, X } from "lucide-react";
import { useI18n } from "../../i18n/I18nContext";
import { getLegalStrings } from "../../i18n/legalTranslations";
import { CSharpBackupBundle } from "../../types/finance";
import {
  getLocalStorageFootprint,
  parseBackupBundle,
} from "../../utils/storage";

interface BackupModalProps {
  isOpen: boolean;
  initialTab?: "backup" | "privacy";
  onClose: () => void;
  currentBundle: CSharpBackupBundle;
  onImportBundle: (bundle: CSharpBackupBundle) => void;
  onPurgeLocalData: () => void;
  onStartCleanWorkspace: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  initialTab = "backup",
  onClose,
  currentBundle,
  onImportBundle,
  onPurgeLocalData,
  onStartCleanWorkspace,
}) => {
  const { language, t } = useI18n();
  const legal = getLegalStrings(language);
  const [tab, setTab] = useState<"backup" | "privacy">(initialTab);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [confirmPurge, setConfirmPurge] = useState(false);
  const [confirmClean, setConfirmClean] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setFeedback(null);
      setConfirmPurge(false);
      setConfirmClean(false);
    }
  }, [isOpen, initialTab]);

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

  const footprint = getLocalStorageFootprint();

  const handleExportJson = () => {
    const payload = JSON.stringify(currentBundle, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `csharp-capital-backup-${dateStamp}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setIsError(false);
    setFeedback(t.modals.exportedFeedback);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseBackupBundle(text);
      onImportBundle(parsed);
      setIsError(false);
      setFeedback(
        `${t.modals.restoredFeedback} (${parsed.ledger.length} ${t.modals.entriesCount})`
      );
    } catch {
      setIsError(true);
      setFeedback(t.modals.parseError);
    } finally {
      e.target.value = "";
    }
  };

  const handlePurge = () => {
    if (!confirmPurge) {
      setConfirmPurge(true);
      return;
    }
    onPurgeLocalData();
    setConfirmPurge(false);
    setConfirmClean(false);
    setIsError(false);
    setFeedback(t.modals.purgedFeedback);
  };

  const handleCleanWorkspace = () => {
    if (!confirmClean) {
      setConfirmClean(true);
      return;
    }
    onStartCleanWorkspace();
    setConfirmClean(false);
    setConfirmPurge(false);
    setIsError(false);
    setFeedback(legal.cleanWorkspaceFeedback);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.modals.backupTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl rounded-xl border border-[#1E2430] bg-[#11141A] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E2430]">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              {t.modals.backupTitle}
            </h2>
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

        {/* Segmented tabs */}
        <div className="px-6 pt-4 flex items-center gap-2 border-b border-[#1E2430]">
          <button
            type="button"
            onClick={() => setTab("backup")}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
              tab === "backup"
                ? "border-[#10B981] text-[#F8FAFC]"
                : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            {t.modals.exportTab}
          </button>
          <button
            type="button"
            onClick={() => setTab("privacy")}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
              tab === "privacy"
                ? "border-[#10B981] text-[#F8FAFC]"
                : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            {t.modals.privacyTab}
          </button>
        </div>

        <div className="p-6 space-y-5">
          {tab === "backup" ? (
            <>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {t.modals.backupDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-3">
                  <div className="text-xs font-medium text-[#F8FAFC]">
                    1. {t.modals.downloadJson}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    {currentBundle.ledger.length} {t.modals.entriesCount}
                  </p>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.modals.downloadJson}</span>
                  </button>
                </div>

                <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] space-y-3">
                  <div className="text-xs font-medium text-[#F8FAFC]">
                    2. {t.modals.importJson}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    <span className="font-mono">csharp-capital-backup</span>
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#1E2430] bg-[#171C26] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>{t.modals.importJson}</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-[#10B981]/30 bg-[#10B981]/5 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">
                    {t.modals.custodyActive}
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                    {t.modals.custodyDesc}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[#1E2430] bg-[#090B0E] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1E2430] text-xs font-mono text-[#94A3B8]">
                  <span>{t.modals.namespacedKeys} ({footprint.keyCount})</span>
                  <span>{(footprint.totalBytes / 1024).toFixed(2)} KB</span>
                </div>
                <div className="divide-y divide-[#1E2430]">
                  {footprint.keys.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between px-4 py-2 text-xs font-mono"
                    >
                      <span className="text-[#F8FAFC]">{item.key}</span>
                      <span className="text-[#64748B] tabular-nums">
                        {item.bytes} B
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#1E2430]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-[#F8FAFC]">
                      {legal.cleanWorkspaceTitle}
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      {legal.cleanWorkspaceDesc}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCleanWorkspace}
                    data-testid="clean-workspace-btn"
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium border transition-colors shrink-0 ${
                      confirmClean
                        ? "bg-[#F59E0B] text-[#090B0E] border-[#F59E0B]"
                        : "bg-[#090B0E] text-[#F59E0B] border-[#F59E0B]/40 hover:bg-[#F59E0B]/10"
                    }`}
                  >
                    <Eraser className="h-3.5 w-3.5" />
                    <span>
                      {confirmClean
                        ? legal.cleanWorkspaceConfirm
                        : legal.cleanWorkspaceBtn}
                    </span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1E2430]">
                  <span className="text-xs text-[#64748B]">
                    {t.modals.resetBaselineHint}
                  </span>
                  <button
                    type="button"
                    onClick={handlePurge}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium border transition-colors shrink-0 ${
                      confirmPurge
                        ? "bg-[#EF4444] text-white border-[#EF4444]"
                        : "bg-[#090B0E] text-[#EF4444] border-[#EF4444]/40 hover:bg-[#EF4444]/10"
                    }`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>
                      {confirmPurge
                        ? t.modals.confirmPurge
                        : t.modals.purgeData}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {feedback && (
            <div
              className={`p-3 rounded-md border font-mono text-xs ${
                isError
                  ? "border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]"
                  : "border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]"
              }`}
            >
              {feedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
