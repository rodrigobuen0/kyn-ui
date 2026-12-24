"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface AreaChartPoint {
  label: string;
  value: number;
}

export interface AreaChartProps {
  title?: string;
  data?: AreaChartPoint[];
  color?: string;
  prefix?: string;
  suffix?: string;
  sound?: boolean;
  className?: string;
}

const DEFAULT_DATA: AreaChartPoint[] = [
  { label: "Mon", value: 18 },
  { label: "Tue", value: 32 },
  { label: "Wed", value: 28 },
  { label: "Thu", value: 49 },
  { label: "Fri", value: 44 },
  { label: "Sat", value: 68 },
  { label: "Sun", value: 76 },
];

export function AreaChart({
  title = "Revenue trend",
  data = DEFAULT_DATA,
  color = "#8b7cff",
  prefix = "$",
  suffix = "k",
  sound = false,
  className = "",
}: AreaChartProps) {
  const reducedMotion = useReducedMotion();
  const gradId = React.useId();
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  const w = 320;
  const h = 130;
  const padX = 10;
  const padY = 14;

  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const minVal = Math.min(...data.map((d) => d.value), 0);
  const span = Math.max(maxVal - minVal, 1);

  const points = data.map((d, i) => {
    const x =
      data.length === 1
        ? w / 2
        : padX + (i / (data.length - 1)) * (w - padX * 2);
    const y =
      h - padY - ((d.value - minVal) / span) * (h - padY * 2);
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L${points[points.length - 1].x.toFixed(1)},${h} L${points[0].x.toFixed(1)},${h} Z`
      : "";

  const activePoint =
    activeIdx !== null ? points[activeIdx] : points[points.length - 1];

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h3 className="m-0 text-sm font-medium text-[var(--kyn-text)]">
          {title}
        </h3>
        {activePoint ? (
          <span className="font-mono text-sm font-semibold tabular-nums text-[var(--kyn-text)]">
            {prefix}
            {activePoint.value}
            {suffix}{" "}
            <span className="text-[11px] font-normal text-[var(--kyn-muted)]">
              ({activePoint.label})
            </span>
          </span>
        ) : null}
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-32 w-full overflow-visible"
        onMouseLeave={() => setActiveIdx(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.34" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {areaPath ? <path d={areaPath} fill={`url(#${gradId})`} /> : null}

        {linePath ? (
          <motion.path
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        ) : null}

        {points.map((pt, i) => {
          const isSelected = activeIdx === i;
          return (
            <g key={pt.label}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={14}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => {
                  setActiveIdx(i);
                  playTone(420 + i * 35, sound);
                }}
              />
              <motion.circle
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? 4.5 : 2.5}
                fill={color}
                stroke="var(--kyn-card)"
                strokeWidth={1.5}
                animate={{ scale: isSelected ? 1.25 : 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="pointer-events-none"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
