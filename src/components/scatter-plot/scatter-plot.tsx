"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface ScatterPoint {
  id: string;
  label: string;
  x: number;
  y: number;
  size?: number;
  color?: string;
}

export interface ScatterPlotProps {
  title?: string;
  points?: ScatterPoint[];
  xLabel?: string;
  yLabel?: string;
  sound?: boolean;
  className?: string;
}

const DEFAULT_POINTS: ScatterPoint[] = [
  { id: "s1", label: "Campaign A", x: 18, y: 42, size: 7, color: "#8b7cff" },
  { id: "s2", label: "Campaign B", x: 34, y: 68, size: 10, color: "#3ecf8e" },
  { id: "s3", label: "Campaign C", x: 52, y: 54, size: 8, color: "#5fb4ff" },
  { id: "s4", label: "Campaign D", x: 74, y: 82, size: 11, color: "#3ecf8e" },
  { id: "s5", label: "Campaign E", x: 86, y: 64, size: 6, color: "#f5c542" },
];

export function ScatterPlot({
  title = "Spend vs. Conversions",
  points = DEFAULT_POINTS,
  xLabel = "Spend",
  yLabel = "Conv.",
  sound = false,
  className = "",
}: ScatterPlotProps) {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const w = 320;
  const h = 150;
  const pad = 18;

  const maxX = Math.max(...points.map((p) => p.x), 100);
  const maxY = Math.max(...points.map((p) => p.y), 100);
  const activePoint = points.find((p) => p.id === activeId);

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h3 className="m-0 text-sm font-medium text-[var(--kyn-text)]">
          {title}
        </h3>
        <span className="font-mono text-[11px] text-[var(--kyn-muted)]">
          {activePoint
            ? `${activePoint.label} (${activePoint.x}, ${activePoint.y})`
            : `${xLabel} / ${yLabel}`}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-36 w-full overflow-visible"
        onMouseLeave={() => setActiveId(null)}
      >
        {[0.25, 0.5, 0.75].map((ratio) => {
          const y = pad + ratio * (h - pad * 2);
          return (
            <line
              key={ratio}
              x1={pad}
              y1={y}
              x2={w - pad}
              y2={y}
              stroke="var(--kyn-border)"
              strokeDasharray="3 3"
            />
          );
        })}

        {points.map((pt, idx) => {
          const cx = pad + (pt.x / maxX) * (w - pad * 2);
          const cy = h - pad - (pt.y / maxY) * (h - pad * 2);
          const isActive = activeId === pt.id;
          return (
            <motion.circle
              key={pt.id}
              cx={cx}
              cy={cy}
              r={pt.size ?? 7}
              fill={pt.color ?? "#8b7cff"}
              fillOpacity={activeId && !isActive ? 0.35 : 0.85}
              stroke="var(--kyn-card)"
              strokeWidth={1.5}
              initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: isActive ? 1.25 : 1, opacity: 1 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 360,
                      damping: 20,
                      delay: idx * 0.05,
                    }
              }
              className="cursor-pointer"
              onMouseEnter={() => {
                setActiveId(pt.id);
                playTone(460 + idx * 45, sound);
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
