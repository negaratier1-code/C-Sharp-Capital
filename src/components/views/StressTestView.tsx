import React from "react";
import { RotateCcw } from "lucide-react";
import { MACRO_REGIMES } from "../../data/macroRegimes";
import { useI18n } from "../../i18n/I18nContext";
import { getLocalizedMacroRegime } from "../../i18n/localizedContent";
import { StressTestInputs } from "../../types/finance";
import { formatCurrency, runMacroStressTest } from "../../utils/calculations";
import { DEFAULT_STRESS_INPUTS } from "../../utils/storage";
import { RunwayGauge } from "../charts/RunwayGauge";

interface StressTestViewProps {
  inputs: StressTestInputs;
  onChangeInputs: (next: StressTestInputs) => void;
}

export const StressTestView: React.FC<StressTestViewProps> = ({
  inputs,
  onChangeInputs,
}) => {
  const { language, t } = useI18n();
  const localizedRegimes = MACRO_REGIMES.map((r) =>
    getLocalizedMacroRegime(r, language)
  );
  const activeRegime =
    localizedRegimes.find((r) => r.id === inputs.regimeId) ??
    localizedRegimes[0];
  const output = runMacroStressTest(inputs, activeRegime);

  const updateNum = (key: keyof StressTestInputs, val: number) => {
    onChangeInputs({
      ...inputs,
      [key]: Number.isFinite(val) ? Math.max(0, val) : 0,
    });
  };

  const statusTone =
    output.riskClassification === "ROBUST"
      ? "text-[#10B981] border-[#10B981]/35 bg-[#10B981]/10"
      : output.riskClassification === "STRAINED"
        ? "text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10"
        : output.riskClassification === "FRAGILE"
          ? "text-[#F59E0B] border-[#F59E0B]/35 bg-[#F59E0B]/10"
          : "text-[#EF4444] border-[#EF4444]/35 bg-[#EF4444]/10";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            {t.stress.title}
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            {t.stress.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onChangeInputs(DEFAULT_STRESS_INPUTS)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#11141A] px-3 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t.stress.resetBaseline}</span>
        </button>
      </div>

      {/* Macro Regime Selector Strip */}
      <section aria-label="Macro regime presets" className="space-y-2.5">
        <div className="text-xs font-medium text-[#94A3B8]">
          {t.stress.selectRegime}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {localizedRegimes.map((regime) => {
            const selected = regime.id === activeRegime.id;
            return (
              <button
                key={regime.id}
                type="button"
                onClick={() =>
                  onChangeInputs({ ...inputs, regimeId: regime.id })
                }
                className={`p-3.5 rounded-xl border text-start transition-colors ${
                  selected
                    ? "border-[#38BDF8] bg-[#171C26]"
                    : "border-[#1E2430] bg-[#11141A] hover:bg-[#171C26]/70"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span
                    className={selected ? "text-[#38BDF8]" : "text-[#64748B]"}
                  >
                    {regime.regimeCode}
                  </span>
                  <span className="text-[#EF4444]">
                    -{regime.equityDrawdownPct}% {t.stress.eqShort}
                  </span>
                </div>
                <div className="mt-1.5 text-xs font-semibold text-[#F8FAFC] leading-snug">
                  {regime.name}
                </div>
                <div className="mt-1.5 font-mono text-[10px] text-[#64748B]">
                  +{regime.floatingRateSpikeBps}bps · -
                  {regime.incomeCompressionPct}% {t.stress.incShort}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split: Inputs vs Runway Gauge & Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Household / Operator Balance Sheet Inputs */}
        <section
          aria-label="Balance sheet parameters"
          className="lg:col-span-5 p-5 rounded-xl border border-[#1E2430] bg-[#11141A] space-y-4"
        >
          <h2 className="font-display text-sm font-semibold text-[#F8FAFC]">
            {t.stress.balanceSheetTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="stress-cash"
                className="block text-[11px] text-[#94A3B8] mb-1"
              >
                {t.stress.liquidCash}
              </label>
              <input
                id="stress-cash"
                type="number"
                min={0}
                step={1000}
                value={inputs.liquidCash}
                onChange={(e) =>
                  updateNum("liquidCash", Number(e.target.value))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="stress-portfolio"
                className="block text-[11px] text-[#94A3B8] mb-1"
              >
                {t.stress.riskPortfolio}
              </label>
              <input
                id="stress-portfolio"
                type="number"
                min={0}
                step={5000}
                value={inputs.riskPortfolioValue}
                onChange={(e) =>
                  updateNum("riskPortfolioValue", Number(e.target.value))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="stress-income"
                className="block text-[11px] text-[#94A3B8] mb-1"
              >
                {t.stress.monthlyIncome}
              </label>
              <input
                id="stress-income"
                type="number"
                min={0}
                step={250}
                value={inputs.monthlyGrossIncome}
                onChange={(e) =>
                  updateNum("monthlyGrossIncome", Number(e.target.value))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="stress-burn"
                className="block text-[11px] text-[#94A3B8] mb-1"
              >
                {t.stress.monthlyBurn}
              </label>
              <input
                id="stress-burn"
                type="number"
                min={0}
                step={250}
                value={inputs.monthlyEssentialBurn}
                onChange={(e) =>
                  updateNum("monthlyEssentialBurn", Number(e.target.value))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="stress-debt"
                className="block text-[11px] text-[#94A3B8] mb-1"
              >
                {t.stress.floatingDebt}
              </label>
              <input
                id="stress-debt"
                type="number"
                min={0}
                step={1000}
                value={inputs.floatingDebtBalance}
                onChange={(e) =>
                  updateNum("floatingDebtBalance", Number(e.target.value))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="stress-apr"
                className="block text-[11px] text-[#94A3B8] mb-1"
              >
                {t.stress.debtApr}
              </label>
              <input
                id="stress-apr"
                type="number"
                min={0}
                max={40}
                step={0.25}
                value={inputs.currentDebtAprPct}
                onChange={(e) =>
                  updateNum("currentDebtAprPct", Number(e.target.value))
                }
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#1E2430] space-y-1.5 text-xs">
            <div className="font-mono text-[#38BDF8]">
              {activeRegime.regimeCode} · {activeRegime.historicalAnalogue}
            </div>
            <p className="text-[#94A3B8] leading-relaxed">
              {activeRegime.summary}
            </p>
          </div>
        </section>

        {/* Runway Gauge & Solvency Breakdown */}
        <section
          aria-label="Stress test telemetry output"
          className="lg:col-span-7 p-5 rounded-xl border border-[#1E2430] bg-[#11141A] flex flex-col justify-between space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#F8FAFC]">
                {t.stress.verdictTitle}
              </h2>
              <p className="text-xs text-[#64748B]">
                {t.stress.liquidityHaircut}: {activeRegime.liquidityHaircutPct}%
              </p>
            </div>
            <span
              data-testid="stress-classification"
              className={`px-2.5 py-1 rounded-md border font-mono text-xs font-semibold ${statusTone}`}
            >
              {t.stress.classifications[output.riskClassification]} (
              {output.solvencyScore}/100)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5">
              <RunwayGauge output={output} />
            </div>

            <div className="md:col-span-7 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg border border-[#1E2430] bg-[#090B0E]">
                <div className="text-[11px] text-[#64748B]">
                  {t.stress.stressedPortfolio}
                </div>
                <div className="mt-1 font-mono text-base font-semibold text-[#F8FAFC] tabular-nums">
                  {formatCurrency(output.stressedPortfolioValue)}
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#1E2430] bg-[#090B0E]">
                <div className="text-[11px] text-[#64748B]">
                  {t.stress.effectiveBuffer}
                </div>
                <div className="mt-1 font-mono text-base font-semibold text-[#38BDF8] tabular-nums">
                  {formatCurrency(output.effectiveLiquidBuffer)}
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#1E2430] bg-[#090B0E]">
                <div className="text-[11px] text-[#64748B]">
                  {t.stress.stressedCashflow}
                </div>
                <div
                  className={`mt-1 font-mono text-base font-semibold tabular-nums ${
                    output.monthlyNetCashflow >= 0
                      ? "text-[#10B981]"
                      : "text-[#EF4444]"
                  }`}
                >
                  {formatCurrency(output.monthlyNetCashflow)}{t.stress.perMoUnit}
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#1E2430] bg-[#090B0E]">
                <div className="text-[11px] text-[#64748B]">
                  {t.stress.zeroIncomeRunway}
                </div>
                <div className="mt-1 font-mono text-base font-semibold text-[#F59E0B] tabular-nums">
                  {output.zeroIncomeRunwayMonths} {t.stress.moUnit}
                </div>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg border border-[#1E2430] bg-[#090B0E] text-xs text-[#94A3B8] leading-relaxed">
            <span className="font-mono text-[#F8FAFC] me-2">
              {t.stress.failureDiagnosis}
            </span>{" "}
            {t.stress.failureModes[output.riskClassification]}
          </div>
        </section>
      </div>
    </div>
  );
};
