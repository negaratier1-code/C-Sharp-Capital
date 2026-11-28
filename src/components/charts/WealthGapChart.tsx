import React, { useMemo, useState } from "react";
import { useI18n } from "../../i18n/I18nContext";
import { WealthGapPoint } from "../../types/finance";
import { formatCurrency } from "../../utils/calculations";

interface WealthGapChartProps {
  series: WealthGapPoint[];
  inflationAdjusted: boolean;
}

export const WealthGapChart: React.FC<WealthGapChartProps> = ({
  series,
  inflationAdjusted,
}) => {
  const { t } = useI18n();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 760;
  const height = 320;
  const pad = { top: 24, right: 24, bottom: 38, left: 74 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const { maxVal, yTicks, rationalCoords, biasedCoords, areaPath } = useMemo(() => {
    const getRat = (p: WealthGapPoint) =>
      inflationAdjusted ? p.rationalReal : p.rationalNominal;
    const getBias = (p: WealthGapPoint) =>
      inflationAdjusted ? p.biasedReal : p.biasedNominal;

    const peak = Math.max(
      10000,
      ...series.map((p) => Math.max(getRat(p), getBias(p)))
    );
    const niceMax = Math.ceil((peak * 1.08) / 10000) * 10000;

    const toX = (i: number) =>
      pad.left + (series.length > 1 ? (i / (series.length - 1)) * plotW : 0);
    const toY = (val: number) =>
      pad.top + plotH - Math.min(1, Math.max(0, val / niceMax)) * plotH;

    const rCoords = series.map((p, i) => ({
      x: toX(i),
      y: toY(getRat(p)),
      val: getRat(p),
      point: p,
    }));
    const bCoords = series.map((p, i) => ({
      x: toX(i),
      y: toY(getBias(p)),
      val: getBias(p),
      point: p,
    }));

    const rForward = rCoords
      .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");
    const bBackward = [...bCoords]
      .reverse()
      .map((c) => `L ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
      value: Math.round(niceMax * t),
      y: pad.top + plotH * (1 - t),
    }));

    return {
      maxVal: niceMax,
      yTicks: ticks,
      rationalCoords: rCoords,
      biasedCoords: bCoords,
      areaPath: rCoords.length > 0 ? `${rForward} ${bBackward} Z` : "",
    };
  }, [series, inflationAdjusted, plotW, plotH, pad.left, pad.top]);

  const rationalLine = rationalCoords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");
  const biasedLine = biasedCoords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const activeIdx =
    hoveredIdx !== null && hoveredIdx < series.length
      ? hoveredIdx
      : series.length - 1;
  const activeRat = rationalCoords[activeIdx];
  const activeBias = biasedCoords[activeIdx];
  const activePoint = series[activeIdx];
  const activeGap = activeRat && activeBias ? activeRat.val - activeBias.val : 0;

  return (
    <div className="relative w-full" data-testid="wealth-gap-chart">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2 text-[#F8FAFC]">
            <span className="inline-block h-0.5 w-4 bg-[#10B981]" />
            <span>{t.overview.chartBaseline}</span>
          </div>
          <div className="flex items-center gap-2 text-[#94A3B8]">
            <span className="inline-block h-0.5 w-4 bg-[#F59E0B]" />
            <span>{t.overview.chartDragged}</span>
          </div>
          <div className="flex items-center gap-2 text-[#64748B]">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#EF4444]/20 border border-[#EF4444]/50" />
            <span>{t.overview.chartGap}</span>
          </div>
        </div>

        {activePoint && (
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs tabular-nums">
            <span className="text-[#94A3B8]">
              {t.overview.chartYr} {activePoint.year}
            </span>
            <span className="text-[#10B981]">
              {t.overview.chartBaselineShort}: {formatCurrency(activeRat.val)}
            </span>
            <span className="text-[#F59E0B]">
              {t.overview.chartDraggedShort}: {formatCurrency(activeBias.val)}
            </span>
            <span className="text-[#EF4444]">
              {t.overview.chartDragCostShort}: -{formatCurrency(activeGap)}
            </span>
          </div>
        )}
      </div>

      <div dir="ltr">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none overflow-visible"
          role="img"
          aria-label="Compound wealth gap curve comparing rational baseline against behavioral drag"
          onMouseLeave={() => setHoveredIdx(null)}
        >
        <defs>
          <linearGradient id="gapFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {yTicks.map((tick) => (
          <g key={tick.value}>
            <line
              x1={pad.left}
              y1={tick.y}
              x2={width - pad.right}
              y2={tick.y}
              stroke="#1E2430"
              strokeWidth="1"
            />
            <text
              x={pad.left - 10}
              y={tick.y + 4}
              textAnchor="end"
              className="fill-[#64748B] font-mono text-[10px]"
            >
              {tick.value >= 1000000
                ? `$${(tick.value / 1000000).toFixed(1)}M`
                : `$${Math.round(tick.value / 1000)}k`}
            </text>
          </g>
        ))}

        {/* X-axis year labels */}
        {series.map((p, idx) => {
          const step = Math.max(1, Math.floor(series.length / 6));
          const showLabel =
            idx === 0 || idx === series.length - 1 || idx % step === 0;
          if (!showLabel) return null;
          const x = rationalCoords[idx]?.x ?? pad.left;
          return (
            <text
              key={p.year}
              x={x}
              y={height - 12}
              textAnchor="middle"
              className="fill-[#64748B] font-mono text-[10px]"
            >
              Y{p.year}
            </text>
          );
        })}

        {/* Behavioral drag area fill */}
        {areaPath && <path d={areaPath} fill="url(#gapFillGrad)" />}

        {/* Curves */}
        <path
          d={biasedLine}
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <path
          d={rationalLine}
          fill="none"
          stroke="#10B981"
          strokeWidth="2.25"
        />

        {/* Active hover crosshair */}
        {activeRat && activeBias && (
          <g>
            <line
              x1={activeRat.x}
              y1={pad.top}
              x2={activeRat.x}
              y2={pad.top + plotH}
              stroke="#38BDF8"
              strokeWidth="1"
              strokeOpacity="0.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={activeRat.x}
              cy={activeRat.y}
              r="4"
              fill="#10B981"
              stroke="#090B0E"
              strokeWidth="1.5"
            />
            <circle
              cx={activeBias.x}
              cy={activeBias.y}
              r="4"
              fill="#F59E0B"
              stroke="#090B0E"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Invisible hover hit targets per year column */}
        {series.map((p, idx) => {
          const colW = plotW / Math.max(1, series.length - 1);
          const x = (rationalCoords[idx]?.x ?? pad.left) - colW / 2;
          return (
            <rect
              key={p.year}
              x={Math.max(pad.left, x)}
              y={pad.top}
              width={colW}
              height={plotH}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoveredIdx(idx)}
            />
          );
        })}
        </svg>
      </div>

      {/* Terminal scale note */}
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B] font-mono">
        <span>
          {t.overview.chartScaleCeiling}: {formatCurrency(maxVal)} ({inflationAdjusted ? t.overview.chartReal : t.overview.chartNominal})
        </span>
        <span>{t.overview.chartHoverHint}</span>
      </div>
    </div>
  );
};
