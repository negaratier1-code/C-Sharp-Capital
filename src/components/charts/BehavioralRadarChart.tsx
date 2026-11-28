import React, { useState } from "react";
import { useI18n } from "../../i18n/I18nContext";
import { BehavioralAxisScore } from "../../types/finance";

interface BehavioralRadarChartProps {
  axes: BehavioralAxisScore[];
}

export const BehavioralRadarChart: React.FC<BehavioralRadarChartProps> = ({
  axes,
}) => {
  const { t } = useI18n();
  const [activeAxis, setActiveAxis] = useState<string | null>(null);

  const width = 380;
  const height = 276;
  const cx = width / 2;
  const cy = height / 2;
  const radius = 82;

  // 4 cardinal angles: Top, Right, Bottom, Left
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  const getPoint = (angle: number, pct: number) => {
    const r = (Math.max(0, Math.min(100, pct)) / 100) * radius;
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    };
  };

  const rings = [25, 50, 75, 100];

  const polygonPoints = axes
    .slice(0, 4)
    .map((ax, i) => {
      const pt = getPoint(angles[i], ax.disciplineScore);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      data-testid="behavioral-radar-chart"
    >
      <div dir="ltr" className="md:col-span-5 flex justify-center">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full max-w-[380px] h-auto select-none"
          role="img"
          aria-label="4-axis behavioral discipline radar chart"
        >
          {/* Concentric benchmark rings */}
          {rings.map((ring) => {
            const ringPts = angles
              .map((ang) => {
                const p = getPoint(ang, ring);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(" ");
            return (
              <polygon
                key={ring}
                points={ringPts}
                fill="none"
                stroke="#1E2430"
                strokeWidth={ring === 100 ? "1.25" : "1"}
              />
            );
          })}

          {/* Axes spokes */}
          {angles.map((ang, i) => {
            const outer = getPoint(ang, 100);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="#1E2430"
                strokeWidth="1"
              />
            );
          })}

          {/* Discipline polygon */}
          <polygon
            points={polygonPoints}
            fill="#10B981"
            fillOpacity="0.16"
            stroke="#10B981"
            strokeWidth="2"
          />

          {/* Axis vertices & labels */}
          {axes.slice(0, 4).map((ax, i) => {
            const pt = getPoint(angles[i], ax.disciplineScore);
            const labelPt = getPoint(angles[i], 122);
            const isHovered = activeAxis === ax.axis;

            let anchor: "middle" | "start" | "end" = "middle";
            if (i === 1) anchor = "start";
            if (i === 3) anchor = "end";

            const labelYOffset = i === 0 ? -4 : i === 2 ? 12 : 4;
            const nodeColor =
              ax.disciplineScore >= 75
                ? "#10B981"
                : ax.disciplineScore >= 50
                  ? "#F59E0B"
                  : "#EF4444";

            return (
              <g
                key={ax.axis}
                className="cursor-pointer"
                onMouseEnter={() => setActiveAxis(ax.axis)}
                onMouseLeave={() => setActiveAxis(null)}
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? "6" : "4.5"}
                  fill={nodeColor}
                  stroke="#090B0E"
                  strokeWidth="1.5"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y + labelYOffset}
                  textAnchor={anchor}
                  className={`font-sans text-[11px] font-medium ${
                    isHovered ? "fill-[#F8FAFC]" : "fill-[#94A3B8]"
                  }`}
                >
                  {t.diagnostic.axes[ax.axis]?.shortLabel ?? ax.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Synchronized 4-Axis Horizontal Calibration Bars */}
      <div className="md:col-span-7 space-y-4">
        {axes.map((ax) => {
          const isHighlighted = activeAxis === ax.axis;
          const localizedAxis = t.diagnostic.axes[ax.axis];
          const interpretation =
            ax.disciplineScore >= 75
              ? t.diagnostic.interpHigh
              : ax.disciplineScore >= 50
                ? t.diagnostic.interpMid
                : t.diagnostic.interpLow;
          const statusColor =
            ax.disciplineScore >= 75
              ? "bg-[#10B981]"
              : ax.disciplineScore >= 50
                ? "bg-[#F59E0B]"
                : "bg-[#EF4444]";
          const scoreTextColor =
            ax.disciplineScore >= 75
              ? "text-[#10B981]"
              : ax.disciplineScore >= 50
                ? "text-[#F59E0B]"
                : "text-[#EF4444]";

          return (
            <div
              key={ax.axis}
              onMouseEnter={() => setActiveAxis(ax.axis)}
              onMouseLeave={() => setActiveAxis(null)}
              className={`p-3 rounded-lg border transition-colors ${
                isHighlighted
                  ? "bg-[#171C26] border-[#38BDF8]/40"
                  : "bg-[#090B0E]/60 border-[#1E2430]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-medium text-[#F8FAFC]">
                  {localizedAxis?.label ?? ax.label}
                </span>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${scoreTextColor}`}
                >
                  {ax.disciplineScore}/100
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#1E2430] overflow-hidden mb-1.5">
                <div
                  className={`h-full transition-all duration-300 ${statusColor}`}
                  style={{ width: `${ax.disciplineScore}%` }}
                />
              </div>
              <p className="text-[11px] text-[#94A3B8] leading-snug">
                {interpretation}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
