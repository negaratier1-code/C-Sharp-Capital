import React, { useEffect, useState } from "react";
import { CheckCircle2, Printer, RotateCcw } from "lucide-react";
import { DIAGNOSTIC_QUESTIONS } from "../../data/diagnosticQuestions";
import { useI18n } from "../../i18n/I18nContext";
import { getLocalizedDiagnosticQuestion } from "../../i18n/localizedContent";
import { DiagnosticResult } from "../../types/finance";
import { evaluateDiagnostic } from "../../utils/calculations";
import { BehavioralRadarChart } from "../charts/BehavioralRadarChart";

interface DiagnosticViewProps {
  result: DiagnosticResult | null;
  onSaveResult: (next: DiagnosticResult) => void;
}

export const DiagnosticView: React.FC<DiagnosticViewProps> = ({
  result,
  onSaveResult,
}) => {
  const { language, meta, t } = useI18n();
  const [answers, setAnswers] = useState<Record<string, string>>(
    result?.answers ?? {}
  );
  const [isEditing, setIsEditing] = useState<boolean>(!result);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setAnswers(result?.answers ?? {});
    if (!result) {
      setIsEditing(true);
    }
  }, [result]);

  const answeredCount = DIAGNOSTIC_QUESTIONS.filter(
    (q) => Boolean(answers[q.id])
  ).length;
  const totalCount = DIAGNOSTIC_QUESTIONS.length;

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    setValidationError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answeredCount < totalCount) {
      setValidationError(
        `${t.diagnostic.incompleteError} (${answeredCount}/${totalCount})`
      );
      return;
    }
    const evaluated = evaluateDiagnostic(answers);
    onSaveResult(evaluated);
    setIsEditing(false);
    setValidationError(null);
  };

  const handleRetake = () => {
    setIsEditing(true);
    setValidationError(null);
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            {t.diagnostic.title}
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            {t.diagnostic.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {result && !isEditing && (
            <>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#11141A] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:bg-[#171C26]"
              >
                <Printer className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{t.diagnostic.printReport}</span>
              </button>
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t.diagnostic.retake}</span>
              </button>
            </>
          )}
          {result && isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-md border border-[#1E2430] bg-[#11141A] px-3.5 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              {t.diagnostic.viewReport}
            </button>
          )}
        </div>
      </div>

      {/* Diagnostic Calibration Results */}
      {result && !isEditing && (
        <div className="space-y-6 print-surface rounded-xl border border-[#1E2430] bg-[#11141A] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2430] pb-4">
            <div>
              <div className="font-mono text-xs text-[#10B981] print-accent">
                {t.diagnostic.dossierKicker}
              </div>
              <h2 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                {t.diagnostic.scoreHeading}
              </h2>
              <p className="mt-1 text-xs text-[#94A3B8] print-muted font-mono">
                {new Date(result.completedAt).toLocaleString(meta.locale)} ·{" "}
                {t.diagnostic.axes[result.primaryVulnerability].label}
              </p>
            </div>
            <div className="text-end font-mono">
              <div
                data-testid="diagnostic-overall-score"
                className={`text-3xl font-bold tabular-nums ${
                  result.overallScore >= 75
                    ? "text-[#10B981]"
                    : result.overallScore >= 55
                      ? "text-[#F59E0B]"
                      : "text-[#EF4444]"
                }`}
              >
                {result.overallScore} / 100
              </div>
              <div className="text-xs text-[#64748B]">
                {t.diagnostic.overallBaseline}
              </div>
            </div>
          </div>

          <BehavioralRadarChart axes={result.axes} />
        </div>
      )}

      {/* Questionnaire Form */}
      {isEditing && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-4 rounded-xl border border-[#1E2430] bg-[#11141A] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#94A3B8]">
              {t.diagnostic.progress}:{" "}
              <span className="font-mono text-[#F8FAFC] font-semibold">
                {answeredCount}/{totalCount}
              </span>{" "}
              {t.diagnostic.scenariosCalibrated}
            </div>
            <div className="w-full sm:w-56 h-1.5 rounded-full bg-[#1E2430] overflow-hidden">
              <div
                className="h-full bg-[#10B981] transition-all duration-200"
                style={{ width: `${(answeredCount / totalCount) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-4">
            {DIAGNOSTIC_QUESTIONS.map((rawQ, idx) => {
              const q = getLocalizedDiagnosticQuestion(rawQ, language);
              const selected = answers[q.id];
              const displayAxisLabel = q.axisLabel;
              return (
                <fieldset
                  key={q.id}
                  className="p-5 rounded-xl border border-[#1E2430] bg-[#11141A] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#64748B]">
                    <span>
                      {t.diagnostic.scenarioLabel}{" "}
                      {String(idx + 1).padStart(2, "0")} · {displayAxisLabel}
                    </span>
                    {selected && (
                      <span className="inline-flex items-center gap-1 text-[#10B981]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.diagnostic.recorded}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {q.scenario}
                  </p>
                  <legend className="text-sm font-semibold text-[#F8FAFC]">
                    {q.prompt}
                  </legend>

                  <div className="space-y-2 pt-1">
                    {q.options.map((opt) => {
                      const isChecked = selected === opt.id;
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                            isChecked
                              ? "border-[#10B981] bg-[#171C26]"
                              : "border-[#1E2430] bg-[#090B0E] hover:bg-[#171C26]/60"
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.id}
                            checked={isChecked}
                            onChange={() => handleSelectOption(q.id, opt.id)}
                            className="mt-1 accent-[#10B981]"
                          />
                          <span className="text-xs sm:text-sm text-[#F8FAFC]">
                            {opt.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          {validationError && (
            <div className="p-3 rounded-md border border-[#EF4444]/40 bg-[#EF4444]/10 font-mono text-xs text-[#EF4444]">
              {validationError}
            </div>
          )}

          <div className="flex items-center justify-end gap-3">
            <button
              type="submit"
              className="rounded-md bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#090B0E] hover:bg-[#34D399]"
            >
              {t.diagnostic.submitBtn}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
