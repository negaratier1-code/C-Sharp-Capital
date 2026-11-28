import React, { useMemo, useState } from "react";
import {
  Download,
  FileCheck2,
  Plus,
  Printer,
  Search,
  Tag,
  Trash2,
} from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import { useI18n } from "../../i18n/I18nContext";
import { getBiasStrings } from "../../i18n/biasTranslations";
import { getLocalizedLedgerEntry } from "../../i18n/localizedContent";
import {
  CognitiveBiasTag,
  DecisionLedgerEntry,
  DecisionStatus,
  EmotionalState,
} from "../../types/finance";
import {
  COGNITIVE_BIAS_CATALOG,
  getCognitiveBiasMeta,
  normalizeCognitiveBiases,
  toggleCognitiveBias,
} from "../../utils/biasTracker";
import { formatCurrency, scoreDecisionProcess } from "../../utils/calculations";
import { buildLedgerReportSummary } from "../../utils/pdfHelpers";
import { RationalitySparkline } from "../charts/RationalitySparkline";
import { LedgerBiasTracker } from "./LedgerBiasTracker";

interface LedgerViewProps {
  entries: DecisionLedgerEntry[];
  onAddEntry: (entry: DecisionLedgerEntry) => void;
  onUpdateStatus: (id: string, status: DecisionStatus) => void;
  onUpdateBiases: (id: string, biases: CognitiveBiasTag[]) => void;
  onDeleteEntry: (id: string) => void;
  onPrintReceipt: (entry: DecisionLedgerEntry) => void;
}

export const LedgerView: React.FC<LedgerViewProps> = ({
  entries,
  onAddEntry,
  onUpdateStatus,
  onUpdateBiases,
  onDeleteEntry,
  onPrintReceipt,
}) => {
  const { language, meta, t } = useI18n();
  const bt = getBiasStrings(language);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<DecisionStatus | "ALL">(
    "ALL"
  );
  const [selectedBiasFilter, setSelectedBiasFilter] =
    useState<CognitiveBiasTag | null>(null);
  const [editingBiasesId, setEditingBiasesId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [assetOrDomain, setAssetOrDomain] = useState("");
  const [capitalAtRisk, setCapitalAtRisk] = useState("25000");
  const [expectedValuePct, setExpectedValuePct] = useState("10.5");
  const [baseRateSuccessPct, setBaseRateSuccessPct] = useState("60");
  const [thesis, setThesis] = useState("");
  const [falsificationTrigger, setFalsificationTrigger] = useState("");
  const [preMortemScenario, setPreMortemScenario] = useState("");
  const [emotionalState, setEmotionalState] =
    useState<EmotionalState>("CALM_ANALYTICAL");
  const [formBiases, setFormBiases] = useState<CognitiveBiasTag[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  const localizedPairs = useMemo(
    () =>
      entries.map((raw) => ({
        raw,
        view: getLocalizedLedgerEntry(raw, language),
      })),
    [entries, language]
  );

  const localizedViewEntries = useMemo(
    () => localizedPairs.map((pair) => pair.view),
    [localizedPairs]
  );

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedPairs.filter(({ raw, view }) => {
      const entryBiases = normalizeCognitiveBiases(raw.cognitiveBiases);
      const matchesStatus =
        statusFilter === "ALL" || view.status === statusFilter;
      const matchesBias =
        !selectedBiasFilter || entryBiases.includes(selectedBiasFilter);
      const matchesSearch =
        !q ||
        view.title.toLowerCase().includes(q) ||
        view.assetOrDomain.toLowerCase().includes(q) ||
        view.thesis.toLowerCase().includes(q) ||
        raw.title.toLowerCase().includes(q) ||
        raw.assetOrDomain.toLowerCase().includes(q) ||
        raw.thesis.toLowerCase().includes(q) ||
        entryBiases.some((tag) => bt.biases[tag].toLowerCase().includes(q));
      return matchesStatus && matchesBias && matchesSearch;
    });
  }, [localizedPairs, searchQuery, statusFilter, selectedBiasFilter, bt]);

  const avgDiscipline = useMemo(() => {
    if (entries.length === 0) return 0;
    return Math.round(
      entries.reduce((sum, e) => sum + e.processDisciplineScore, 0) /
        entries.length
    );
  }, [entries]);

  const filteredViewEntries = useMemo(
    () => filteredEntries.map((pair) => pair.view),
    [filteredEntries]
  );

  const reportSummary = useMemo(
    () => buildLedgerReportSummary(filteredViewEntries),
    [filteredViewEntries]
  );

  const activeFilterLabel = useMemo(() => {
    const parts: string[] = [];
    if (statusFilter !== "ALL") {
      parts.push(`${t.modals.statusLabel}: ${t.ledger.statuses[statusFilter]}`);
    }
    if (selectedBiasFilter) {
      parts.push(`${bt.filterActiveHint}: ${bt.biases[selectedBiasFilter]}`);
    }
    if (searchQuery.trim()) {
      parts.push(`"${searchQuery.trim()}"`);
    }
    return parts.join(" · ");
  }, [statusFilter, selectedBiasFilter, searchQuery, t, bt]);

  const handlePrintLedger = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      const { downloadLedgerPdf } = await import("../../utils/pdfExport");
      downloadLedgerPdf({
        entries: filteredViewEntries,
        t,
        locale: meta.locale,
        dir: meta.dir,
        filterLabel: activeFilterLabel || undefined,
      });
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !thesis.trim() || !falsificationTrigger.trim() || !preMortemScenario.trim()) {
      setFormError(t.ledger.mandatoryError);
      return;
    }

    const cap = Math.max(0, Number(capitalAtRisk) || 0);
    const ev = Number(expectedValuePct) || 0;
    const baseRate = Math.max(0, Math.min(100, Number(baseRateSuccessPct) || 50));

    const score = scoreDecisionProcess({
      thesis,
      falsificationTrigger,
      preMortemScenario,
      baseRateSuccessPct: baseRate,
      emotionalState,
    });

    const newEntry: DecisionLedgerEntry = {
      id: `dec-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      title: title.trim(),
      assetOrDomain: assetOrDomain.trim() || t.ledger.fieldDomain,
      capitalAtRisk: cap,
      expectedValuePct: ev,
      baseRateSuccessPct: baseRate,
      thesis: thesis.trim(),
      falsificationTrigger: falsificationTrigger.trim(),
      preMortemScenario: preMortemScenario.trim(),
      emotionalState,
      cognitiveBiases: normalizeCognitiveBiases(formBiases),
      processDisciplineScore: score,
      status: "OPEN",
    };

    onAddEntry(newEntry);
    setTitle("");
    setThesis("");
    setFalsificationTrigger("");
    setPreMortemScenario("");
    setFormBiases([]);
    setFormError(null);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Print-Only Institutional Document Header */}
      <div className="hidden print-only print-surface rounded-xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-4 border-b pb-3">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider print-accent font-semibold">
              {APP_CONFIG.brandName} · {t.ledger.pdfReportSubtitle}
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold">
              {t.ledger.title}
            </h1>
            <p className="mt-1 text-xs print-muted max-w-2xl">
              {t.ledger.subtitle}
            </p>
            {activeFilterLabel && (
              <div className="mt-1.5 font-mono text-[11px] print-muted">
                {activeFilterLabel}
              </div>
            )}
          </div>
          <div className="text-end font-mono text-xs print-muted shrink-0">
            <div>{new Date().toLocaleString(meta.locale)}</div>
            <div className="mt-0.5">{t.modals.custodyArchive}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-1 font-mono">
          <div>
            <div className="text-[11px] print-muted">
              {t.ledger.loggedDecisions}
            </div>
            <div className="text-lg font-bold">{reportSummary.count}</div>
          </div>
          <div>
            <div className="text-[11px] print-muted">
              {t.ledger.meanDiscipline}
            </div>
            <div className="text-lg font-bold print-accent">
              {reportSummary.meanDiscipline}/100
            </div>
          </div>
          <div>
            <div className="text-[11px] print-muted">
              {t.ledger.totalCapitalLabel}
            </div>
            <div className="text-lg font-bold">
              {formatCurrency(reportSummary.totalCapitalAtRisk)}
            </div>
          </div>
        </div>
      </div>

      <div className="no-print flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            {t.ledger.title}
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            {t.ledger.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrintLedger}
            data-testid="ledger-print-pdf-btn"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#11141A] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:bg-[#171C26] transition-colors"
          >
            <Printer className="h-3.5 w-3.5 text-[#94A3B8]" />
            <span>{t.ledger.printPdfBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            data-testid="ledger-download-pdf-btn"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#11141A] px-3.5 py-2 text-xs font-medium text-[#38BDF8] hover:bg-[#171C26] transition-colors disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.ledger.downloadPdfBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            data-testid="ledger-log-entry-btn"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
          >
            <Plus className="h-4 w-4" />
            <span>{showForm ? t.ledger.cancelEntry : t.ledger.logEntry}</span>
          </button>
        </div>
      </div>

      {/* Sparkline & Ledger Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch print-break-avoid">
        <div className="lg:col-span-8 p-4 rounded-xl border border-[#1E2430] bg-[#11141A] print-surface">
          <RationalitySparkline entries={localizedViewEntries} />
        </div>
        <div className="lg:col-span-4 p-4 rounded-xl border border-[#1E2430] bg-[#11141A] flex flex-col justify-between print-surface">
          <div>
            <div className="text-xs text-[#94A3B8] print-muted">
              {t.ledger.meanDiscipline}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#10B981] print-accent tabular-nums">
              {avgDiscipline}/100
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-[#1E2430] flex items-center justify-between font-mono text-xs text-[#64748B] print-muted">
            <span>{t.ledger.loggedDecisions}</span>
            <span className="text-[#F8FAFC]">{entries.length}</span>
          </div>
        </div>
      </div>

      {/* Cognitive Bias Attribution & Longitudinal Tracker Sub-Section */}
      <LedgerBiasTracker
        entries={localizedViewEntries}
        selectedBias={selectedBiasFilter}
        onSelectBias={setSelectedBiasFilter}
      />

      {/* Create Pre-Mortem Entry Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="no-print p-5 rounded-xl border border-[#38BDF8]/40 bg-[#11141A] space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#1E2430] pb-3">
            <h2 className="font-display text-sm font-semibold text-[#F8FAFC]">
              {t.ledger.formTitle}
            </h2>
            <span className="font-mono text-[11px] text-[#64748B]">
              {t.ledger.formHint}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="ledger-title"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                {t.ledger.fieldTitle}
              </label>
              <input
                id="ledger-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.ledger.placeholderTitle}
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ledger-domain"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                {t.ledger.fieldDomain}
              </label>
              <input
                id="ledger-domain"
                type="text"
                value={assetOrDomain}
                onChange={(e) => setAssetOrDomain(e.target.value)}
                placeholder={t.ledger.fieldDomain}
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="ledger-capital"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                {t.ledger.fieldCapital}
              </label>
              <input
                id="ledger-capital"
                type="number"
                min={0}
                value={capitalAtRisk}
                onChange={(e) => setCapitalAtRisk(e.target.value)}
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ledger-ev"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                {t.ledger.fieldEv}
              </label>
              <input
                id="ledger-ev"
                type="number"
                step="0.5"
                value={expectedValuePct}
                onChange={(e) => setExpectedValuePct(e.target.value)}
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ledger-baserate"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                {t.ledger.fieldBaseRate}
              </label>
              <input
                id="ledger-baserate"
                type="number"
                min={1}
                max={100}
                value={baseRateSuccessPct}
                onChange={(e) => setBaseRateSuccessPct(e.target.value)}
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ledger-emotion"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                {t.ledger.fieldEmotion}
              </label>
              <select
                id="ledger-emotion"
                value={emotionalState}
                onChange={(e) =>
                  setEmotionalState(e.target.value as EmotionalState)
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-2.5 py-2 text-xs text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              >
                <option value="CALM_ANALYTICAL">{t.ledger.emotionCalm}</option>
                <option value="FOMO_URGENCY">{t.ledger.emotionFomo}</option>
                <option value="LOSS_PANIC">{t.ledger.emotionPanic}</option>
                <option value="EUPHORIC_CONVICTION">{t.ledger.emotionEuphoric}</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="ledger-thesis"
                className="block text-xs text-[#94A3B8] mb-1"
              >
                {t.ledger.fieldThesis}
              </label>
              <textarea
                id="ledger-thesis"
                rows={2}
                value={thesis}
                onChange={(e) => setThesis(e.target.value)}
                placeholder={t.ledger.placeholderThesis}
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="ledger-falsification"
                  className="block text-xs text-[#F59E0B] mb-1"
                >
                  {t.ledger.fieldFalsification}
                </label>
                <textarea
                  id="ledger-falsification"
                  rows={2}
                  value={falsificationTrigger}
                  onChange={(e) => setFalsificationTrigger(e.target.value)}
                  placeholder={t.ledger.placeholderFalsification}
                  className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ledger-premortem"
                  className="block text-xs text-[#EF4444] mb-1"
                >
                  {t.ledger.fieldPreMortem}
                </label>
                <textarea
                  id="ledger-premortem"
                  rows={2}
                  value={preMortemScenario}
                  onChange={(e) => setPreMortemScenario(e.target.value)}
                  placeholder={t.ledger.placeholderPreMortem}
                  className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#EF4444] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="block text-xs text-[#94A3B8]">
                  {bt.fieldBiasesLabel}
                </span>
                <span className="font-mono text-[10px] text-[#64748B]">
                  {bt.fieldBiasesHint}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {COGNITIVE_BIAS_CATALOG.map((biasMeta) => {
                  const active = formBiases.includes(biasMeta.id);
                  return (
                    <button
                      key={biasMeta.id}
                      type="button"
                      aria-pressed={active}
                      data-testid={`form-bias-toggle-${biasMeta.id}`}
                      onClick={() =>
                        setFormBiases((prev) =>
                          toggleCognitiveBias(prev, biasMeta.id)
                        )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#38BDF8] bg-[#171C26] text-[#F8FAFC]"
                          : "border-[#1E2430] bg-[#090B0E] text-[#94A3B8] hover:text-[#F8FAFC]"
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-xs shrink-0"
                        style={{ backgroundColor: biasMeta.color }}
                        aria-hidden="true"
                      />
                      <span>{bt.biases[biasMeta.id]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {formError && (
            <div className="p-2.5 rounded-md border border-[#EF4444]/40 bg-[#EF4444]/10 font-mono text-xs text-[#EF4444]">
              {formError}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-md border border-[#1E2430] bg-[#090B0E] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              {t.ledger.cancelBtn}
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
            >
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>{t.ledger.commitEntry}</span>
            </button>
          </div>
        </form>
      )}

      {/* Search & Status Filter Bar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-[#64748B] absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.ledger.searchPlaceholder}
            aria-label={t.ledger.searchPlaceholder}
            className="w-full rounded-md border border-[#1E2430] bg-[#11141A] ps-9 pe-3 py-2 text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg border border-[#1E2430] bg-[#11141A] overflow-x-auto">
          {(["ALL", "OPEN", "VALIDATED", "FALSIFIED"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors whitespace-nowrap ${
                statusFilter === st
                  ? "bg-[#171C26] text-[#F8FAFC] border border-[#1E2430]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              {st === "ALL" ? t.ledger.filterAll : t.ledger.statuses[st]}
            </button>
          ))}
        </div>
      </div>

      {/* Ledger Entries List */}
      {filteredEntries.length === 0 ? (
        <div className="p-8 rounded-xl border border-[#1E2430] bg-[#11141A] text-center space-y-3">
          <p className="text-sm text-[#94A3B8]">
            {t.ledger.emptyFilter}
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.ledger.logFirstBtn}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3" data-testid="ledger-list">
          {filteredEntries.map(({ raw, view: entry }) => {
            const scoreColor =
              entry.processDisciplineScore >= 75
                ? "text-[#10B981]"
                : entry.processDisciplineScore >= 55
                  ? "text-[#F59E0B]"
                  : "text-[#EF4444]";

            return (
              <article
                key={entry.id}
                className="p-5 rounded-xl border border-[#1E2430] bg-[#11141A] space-y-3 print-surface print-break-avoid"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B] print-muted">
                      <span>{entry.assetOrDomain}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {new Date(entry.createdAt).toLocaleDateString(
                          meta.locale
                        )}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#F8FAFC]">
                        {t.ledger.riskLabel}:{" "}
                        {formatCurrency(entry.capitalAtRisk)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.ledger.baseRateLabel}: {entry.baseRateSuccessPct}%
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">
                      {entry.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-end font-mono">
                      <div
                        className={`text-sm font-bold ${scoreColor} ${
                          entry.processDisciplineScore >= 75 ? "print-accent" : ""
                        }`}
                      >
                        {entry.processDisciplineScore}/100
                      </div>
                      <div className="text-[10px] text-[#64748B] print-muted">
                        {t.ledger.disciplineLabel}
                      </div>
                    </div>

                    <span className="hidden print-only rounded border px-2 py-1 font-mono text-xs font-semibold">
                      {t.ledger.statuses[entry.status]}
                    </span>

                    <select
                      aria-label={`${t.modals.statusLabel}: ${entry.title}`}
                      value={entry.status}
                      onChange={(e) =>
                        onUpdateStatus(
                          entry.id,
                          e.target.value as DecisionStatus
                        )
                      }
                      className="no-print rounded-md border border-[#1E2430] bg-[#090B0E] px-2.5 py-1.5 font-mono text-xs text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                    >
                      <option value="OPEN">{t.ledger.statuses.OPEN}</option>
                      <option value="VALIDATED">
                        {t.ledger.statuses.VALIDATED}
                      </option>
                      <option value="FALSIFIED">
                        {t.ledger.statuses.FALSIFIED}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-[#1E2430] text-xs">
                  <div>
                    <div className="font-mono text-[10px] text-[#64748B] print-muted mb-1">
                      {t.ledger.thesis}
                    </div>
                    <p className="text-[#94A3B8] leading-relaxed">
                      {entry.thesis}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-[#F59E0B] mb-1">
                      {t.ledger.falsification}
                    </div>
                    <p className="text-[#94A3B8] leading-relaxed">
                      {entry.falsificationTrigger}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-[#EF4444] mb-1">
                      {t.ledger.preMortem}
                    </div>
                    <p className="text-[#94A3B8] leading-relaxed">
                      {entry.preMortemScenario}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1E2430]">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] text-[#64748B] print-muted">
                      {t.ledger.stateLabel}:{" "}
                      {t.ledger.emotions[entry.emotionalState]}
                    </span>
                    {normalizeCognitiveBiases(raw.cognitiveBiases).map(
                      (tag) => {
                        const bMeta = getCognitiveBiasMeta(tag);
                        return (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded border border-[#1E2430] bg-[#090B0E] px-2 py-0.5 font-mono text-[10px] text-[#F8FAFC] print-muted"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-xs shrink-0"
                              style={{ backgroundColor: bMeta.color }}
                              aria-hidden="true"
                            />
                            <span>{bt.biases[tag]}</span>
                          </span>
                        );
                      }
                    )}
                  </div>

                  <div className="hidden print-only font-mono text-[11px] print-muted">
                    {t.modals.documentId}: {entry.id.toUpperCase()}
                  </div>

                  <div className="no-print flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      aria-expanded={editingBiasesId === entry.id}
                      aria-label={`${bt.tagBiasesBtn}: ${entry.title}`}
                      onClick={() =>
                        setEditingBiasesId((prev) =>
                          prev === entry.id ? null : entry.id
                        )
                      }
                      data-testid={`entry-tag-biases-btn-${entry.id}`}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        editingBiasesId === entry.id
                          ? "border-[#F59E0B]/60 bg-[#F59E0B]/10 text-[#F59E0B]"
                          : "border-[#1E2430] bg-[#090B0E] text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171C26]"
                      }`}
                    >
                      <Tag className="h-3.5 w-3.5" />
                      <span>
                        {editingBiasesId === entry.id
                          ? bt.closeTagsBtn
                          : bt.tagBiasesBtn}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onPrintReceipt(raw)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:bg-[#171C26]"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>{t.ledger.printReceipt}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label={`${t.ledger.deleteEntry}: ${entry.title}`}
                      className="p-1.5 rounded-md border border-[#1E2430] bg-[#090B0E] text-[#64748B] hover:text-[#EF4444] hover:border-[#EF4444]/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {editingBiasesId === entry.id && (
                  <div
                    data-testid={`entry-bias-editor-${entry.id}`}
                    className="no-print rounded-lg border border-[#1E2430] bg-[#090B0E] p-3 space-y-2"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      {bt.fieldBiasesLabel}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {COGNITIVE_BIAS_CATALOG.map((biasMeta) => {
                        const currentTags = normalizeCognitiveBiases(
                          raw.cognitiveBiases
                        );
                        const isActive = currentTags.includes(biasMeta.id);
                        return (
                          <button
                            key={biasMeta.id}
                            type="button"
                            aria-pressed={isActive}
                            data-testid={`entry-bias-toggle-${entry.id}-${biasMeta.id}`}
                            onClick={() =>
                              onUpdateBiases(
                                entry.id,
                                toggleCognitiveBias(currentTags, biasMeta.id)
                              )
                            }
                            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs transition-colors ${
                              isActive
                                ? "border-[#38BDF8] bg-[#171C26] text-[#F8FAFC]"
                                : "border-[#1E2430] bg-[#11141A] text-[#94A3B8] hover:text-[#F8FAFC]"
                            }`}
                          >
                            <span
                              className="h-2 w-2 rounded-xs shrink-0"
                              style={{ backgroundColor: biasMeta.color }}
                              aria-hidden="true"
                            />
                            <span>{bt.biases[biasMeta.id]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
