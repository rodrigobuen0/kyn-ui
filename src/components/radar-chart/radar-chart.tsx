"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface RadarAxis {
  label: string;
  value: number;
  max?: number;
}

export interface RadarChartProps {
  title?: string;
  axes?: RadarAxis[];
  color?: string;
  sound?: boolean;
  className?: string;
}

const DEFAULT_AXES: RadarAxis[] = [
  { label: "Speed", value: 92, max: 100 },
  { label: "A11y", value: 88, max: 100 },
  { label: "Motion", value: 95, max: 100 },
  { label: "Bundle", value: 84, max: 100 },
  { label: "DX", value: 90, max: 100 },
];

export function RadarChart({
  title = "Quality metrics",
  axes = DEFAULT_AXES,
  color = "#8b7cff",
  sound = false,
  className = "",
}: RadarChartProps) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 72;
  const count = Math.max(axes.length, 3);

  const getCoord = (idx: number, ratio: number) => {
    const angle = -Math.PI / 2 + (idx * Math.PI * 2) / count;
    return {
      x: cx + Math.cos(angle) * radius * ratio,
      y: cy + Math.sin(angle) * radius * ratio,
    };
  };

  const rings = [0.33, 0.66, 1];
  const dataPoints = axes.map((ax, i) => {
    const ratio = Math.min(1, Math.max(0, ax.value / (ax.max ?? 100)));
    return { ...ax, ...getCoord(i, ratio) };
  });

  const polygonStr = dataPoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  return (
    <div
      className={`w-full max-w-[320px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="m-0 text-sm font-medium text-[var(--kyn-text)]">
          {title}
        </h3>
        {activeIdx !== null && axes[activeIdx] ? (
          <span className="font-mono text-xs font-semibold text-[var(--kyn-text)]">
            {axes[activeIdx].label}: {axes[activeIdx].value}
          </span>
        ) : null}
      </div>

      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="mx-auto block h-48 w-48 overflow-visible"
        onMouseLeave={() => setActiveIdx(null)}
      >
        {rings.map((r) => {
          const pts = axes
            .map((_, i) => {
              const c = getCoord(i, r);
              return `${c.x.toFixed(1)},${c.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polygon
              key={r}
              points={pts}
              fill="none"
              stroke="var(--kyn-border)"
              strokeWidth={1}
            />
          );
        })}

        {axes.map((ax, i) => {
          const outer = getCoord(i, 1);
          const labelPt = getCoord(i, 1.22);
          return (
            <g key={ax.label}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="var(--kyn-border)"
                strokeWidth={1}
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="var(--kyn-muted)"
                fontSize="10"
              >
                {ax.label}
              </text>
            </g>
          );
        })}

        <motion.polygon
          points={polygonStr}
          fill={color}
          fillOpacity={0.24}
          stroke={color}
          strokeWidth={2}
          initial={reducedMotion ? false : { scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        />

        {dataPoints.map((pt, i) => (
          <circle
            key={pt.label}
            cx={pt.x}
            cy={pt.y}
            r={activeIdx === i ? 5 : 3.5}
            fill={color}
            stroke="var(--kyn-card)"
            strokeWidth={1.5}
            className="cursor-pointer"
            onMouseEnter={() => {
              setActiveIdx(i);
              playTone(460 + i * 40, sound);
            }}
          />
        ))}
      </svg>
    </div>
  );
}
