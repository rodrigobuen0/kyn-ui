"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface StackedBarSegment {
  id: string;
  label: string;
  value: number;
  color: string;
}

export interface StackedBarGroup {
  label: string;
  segments: StackedBarSegment[];
}

export interface StackedBarChartProps {
  title?: string;
  data?: StackedBarGroup[];
  sound?: boolean;
  className?: string;
}

const DEFAULT_DATA: StackedBarGroup[] = [
  {
    label: "Q1",
    segments: [
      { id: "web", label: "Web", value: 42, color: "#8b7cff" },
      { id: "ios", label: "iOS", value: 28, color: "#3ecf8e" },
      { id: "api", label: "API", value: 18, color: "#5fb4ff" },
    ],
  },
  {
    label: "Q2",
    segments: [
      { id: "web", label: "Web", value: 54, color: "#8b7cff" },
      { id: "ios", label: "iOS", value: 34, color: "#3ecf8e" },
      { id: "api", label: "API", value: 22, color: "#5fb4ff" },
    ],
  },
  {
    label: "Q3",
    segments: [
      { id: "web", label: "Web", value: 48, color: "#8b7cff" },
      { id: "ios", label: "iOS", value: 42, color: "#3ecf8e" },
      { id: "api", label: "API", value: 30, color: "#5fb4ff" },
    ],
  },
  {
    label: "Q4",
    segments: [
      { id: "web", label: "Web", value: 64, color: "#8b7cff" },
      { id: "ios", label: "iOS", value: 46, color: "#3ecf8e" },
      { id: "api", label: "API", value: 35, color: "#5fb4ff" },
    ],
  },
];

export function StackedBarChart({
  title = "Traffic by channel",
  data = DEFAULT_DATA,
  sound = false,
  className = "",
}: StackedBarChartProps) {
  const reducedMotion = useReducedMotion();
  const [hoveredBar, setHoveredBar] = React.useState<number | null>(null);

  const maxTotal = Math.max(
    ...data.map((g) => g.segments.reduce((s, seg) => s + seg.value, 0)),
    1
  );

  const legend = data[0]?.segments ?? [];

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="m-0 text-sm font-medium text-[var(--kyn-text)]">
          {title}
        </h3>
        {hoveredBar !== null && data[hoveredBar] ? (
          <span className="font-mono text-xs text-[var(--kyn-muted)]">
            {data[hoveredBar].label}:{" "}
            {data[hoveredBar].segments.reduce((s, seg) => s + seg.value, 0)}
          </span>
        ) : null}
      </div>

      <div className="flex h-32 items-end justify-between gap-3">
        {data.map((group, idx) => {
          const total = group.segments.reduce((s, seg) => s + seg.value, 0);
          const heightPct = (total / maxTotal) * 100;
          const active = hoveredBar === idx;

          return (
            <div
              key={group.label}
              onMouseEnter={() => {
                setHoveredBar(idx);
                playTone(430 + idx * 45, sound);
              }}
              onMouseLeave={() => setHoveredBar(null)}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <div className="flex h-full w-full max-w-[44px] items-end">
                <motion.div
                  initial={reducedMotion ? false : { height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 240,
                          damping: 22,
                          delay: idx * 0.06,
                        }
                  }
                  className={`flex w-full flex-col-reverse overflow-hidden rounded-[8px] transition-opacity ${
                    hoveredBar !== null && !active ? "opacity-55" : "opacity-100"
                  }`}
                >
                  {group.segments.map((seg) => (
                    <div
                      key={seg.id}
                      style={{
                        height: `${(seg.value / Math.max(total, 1)) * 100}%`,
                        backgroundColor: seg.color,
                      }}
                      title={`${seg.label}: ${seg.value}`}
                    />
                  ))}
                </motion.div>
              </div>

              <span className="text-[11px] font-medium text-[var(--kyn-muted)]">
                {group.label}
              </span>
            </div>
          );
        })}
      </div>

      {legend.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--kyn-border)] pt-3">
          {legend.map((seg) => (
            <span
              key={seg.id}
              className="inline-flex items-center gap-1.5 text-[11px] text-[var(--kyn-muted)]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: seg.color }}
              />
              <span>{seg.label}</span>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
