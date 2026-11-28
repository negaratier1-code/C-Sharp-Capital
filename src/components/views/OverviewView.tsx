import React, { useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n/I18nContext";
import {
  DecisionLedgerEntry,
  DiagnosticResult,
  NavSection,
  StressTestOutput,
  WealthGapParams,
} from "../../types/finance";
import {
  calculateWealthGapSeries,
  formatCurrency,
} from "../../utils/calculations";
import { DEFAULT_WEALTH_PARAMS } from "../../utils/storage";
import { WealthGapChart } from "../charts/WealthGapChart";

interface OverviewViewProps {
  wealthParams: WealthGapParams;
  onChangeWealthParams: (next: WealthGapParams) => void;
  rationalityIndex: number;
  diagnostic: DiagnosticResult | null;
  stressOutput: StressTestOutput;
  ledgerCount: number;
  recentEntries: DecisionLedgerEntry[];
  onNavigate: (section: NavSection) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  wealthParams,
  onChangeWealthParams,
  rationalityIndex,
  diagnostic,
  stressOutput,
  ledgerCount,
  onNavigate,
}) => {
  const { t } = useI18n();
  const [inflationAdjusted, setInflationAdjusted] = useState(false);

  const series = useMemo(
    () => calculateWealthGapSeries(wealthParams),
    [wealthParams]
  );

  const terminalPoint = series[series.length - 1];
  const terminalRational = inflationAdjusted
    ? terminalPoint.rationalReal
    : terminalPoint.rationalNominal;
  const terminalBiased = inflationAdjusted
    ? terminalPoint.biasedReal
    : terminalPoint.biasedNominal;
  const totalDragCost = Math.max(0, terminalRational - terminalBiased);
  const retainedPct =
    terminalRational > 0
      ? Math.round((terminalBiased / terminalRational) * 100)
      : 100;

  const updateField = (key: keyof WealthGapParams, value: number) => {
    onChangeWealthParams({
      ...wealthParams,
      [key]: Number.isFinite(value) ? value : 0,
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            {t.overview.title}
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            {t.overview.subtitle}
          </p>
        </div>

        {/* Nominal vs Real Segmented Control */}
        <div className="flex items-center gap-1 p-1 rounded-lg border border-[#1E2430] bg-[#11141A]">
          <button
            type="button"
            onClick={() => setInflationAdjusted(false)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              !inflationAdjusted
                ? "bg-[#171C26] text-[#F8FAFC] border border-[#1E2430]"
                : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            {t.overview.nominalBtn}
          </button>
          <button
            type="button"
            onClick={() => setInflationAdjusted(true)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              inflationAdjusted
                ? "bg-[#171C26] text-[#F8FAFC] border border-[#1E2430]"
                : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            {t.overview.realBtn}
          </button>
        </div>
      </div>

      {/* Top 4 KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-[#1E2430] bg-[#11141A]">
          <div className="text-xs text-[#94A3B8]">
            {t.overview.kpiRationalBaseline} ({wealthParams.horizonYears}{" "}
            {t.overview.yrsUnit})
          </div>
          <div
            data-testid="kpi-rational-terminal"
            className="mt-1.5 font-mono text-xl font-bold text-[#10B981] tabular-nums"
          >
            {formatCurrency(terminalRational)}
          </div>
          <div className="mt-1 text-[11px] font-mono text-[#64748B]">
            {t.overview.contributed}: {formatCurrency(terminalPoint.totalContributed)}
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#1E2430] bg-[#11141A]">
          <div className="text-xs text-[#94A3B8]">
            {t.overview.kpiBehavioralCost}
          </div>
          <div
            data-testid="kpi-drag-cost"
            className="mt-1.5 font-mono text-xl font-bold text-[#EF4444] tabular-nums"
          >
            -{formatCurrency(totalDragCost)}
          </div>
          <div className="mt-1 text-[11px] font-mono text-[#64748B]">
            {t.overview.wealthRetained}: {retainedPct}%
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#1E2430] bg-[#11141A]">
          <div className="text-xs text-[#94A3B8]">
            {t.overview.kpiRationalityIndex}
          </div>
          <div className="mt-1.5 font-mono text-xl font-bold text-[#38BDF8] tabular-nums">
            {rationalityIndex} / 100
          </div>
          <div className="mt-1 text-[11px] font-mono text-[#64748B]">
            {diagnostic
              ? `${t.overview.diagLabel}: ${diagnostic.overallScore}/100 · ${t.overview.ledgerLabel}: ${ledgerCount}`
              : `${t.overview.ledgerLabel}: ${ledgerCount}`}
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#1E2430] bg-[#11141A]">
          <div className="text-xs text-[#94A3B8]">
            {t.overview.kpiSurvivalHorizon}
          </div>
          <div
            className={`mt-1.5 font-mono text-xl font-bold tabular-nums ${
              stressOutput.riskClassification === "ROBUST"
                ? "text-[#10B981]"
                : stressOutput.riskClassification === "STRAINED"
                  ? "text-[#38BDF8]"
                  : stressOutput.riskClassification === "FRAGILE"
                    ? "text-[#F59E0B]"
                    : "text-[#EF4444]"
            }`}
          >
            {stressOutput.monthlyNetCashflow >= 0
              ? `60+ ${t.overview.monthsLabel}`
              : `${stressOutput.runwayMonths} ${t.overview.monthsLabel}`}
          </div>
          <div className="mt-1 text-[11px] font-mono text-[#64748B]">
            {t.overview.regimeStatus}:{" "}
            {t.stress.classifications[stressOutput.riskClassification]}
          </div>
        </div>
      </div>

      {/* Main Focal Workspace: Chart + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Parameter Controls */}
        <section
          aria-label="Compound simulation parameters"
          className="lg:col-span-4 p-5 rounded-xl border border-[#1E2430] bg-[#11141A] flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-[#F8FAFC]">
                {t.overview.inputsTitle}
              </h2>
              <button
                type="button"
                onClick={() => onChangeWealthParams(DEFAULT_WEALTH_PARAMS)}
                className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{t.overview.reset}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="initial-capital"
                  className="block text-[11px] text-[#94A3B8] mb-1"
                >
                  {t.overview.initialCapital}
                </label>
                <input
                  id="initial-capital"
                  type="number"
                  min={0}
                  step={5000}
                  value={wealthParams.initialCapital}
                  onChange={(e) =>
                    updateField("initialCapital", Number(e.target.value))
                  }
                  className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-2.5 py-1.5 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="monthly-contribution"
                  className="block text-[11px] text-[#94A3B8] mb-1"
                >
                  {t.overview.monthlyAdd}
                </label>
                <input
                  id="monthly-contribution"
                  type="number"
                  min={0}
                  step={100}
                  value={wealthParams.monthlyContribution}
                  onChange={(e) =>
                    updateField("monthlyContribution", Number(e.target.value))
                  }
                  className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-2.5 py-1.5 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="horizon-years" className="text-[#94A3B8]">
                  {t.overview.horizon}
                </label>
                <span className="font-mono text-[#F8FAFC]">
                  {wealthParams.horizonYears} {t.overview.yrsUnit}
                </span>
              </div>
              <input
                id="horizon-years"
                type="range"
                min={5}
                max={40}
                step={1}
                value={wealthParams.horizonYears}
                onChange={(e) =>
                  updateField("horizonYears", Number(e.target.value))
                }
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="gross-return" className="text-[#94A3B8]">
                  {t.overview.grossReturn}
                </label>
                <span className="font-mono text-[#10B981]">
                  {wealthParams.grossAnnualReturnPct.toFixed(1)}% / {t.overview.perYrUnit}
                </span>
              </div>
              <input
                id="gross-return"
                type="range"
                min={2}
                max={15}
                step={0.5}
                value={wealthParams.grossAnnualReturnPct}
                onChange={(e) =>
                  updateField("grossAnnualReturnPct", Number(e.target.value))
                }
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="timing-drag" className="text-[#94A3B8]">
                  {t.overview.timingDrag}
                </label>
                <span className="font-mono text-[#EF4444]">
                  -{wealthParams.behavioralTimingDragPct.toFixed(1)}% / {t.overview.perYrUnit}
                </span>
              </div>
              <input
                id="timing-drag"
                type="range"
                min={0}
                max={6}
                step={0.1}
                value={wealthParams.behavioralTimingDragPct}
                onChange={(e) =>
                  updateField("behavioralTimingDragPct", Number(e.target.value))
                }
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="fee-drag" className="text-[#94A3B8]">
                  {t.overview.feeDrag}
                </label>
                <span className="font-mono text-[#F59E0B]">
                  -{wealthParams.feeAndTaxLeakagePct.toFixed(1)}% / {t.overview.perYrUnit}
                </span>
              </div>
              <input
                id="fee-drag"
                type="range"
                min={0}
                max={3.5}
                step={0.1}
                value={wealthParams.feeAndTaxLeakagePct}
                onChange={(e) =>
                  updateField("feeAndTaxLeakagePct", Number(e.target.value))
                }
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="inflation-rate" className="text-[#94A3B8]">
                  {t.overview.cpiErosion}
                </label>
                <span className="font-mono text-[#38BDF8]">
                  {wealthParams.inflationPct.toFixed(1)}% / {t.overview.perYrUnit}
                </span>
              </div>
              <input
                id="inflation-rate"
                type="range"
                min={0.5}
                max={8}
                step={0.1}
                value={wealthParams.inflationPct}
                onChange={(e) =>
                  updateField("inflationPct", Number(e.target.value))
                }
                className="w-full"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#1E2430] text-[11px] text-[#64748B] leading-relaxed">
            {t.overview.totalFriction}{" "}
            <span className="font-mono text-[#EF4444]">
              -
              {(
                wealthParams.behavioralTimingDragPct +
                wealthParams.feeAndTaxLeakagePct
              ).toFixed(1)}
              %
            </span>
          </div>
        </section>

        {/* Wealth Gap Chart Panel */}
        <section
          aria-label="Compound wealth gap chart"
          className="lg:col-span-8 p-5 rounded-xl border border-[#1E2430] bg-[#11141A] flex flex-col justify-between"
        >
          <WealthGapChart
            series={series}
            inflationAdjusted={inflationAdjusted}
          />
        </section>
      </div>

      {/* Quick Module Action Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate("diagnostic")}
          className="group p-4 rounded-xl border border-[#1E2430] bg-[#11141A] hover:bg-[#171C26] text-start transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold text-[#F8FAFC]">
              {t.overview.quickDiagnosticTitle}
            </span>
            <ArrowRight className="h-4 w-4 text-[#64748B] group-hover:text-[#10B981] transition-colors rtl:rotate-180" />
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            {t.overview.quickDiagnosticDesc}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("stress-test")}
          className="group p-4 rounded-xl border border-[#1E2430] bg-[#11141A] hover:bg-[#171C26] text-start transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold text-[#F8FAFC]">
              {t.overview.quickStressTitle}
            </span>
            <ArrowRight className="h-4 w-4 text-[#64748B] group-hover:text-[#38BDF8] transition-colors rtl:rotate-180" />
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            {t.overview.quickStressDesc}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("ledger")}
          className="group p-4 rounded-xl border border-[#1E2430] bg-[#11141A] hover:bg-[#171C26] text-start transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold text-[#F8FAFC]">
              {t.overview.quickLedgerTitle}
            </span>
            <ArrowRight className="h-4 w-4 text-[#64748B] group-hover:text-[#10B981] transition-colors rtl:rotate-180" />
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            {t.overview.quickLedgerDesc}
          </p>
        </button>
      </div>
    </div>
  );
};
