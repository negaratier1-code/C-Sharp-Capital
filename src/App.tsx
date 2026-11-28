import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { OverviewView } from "./components/views/OverviewView";
import { I18nProvider } from "./i18n/I18nContext";
import { detectBrowserLanguage, LanguageCode } from "./i18n/translations";

const DiagnosticView = lazy(() =>
  import("./components/views/DiagnosticView").then((m) => ({
    default: m.DiagnosticView,
  }))
);
const StressTestView = lazy(() =>
  import("./components/views/StressTestView").then((m) => ({
    default: m.StressTestView,
  }))
);
const LedgerView = lazy(() =>
  import("./components/views/LedgerView").then((m) => ({
    default: m.LedgerView,
  }))
);
const MentalModelsView = lazy(() =>
  import("./components/views/MentalModelsView").then((m) => ({
    default: m.MentalModelsView,
  }))
);
const ResearchBriefsView = lazy(() =>
  import("./components/views/ResearchBriefsView").then((m) => ({
    default: m.ResearchBriefsView,
  }))
);
const LicenseModal = lazy(() =>
  import("./components/modals/LicenseModal").then((m) => ({
    default: m.LicenseModal,
  }))
);
const OwnerSetupDrawer = lazy(() =>
  import("./components/modals/OwnerSetupDrawer").then((m) => ({
    default: m.OwnerSetupDrawer,
  }))
);
const BackupModal = lazy(() =>
  import("./components/modals/BackupModal").then((m) => ({
    default: m.BackupModal,
  }))
);
const PreMortemReceiptModal = lazy(() =>
  import("./components/modals/PreMortemReceiptModal").then((m) => ({
    default: m.PreMortemReceiptModal,
  }))
);
const LegalDisclaimerModal = lazy(() =>
  import("./components/modals/LegalDisclaimerModal").then((m) => ({
    default: m.LegalDisclaimerModal,
  }))
);
import {
  CognitiveBiasTag,
  CSharpBackupBundle,
  DecisionLedgerEntry,
  DecisionStatus,
  DiagnosticResult,
  LicenseState,
  NavSection,
  OwnerWhopConfig,
  StressTestInputs,
  UserTier,
  WealthGapParams,
} from "./types/finance";
import {
  computeRationalityIndex,
  runMacroStressTest,
} from "./utils/calculations";
import {
  clearAllLocalData,
  clearOwnerWhopConfig,
  DEFAULT_LICENSE,
  DEFAULT_OWNER_WHOP_CONFIG,
  DEFAULT_STRESS_INPUTS,
  DEFAULT_WEALTH_PARAMS,
  loadAppState,
  loadOwnerWhopConfig,
  saveDiagnosticResult,
  saveLanguage,
  saveLedgerEntries,
  saveLicenseState,
  saveOwnerWhopConfig,
  saveStressInputs,
  saveWealthParams,
  SEED_DIAGNOSTIC,
  SEED_LEDGER_ENTRIES,
} from "./utils/storage";

export default function App() {
  const initial = useMemo(() => loadAppState(), []);

  const [language, setLanguage] = useState<LanguageCode>(initial.language);
  const [activeSection, setActiveSection] = useState<NavSection>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [license, setLicense] = useState<LicenseState>(initial.license);
  const [wealthParams, setWealthParams] = useState<WealthGapParams>(
    initial.wealthParams
  );
  const [stressInputs, setStressInputs] = useState<StressTestInputs>(
    initial.stressInputs
  );
  const [diagnostic, setDiagnostic] = useState<DiagnosticResult | null>(
    initial.diagnostic
  );
  const [ledger, setLedger] = useState<DecisionLedgerEntry[]>(initial.ledger);

  const [licenseModalOpen, setLicenseModalOpen] = useState(false);
  const [ownerDrawerOpen, setOwnerDrawerOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [ownerConfig, setOwnerConfig] = useState<OwnerWhopConfig>(() =>
    loadOwnerWhopConfig()
  );
  const [backupModalState, setBackupModalState] = useState<{
    open: boolean;
    tab: "backup" | "privacy";
  }>({ open: false, tab: "backup" });
  const [receiptEntry, setReceiptEntry] = useState<DecisionLedgerEntry | null>(
    null
  );

  useEffect(() => {
    saveLanguage(language);
  }, [language]);

  useEffect(() => {
    saveLicenseState(license);
  }, [license]);

  useEffect(() => {
    saveWealthParams(wealthParams);
  }, [wealthParams]);

  useEffect(() => {
    saveStressInputs(stressInputs);
  }, [stressInputs]);

  useEffect(() => {
    saveDiagnosticResult(diagnostic);
  }, [diagnostic]);

  useEffect(() => {
    saveLedgerEntries(ledger);
  }, [ledger]);

  const rationalityIndex = useMemo(
    () => computeRationalityIndex(diagnostic, ledger),
    [diagnostic, ledger]
  );

  const stressOutput = useMemo(
    () => runMacroStressTest(stressInputs),
    [stressInputs]
  );

  const backupBundle: CSharpBackupBundle = useMemo(
    () => ({
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      language,
      license,
      wealthParams,
      stressInputs,
      diagnostic,
      ledger,
    }),
    [language, license, wealthParams, stressInputs, diagnostic, ledger]
  );

  const handleAddLedgerEntry = (entry: DecisionLedgerEntry) => {
    setLedger((prev) => [entry, ...prev]);
  };

  const handleUpdateLedgerStatus = (id: string, status: DecisionStatus) => {
    setLedger((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleUpdateLedgerBiases = (
    id: string,
    cognitiveBiases: CognitiveBiasTag[]
  ) => {
    setLedger((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, cognitiveBiases } : item
      )
    );
  };

  const handleDeleteLedgerEntry = (id: string) => {
    setLedger((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSimulateRegimeFromBrief = (regimeId: string) => {
    setStressInputs((prev) => ({ ...prev, regimeId }));
    setActiveSection("stress-test");
  };

  const handleImportBundle = (bundle: CSharpBackupBundle) => {
    if (bundle.language) {
      setLanguage(bundle.language);
    }
    setLicense(bundle.license);
    setWealthParams(bundle.wealthParams);
    setStressInputs(bundle.stressInputs);
    setDiagnostic(bundle.diagnostic);
    setLedger(bundle.ledger);
  };

  const handlePurgeLocalData = () => {
    clearAllLocalData();
    setLanguage(
      detectBrowserLanguage(
        typeof navigator !== "undefined" ? navigator.language : "en"
      )
    );
    setLicense(DEFAULT_LICENSE);
    setWealthParams(DEFAULT_WEALTH_PARAMS);
    setStressInputs(DEFAULT_STRESS_INPUTS);
    setDiagnostic(SEED_DIAGNOSTIC);
    setLedger(SEED_LEDGER_ENTRIES);
  };

  const handleStartCleanWorkspace = () => {
    setDiagnostic(null);
    setLedger([]);
  };

  const handleOwnerPreviewTier = (tier: UserTier) => {
    if (tier === "FREE") {
      setLicense(DEFAULT_LICENSE);
      return;
    }
    setLicense({
      tier,
      maskedKey: `OWNER-PREVIEW-${tier}`,
      rawKeyHash: null,
      activatedAt: new Date().toISOString(),
    });
  };

  const handleSaveOwnerConfig = (nextConfig: OwnerWhopConfig) => {
    setOwnerConfig(nextConfig);
    saveOwnerWhopConfig(nextConfig);
  };

  const handleResetOwnerConfig = () => {
    clearOwnerWhopConfig();
    setOwnerConfig(DEFAULT_OWNER_WHOP_CONFIG);
  };

  return (
    <I18nProvider language={language} setLanguage={setLanguage}>
      <div className="min-h-screen bg-[#090B0E] text-[#F8FAFC] flex">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          tier={license.tier}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onOpenLegalModal={() => setLegalModalOpen(true)}
        />

        <div
          className={`flex-1 min-w-0 flex flex-col ${
            receiptEntry ? "no-print" : ""
          }`}
        >
          <TopBar
            tier={license.tier}
            rationalityIndex={rationalityIndex}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenLicenseModal={() => setLicenseModalOpen(true)}
            onOpenBackupModal={(tab = "backup") =>
              setBackupModalState({ open: true, tab })
            }
          />

          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1280px] w-full mx-auto">
            {activeSection === "overview" && (
              <OverviewView
                wealthParams={wealthParams}
                onChangeWealthParams={setWealthParams}
                rationalityIndex={rationalityIndex}
                diagnostic={diagnostic}
                stressOutput={stressOutput}
                ledgerCount={ledger.length}
                recentEntries={ledger.slice(0, 3)}
                onNavigate={setActiveSection}
              />
            )}

            <Suspense
              fallback={
                <div
                  aria-busy="true"
                  className="space-y-4 p-6 rounded-xl border border-[#1E2430] bg-[#11141A] animate-pulse"
                >
                  <div className="h-5 w-48 rounded bg-[#1E2430]" />
                  <div className="h-3 w-80 max-w-full rounded bg-[#171C26]" />
                  <div className="h-44 rounded-lg bg-[#090B0E] border border-[#1E2430]" />
                </div>
              }
            >
              {activeSection === "diagnostic" && (
                <DiagnosticView
                  result={diagnostic}
                  onSaveResult={setDiagnostic}
                />
              )}

              {activeSection === "stress-test" && (
                <StressTestView
                  inputs={stressInputs}
                  onChangeInputs={setStressInputs}
                />
              )}

              {activeSection === "ledger" && (
                <LedgerView
                  entries={ledger}
                  onAddEntry={handleAddLedgerEntry}
                  onUpdateStatus={handleUpdateLedgerStatus}
                  onUpdateBiases={handleUpdateLedgerBiases}
                  onDeleteEntry={handleDeleteLedgerEntry}
                  onPrintReceipt={setReceiptEntry}
                />
              )}

              {activeSection === "mental-models" && (
                <MentalModelsView
                  activeTier={license.tier}
                  onOpenLicenseModal={() => setLicenseModalOpen(true)}
                />
              )}

              {activeSection === "research-briefs" && (
                <ResearchBriefsView
                  activeTier={license.tier}
                  onOpenLicenseModal={() => setLicenseModalOpen(true)}
                  onSimulateRegime={handleSimulateRegimeFromBrief}
                />
              )}
            </Suspense>
          </main>
        </div>

        <Suspense fallback={null}>
          {licenseModalOpen && (
            <LicenseModal
              isOpen={licenseModalOpen}
              onClose={() => setLicenseModalOpen(false)}
              license={license}
              onUpdateLicense={setLicense}
              ownerConfig={ownerConfig}
              onOpenOwnerDrawer={() => {
                setLicenseModalOpen(false);
                setOwnerDrawerOpen(true);
              }}
            />
          )}

          {ownerDrawerOpen && (
            <OwnerSetupDrawer
              isOpen={ownerDrawerOpen}
              onClose={() => setOwnerDrawerOpen(false)}
              activeTier={license.tier}
              onSelectPreviewTier={handleOwnerPreviewTier}
              ownerConfig={ownerConfig}
              onSaveOwnerConfig={handleSaveOwnerConfig}
              onResetOwnerConfig={handleResetOwnerConfig}
            />
          )}

          {backupModalState.open && (
            <BackupModal
              isOpen={backupModalState.open}
              initialTab={backupModalState.tab}
              onClose={() =>
                setBackupModalState((prev) => ({ ...prev, open: false }))
              }
              currentBundle={backupBundle}
              onImportBundle={handleImportBundle}
              onPurgeLocalData={handlePurgeLocalData}
              onStartCleanWorkspace={handleStartCleanWorkspace}
            />
          )}

          {receiptEntry && (
            <PreMortemReceiptModal
              entry={receiptEntry}
              onClose={() => setReceiptEntry(null)}
            />
          )}

          {legalModalOpen && (
            <LegalDisclaimerModal
              isOpen={legalModalOpen}
              onClose={() => setLegalModalOpen(false)}
            />
          )}
        </Suspense>
      </div>
    </I18nProvider>
  );
}
