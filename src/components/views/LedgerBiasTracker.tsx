import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, FilterX, Tag } from "lucide-react";
import { useI18n } from "../../i18n/I18nContext";
import { getBiasStrings } from "../../i18n/biasTranslations";
import type { CognitiveBiasTag, DecisionLedgerEntry } from "../../types/finance";
import {
  computeBiasAnalytics,
  getCognitiveBiasMeta,
} from "../../utils/biasTracker";
import { formatCurrency } from "../../utils/calculations";

interface LedgerBiasTrackerProps {
  entries: DecisionLedgerEntry[];
  selectedBias: CognitiveBiasTag | null;
  onSelectBias: (bias: CognitiveBiasTag | null) => void;
}

export const LedgerBiasTracker: React.FC<LedgerBiasTrackerProps> = ({
  entries,
  selectedBias,
  onSelectBias,
}) => {
  const { language, meta } = useI18n();
  const bt = getBiasStrings(language);

  const [expanded, setExpanded] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const analytics = useMemo(() => computeBiasAnalytics(entries), [entries]);
  const dominantMeta = analytics.dominantBias
    ? getCognitiveBiasMeta(analytics.dominantBias)
    : null;

  const maxStatCount = Math.max(
    1,
    ...analytics.stats.map((item) => item.count)
  );
  const maxTimelineBias = Math.max(
    2,
    ...analytics.timeline.map((pt) => pt.biasCount)
  );

  // SVG Timeline geometry
  const width = 520;
  const height = 196;
  const pad = { top: 18, right: 34, bottom: 26, left: 28 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const timelinePoints = analytics.timeline.map((pt, idx) => {
    const count = analytics.timeline.length;
    const step = count > 1 ? plotW / count : plotW;
    const xCenter =
      count === 1
        ? pad.left + plotW / 2
        : pad.left + idx * step + step / 2;
    const barW = Math.min(34, Math.max(12, step * 0.54));
    const barH = (pt.biasCount / maxTimelineBias) * plotH;
    const barY = pad.top + plotH - barH;
    const discY =
      pad.top +
      plotH -
      (Math.max(0, Math.min(100, pt.disciplineScore)) / 100) * plotH;

    return {
      ...pt,
      xCenter,
      barW,
      barH,
      barY,
      discY,
    };
  });

  const disciplineLinePath = timelinePoints
    .map(
      (pt, i) =>
        `${i === 0 ? "M" : "L"} ${pt.xCenter.toFixed(1)} ${pt.discY.toFixed(1)}`
    )
    .join(" ");

  const activePoint =
    hoveredIdx !== null && timelinePoints[hoveredIdx]
      ? timelinePoints[hoveredIdx]
      : timelinePoints[timelinePoints.length - 1] ?? null;

  const recentChronology = [...timelinePoints]
    .map((pt, idx) => ({ ...pt, seq: idx + 1 }))
    .reverse()
    .slice(0, 6);

  return (
    <section
      data-testid="ledger-bias-tracker"
      aria-label={bt.sectionTitle}
      className="no-print rounded-xl border border-[#1E2430] bg-[#11141A] p-4 sm:p-5 space-y-4"
    >
      {/* Header Row + Summary KPIs */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-[#F59E0B] shrink-0" />
            <h2 className="font-display text-sm sm:text-base font-semibold text-[#F8FAFC]">
              {bt.sectionTitle}
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#94A3B8] max-w-2xl">
            {bt.sectionSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {selectedBias && (
            <button
              type="button"
              onClick={() => onSelectBias(null)}
              data-testid="clear-bias-filter-btn"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-1.5 font-mono text-[11px] text-[#F59E0B] hover:bg-[#F59E0B]/20 transition-colors"
            >
              <FilterX className="h-3.5 w-3.5" />
              <span>{bt.clearFilter}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={bt.sectionTitle}
            data-testid="toggle-bias-tracker-btn"
            className="inline-flex items-center gap-1 rounded-md border border-[#1E2430] bg-[#090B0E] px-2.5 py-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Compact KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-lg border border-[#1E2430] bg-[#090B0E] px-3.5 py-2.5">
          <div className="font-mono text-[10px] tracking-wider text-[#64748B]">
            {bt.taggedEntriesLabel}
          </div>
          <div className="mt-0.5 font-mono text-base font-semibold text-[#F8FAFC] tabular-nums">
            {analytics.taggedEntriesCount} / {analytics.totalEntries}
          </div>
        </div>

        <div className="rounded-lg border border-[#1E2430] bg-[#090B0E] px-3.5 py-2.5">
          <div className="font-mono text-[10px] tracking-wider text-[#64748B]">
            {bt.dominantBiasLabel}
          </div>
          <div className="mt-0.5 flex items-center gap-2 font-mono text-sm font-semibold text-[#F8FAFC] truncate">
            {analytics.dominantBias && dominantMeta ? (
              <>
                <span
                  className="inline-block h-2 w-2 rounded-xs shrink-0"
                  style={{ backgroundColor: dominantMeta.color }}
                  aria-hidden="true"
                />
                <span className="truncate">
                  {bt.biases[analytics.dominantBias]}
                </span>
              </>
            ) : (
              <span className="text-[#64748B]">{bt.noneDetected}</span>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-[#1E2430] bg-[#090B0E] px-3.5 py-2.5">
          <div className="font-mono text-[10px] tracking-wider text-[#64748B]">
            {bt.avgLoadLabel}
          </div>
          <div className="mt-0.5 font-mono text-base font-semibold text-[#38BDF8] tabular-nums">
            {analytics.avgBiasesPerEntry.toFixed(1)}{" "}
            <span className="text-xs font-normal text-[#64748B]">
              {bt.tagsUnit}
            </span>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1 items-stretch">
          {/* Left: Bias Frequency & Capital Exposure Matrix */}
          <div className="lg:col-span-6 rounded-lg border border-[#1E2430] bg-[#090B0E] p-3.5 space-y-2.5">
            <div className="font-mono text-[11px] text-[#94A3B8]">
              {bt.frequencyTitle}
            </div>

            <div className="space-y-1.5">
              {analytics.stats.map((stat) => {
                const isSelected = selectedBias === stat.bias;
                const widthPct = Math.round((stat.count / maxStatCount) * 100);
                return (
                  <button
                    key={stat.bias}
                    type="button"
                    aria-pressed={isSelected}
                    data-testid={`bias-filter-${stat.bias}`}
                    onClick={() =>
                      onSelectBias(isSelected ? null : stat.bias)
                    }
                    className={`w-full text-start rounded-md border px-2.5 py-2 transition-colors ${
                      isSelected
                        ? "border-[#38BDF8] bg-[#171C26]"
                        : "border-[#1E2430]/70 bg-[#11141A] hover:border-[#334155]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-2 font-medium text-[#F8FAFC] min-w-0">
                        <span
                          className="h-2.5 w-2.5 rounded-xs shrink-0"
                          style={{ backgroundColor: stat.color }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{bt.biases[stat.bias]}</span>
                      </span>

                      <span className="font-mono text-[11px] tabular-nums shrink-0 text-[#94A3B8]">
                        <span
                          className={
                            stat.count > 0
                              ? "font-semibold text-[#F8FAFC]"
                              : "text-[#64748B]"
                          }
                        >
                          {stat.count}x
                        </span>
                        {stat.avgDiscipline !== null && (
                          <span className="ms-2 text-[#64748B]">
                            · {bt.avgDisciplineShort}:{" "}
                            <span
                              className={
                                stat.avgDiscipline >= 75
                                  ? "text-[#10B981]"
                                  : stat.avgDiscipline >= 55
                                    ? "text-[#F59E0B]"
                                    : "text-[#EF4444]"
                              }
                            >
                              {stat.avgDiscipline}
                            </span>
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#090B0E] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${stat.count > 0 ? Math.max(6, widthPct) : 0}%`,
                          backgroundColor: stat.color,
                        }}
                      />
                    </div>

                    {stat.count > 0 && (
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#64748B]">
                        <span>
                          {bt.capitalShort}:{" "}
                          {formatCurrency(stat.capitalExposed)}
                        </span>
                        {stat.falsifiedRatePct !== null && (
                          <span
                            className={
                              stat.falsifiedRatePct >= 50
                                ? "text-[#EF4444]"
                                : "text-[#94A3B8]"
                            }
                          >
                            {bt.falsifiedShort}: {stat.falsifiedRatePct}%
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Longitudinal Bias Trend vs. Process Discipline Chart + Chronological Trail */}
          <div className="lg:col-span-6 rounded-lg border border-[#1E2430] bg-[#090B0E] p-3.5 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="font-mono text-[11px] text-[#94A3B8]">
                {bt.timelineTitle}
              </div>

              {activePoint && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#1E2430] bg-[#11141A] px-2.5 py-1.5">
                  <span className="text-xs font-medium text-[#F8FAFC] truncate max-w-[260px]">
                    {activePoint.title}
                  </span>
                  <span className="font-mono text-[11px] text-[#38BDF8] tabular-nums shrink-0">
                    {new Date(activePoint.createdAt).toLocaleDateString(
                      meta.locale
                    )}{" "}
                    · {activePoint.biasCount} {bt.tagsUnit} ·{" "}
                    {activePoint.disciplineScore}/100
                  </span>
                </div>
              )}
            </div>

            {timelinePoints.length === 0 ? (
              <div className="flex-1 min-h-[196px] flex items-center justify-center rounded-md border border-dashed border-[#1E2430] text-xs text-[#64748B] px-4 text-center">
                {bt.timelineEmpty}
              </div>
            ) : (
              <div className="space-y-3">
                <div dir="ltr">
                  <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-auto select-none"
                    role="img"
                    aria-label={bt.timelineTitle}
                    data-testid="bias-timeline-svg"
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    {[0, 50, 100].map((v) => {
                      const y = pad.top + plotH - (v / 100) * plotH;
                      return (
                        <g key={v}>
                          <line
                            x1={pad.left}
                            y1={y}
                            x2={width - pad.right}
                            y2={y}
                            stroke="#1E2430"
                            strokeWidth="1"
                            strokeDasharray={v === 50 ? "3 3" : undefined}
                          />
                          <text
                            x={width - pad.right + 6}
                            y={y + 3}
                            textAnchor="start"
                            className="fill-[#64748B] font-mono text-[9px]"
                          >
                            {v}
                          </text>
                        </g>
                      );
                    })}

                    {timelinePoints.map((pt, idx) => {
                      const matchesFilter =
                        !selectedBias || pt.biases.includes(selectedBias);
                      const primaryColor =
                        selectedBias && matchesFilter
                          ? getCognitiveBiasMeta(selectedBias).color
                          : pt.biasCount >= 3
                            ? "#EF4444"
                            : pt.biasCount >= 1
                              ? "#F59E0B"
                              : "#10B981";
                      const isHovered = hoveredIdx === idx;
                      const barHeight = Math.max(4, pt.barH);
                      const barTop = pad.top + plotH - barHeight;

                      return (
                        <g
                          key={pt.id}
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredIdx(idx)}
                        >
                          <rect
                            x={pt.xCenter - pt.barW / 2}
                            y={barTop}
                            width={pt.barW}
                            height={barHeight}
                            rx="3"
                            fill={primaryColor}
                            opacity={
                              !matchesFilter ? 0.2 : isHovered ? 0.95 : 0.68
                            }
                          />
                          <text
                            x={pt.xCenter}
                            y={height - 8}
                            textAnchor="middle"
                            className="fill-[#64748B] font-mono text-[9px]"
                          >
                            #{idx + 1}
                          </text>
                        </g>
                      );
                    })}

                    {timelinePoints.length > 1 && (
                      <path
                        d={disciplineLinePath}
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="2"
                      />
                    )}

                    {timelinePoints.map((pt, idx) => (
                      <circle
                        key={`disc-${pt.id}`}
                        cx={pt.xCenter}
                        cy={pt.discY}
                        r={hoveredIdx === idx ? "4.8" : "3.4"}
                        fill="#38BDF8"
                        stroke="#090B0E"
                        strokeWidth="1.5"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                      />
                    ))}

                    <text
                      x={pad.left - 6}
                      y={pad.top + 4}
                      textAnchor="end"
                      className="fill-[#64748B] font-mono text-[9px]"
                    >
                      {maxTimelineBias}
                    </text>
                    <text
                      x={pad.left - 6}
                      y={pad.top + plotH + 3}
                      textAnchor="end"
                      className="fill-[#64748B] font-mono text-[9px]"
                    >
                      0
                    </text>
                  </svg>
                </div>

                {/* Compact Chronological Sequence Log */}
                <div className="space-y-1.5 border-t border-[#1E2430] pt-2.5">
                  {recentChronology.map((item) => {
                    const timelineIdx = item.seq - 1;
                    const isActive =
                      hoveredIdx === timelineIdx ||
                      (hoveredIdx === null && activePoint?.id === item.id);
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setHoveredIdx(timelineIdx)}
                        className={`flex items-center justify-between gap-2 rounded border px-2.5 py-1.5 text-[11px] transition-colors ${
                          isActive
                            ? "border-[#38BDF8]/50 bg-[#11141A]"
                            : "border-[#1E2430]/70 bg-[#11141A]/60"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[10px] text-[#64748B] shrink-0">
                            #{item.seq}
                          </span>
                          <span className="font-mono text-[10px] text-[#94A3B8] shrink-0">
                            {new Date(item.createdAt).toLocaleDateString(
                              meta.locale
                            )}
                          </span>
                          <span className="text-[#F8FAFC] truncate">
                            {item.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <div className="flex items-center gap-1">
                            {item.biases.length === 0 ? (
                              <span className="font-mono text-[10px] text-[#64748B]">
                                0
                              </span>
                            ) : (
                              item.biases.map((tag) => (
                                <span
                                  key={tag}
                                  title={bt.biases[tag]}
                                  className="h-2 w-2 rounded-xs inline-block"
                                  style={{
                                    backgroundColor:
                                      getCognitiveBiasMeta(tag).color,
                                  }}
                                />
                              ))
                            )}
                          </div>
                          <span className="font-mono text-[10px] text-[#38BDF8] tabular-nums ms-1">
                            {item.disciplineScore}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Chart Legend & Active Entry Tags */}
            <div className="space-y-2 pt-2 border-t border-[#1E2430]">
              {activePoint && (
                <div className="flex flex-wrap items-center gap-1.5 min-h-[22px]">
                  {activePoint.biases.length === 0 ? (
                    <span className="font-mono text-[10px] text-[#64748B]">
                      {bt.noBiasesTagged}
                    </span>
                  ) : (
                    activePoint.biases.map((tag) => {
                      const bMeta = getCognitiveBiasMeta(tag);
                      return (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded border border-[#1E2430] bg-[#11141A] px-2 py-0.5 font-mono text-[10px] text-[#F8FAFC]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: bMeta.color }}
                            aria-hidden="true"
                          />
                          <span>{bt.biases[tag]}</span>
                        </span>
                      );
                    })
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-xs bg-[#F59E0B]" />
                  <span>{bt.legendBiases}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-3 bg-[#38BDF8]" />
                  <span>{bt.legendDiscipline}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
