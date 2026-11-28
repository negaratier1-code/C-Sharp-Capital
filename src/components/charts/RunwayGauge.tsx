import React from "react";
import { useI18n } from "../../i18n/I18nContext";
import { StressTestOutput } from "../../types/finance";

interface RunwayGaugeProps {
  output: StressTestOutput;
}

export const RunwayGauge: React.FC<RunwayGaugeProps> = ({ output }) => {
  const { t } = useI18n();
  const width = 280;
  const height = 165;
  const cx = width / 2;
  const cy = 135;
  const radius = 104;

  // Normalize runway (0 to 36 months scale on gauge arc)
  const cappedMonths = Math.min(36, Math.max(0, output.runwayMonths));
  const progress = cappedMonths / 36;

  // Semi-circle from PI (left) to 0 (right)
  const describeArc = (startFraction: number, endFraction: number) => {
    const startAngle = Math.PI * (1 - startFraction);
    const endAngle = Math.PI * (1 - endFraction);
    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy - radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy - radius * Math.sin(endAngle);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  };

  const activeColor =
    output.riskClassification === "ROBUST"
      ? "#10B981"
      : output.riskClassification === "STRAINED"
        ? "#38BDF8"
        : output.riskClassification === "FRAGILE"
          ? "#F59E0B"
          : "#EF4444";

  const needleAngle = Math.PI * (1 - progress);
  const nx = cx + (radius - 14) * Math.cos(needleAngle);
  const ny = cy - (radius - 14) * Math.sin(needleAngle);

  return (
    <div dir="ltr" className="flex flex-col items-center" data-testid="runway-gauge">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[280px] h-auto select-none"
        role="img"
        aria-label={`Stress test runway gauge showing ${output.runwayMonths} months`}
      >
        {/* Background track */}
        <path
          d={describeArc(0, 1)}
          fill="none"
          stroke="#1E2430"
          strokeWidth="14"
          strokeLinecap="butt"
        />

        {/* Subtle zone ticks (0-3mo crimson, 3-9mo amber, 9-18mo cyan, 18-36mo emerald) */}
        <path
          d={describeArc(0, 3 / 36)}
          fill="none"
          stroke="#EF4444"
          strokeOpacity="0.28"
          strokeWidth="14"
        />
        <path
          d={describeArc(3 / 36, 9 / 36)}
          fill="none"
          stroke="#F59E0B"
          strokeOpacity="0.22"
          strokeWidth="14"
        />
        <path
          d={describeArc(9 / 36, 18 / 36)}
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.2"
          strokeWidth="14"
        />
        <path
          d={describeArc(18 / 36, 1)}
          fill="none"
          stroke="#10B981"
          strokeOpacity="0.2"
          strokeWidth="14"
        />

        {/* Active runway fill */}
        {progress > 0 && (
          <path
            d={describeArc(0, progress)}
            fill="none"
            stroke={activeColor}
            strokeWidth="14"
            strokeLinecap="butt"
          />
        )}

        {/* Needle indicator */}
        <line
          x1={cx}
          y1={cy}
          x2={nx}
          y2={ny}
          stroke="#F8FAFC"
          strokeWidth="2"
        />
        <circle cx={cx} cy={cy} r="4.5" fill="#F8FAFC" />

        {/* Readout */}
        <text
          x={cx}
          y={cy - 26}
          textAnchor="middle"
          className="fill-[#F8FAFC] font-mono text-[22px] font-bold"
        >
          {output.monthlyNetCashflow >= 0
            ? `60+ ${t.stress.moUnit}`
            : `${output.runwayMonths} ${t.stress.moUnit}`}
        </text>
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          className="fill-[#94A3B8] font-mono text-[10px]"
        >
          {output.monthlyNetCashflow >= 0
            ? t.stress.gaugeSurplus
            : t.stress.gaugeDeficit}
        </text>

        {/* Scale endpoints */}
        <text
          x={cx - radius}
          y={cy + 18}
          textAnchor="middle"
          className="fill-[#64748B] font-mono text-[10px]"
        >
          0
        </text>
        <text
          x={cx}
          y={cy - radius - 10}
          textAnchor="middle"
          className="fill-[#64748B] font-mono text-[10px]"
        >
          18
        </text>
        <text
          x={cx + radius}
          y={cy + 18}
          textAnchor="middle"
          className="fill-[#64748B] font-mono text-[10px]"
        >
          36+
        </text>
      </svg>
    </div>
  );
};
