import React, { useState } from "react";
import { useI18n } from "../../i18n/I18nContext";
import { DecisionLedgerEntry } from "../../types/finance";

interface RationalitySparklineProps {
  entries: DecisionLedgerEntry[];
}

export const RationalitySparkline: React.FC<RationalitySparklineProps> = ({
  entries,
}) => {
  const { t } = useI18n();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Chronological order (oldest -> newest)
  const chronological = [...entries].reverse();
  const width = 460;
  const height = 110;
  const pad = { top: 14, right: 16, bottom: 20, left: 32 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  if (chronological.length === 0) {
    return (
      <div className="h-[110px] flex items-center justify-center text-xs text-[#64748B] border border-dashed border-[#1E2430] rounded-lg px-4 text-center">
        {t.ledger.sparklineEmpty}
      </div>
    );
  }

  const coords = chronological.map((entry, idx) => {
    const x =
      chronological.length === 1
        ? pad.left + plotW / 2
        : pad.left + (idx / (chronological.length - 1)) * plotW;
    const y =
      pad.top +
      plotH -
      (Math.max(0, Math.min(100, entry.processDisciplineScore)) / 100) * plotH;
    return { x, y, entry };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const active =
    hoveredIdx !== null && coords[hoveredIdx]
      ? coords[hoveredIdx]
      : coords[coords.length - 1];

  return (
    <div className="w-full" data-testid="rationality-sparkline">
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="text-[#94A3B8]">{t.ledger.sparklineTitle}</span>
        {active && (
          <span className="font-mono text-[#38BDF8] tabular-nums truncate max-w-[260px]">
            {active.entry.processDisciplineScore}/100 · {active.entry.title}
          </span>
        )}
      </div>
      <div dir="ltr">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          role="img"
          aria-label="Decision ledger rationality trend sparkline"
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
              />
              <text
                x={pad.left - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-[#64748B] font-mono text-[9px]"
              >
                {v}
              </text>
            </g>
          );
        })}

        {coords.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
          />
        )}

        {coords.map((c, idx) => {
          const color =
            c.entry.processDisciplineScore >= 75
              ? "#10B981"
              : c.entry.processDisciplineScore >= 55
                ? "#F59E0B"
                : "#EF4444";
          const isHovered = hoveredIdx === idx;
          return (
            <circle
              key={c.entry.id}
              cx={c.x}
              cy={c.y}
              r={isHovered ? "5.5" : "4"}
              fill={color}
              stroke="#090B0E"
              strokeWidth="1.5"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
            />
          );
        })}
        </svg>
      </div>
    </div>
  );
};
