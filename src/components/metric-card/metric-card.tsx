"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

export interface MetricCardProps {
  /** Metric label */
  title: string;
  /** Target numeric value */
  value: number;
  /** Prefix (e.g. "$") */
  prefix?: string;
  /** Suffix (e.g. "%", "k") */
  suffix?: string;
  /** Percentage or text delta (e.g. "+18.4%") */
  delta?: string;
  /** Whether delta is positive, negative, or neutral */
  trend?: "up" | "down" | "neutral";
  /** Sparkline values */
  sparkline?: number[];
  /** Accent color for sparkline */
  color?: string;
  /** Optional extra className */
  className?: string;
}

export function MetricCard({
  title,
  value,
  prefix = "",
  suffix = "",
  delta,
  trend = "up",
  sparkline = [],
  color = "#3ecf8e",
  className = "",
}: MetricCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const gradId = React.useId();
  const mv = useMotionValue(prefersReducedMotion ? value : 0);
  const [display, setDisplay] = React.useState(
    prefersReducedMotion ? value : 0
  );

  React.useEffect(() => {
    if (prefersReducedMotion) {
      mv.set(value);
      setDisplay(value);
      return;
    }
    mv.set(0);
    const controls = animate(mv, value, {
      duration: 1.0,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [mv, prefersReducedMotion, value]);

  const sparkPath = React.useMemo(() => {
    if (sparkline.length < 2) return "";
    const w = 120;
    const h = 38;
    const min = Math.min(...sparkline);
    const max = Math.max(...sparkline);
    const span = max - min || 1;
    return sparkline
      .map((v, i) => {
        const x = (i / (sparkline.length - 1)) * w;
        const y = 4 + (1 - (v - min) / span) * (h - 8);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [sparkline]);

  const deltaClass =
    trend === "up"
      ? "bg-[#3ecf8e]/15 text-[#3ecf8e]"
      : trend === "down"
        ? "bg-[#e5484d]/15 text-[#e5484d]"
        : "bg-[var(--kyn-control-bg)] text-[var(--kyn-muted)]";

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--kyn-muted)]">
          {title}
        </span>
        {delta && (
          <span
            className={`rounded-[var(--kyn-radius-pill)] px-2.5 py-0.5 text-xs font-medium tabular-nums ${deltaClass}`}
          >
            {delta}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between gap-4">
        <span className="text-3xl font-semibold tracking-tight text-[var(--kyn-text)] tabular-nums">
          {prefix}
          {display.toLocaleString("en-US")}
          {suffix}
        </span>

        {sparkPath && (
          <svg
            viewBox="0 0 120 38"
            className="h-10 w-28 shrink-0 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.28} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <path d={`${sparkPath} L120,38 L0,38 Z`} fill={`url(#${gradId})`} />
            <motion.path
              d={sparkPath}
              fill="none"
              stroke={color}
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        )}
      </div>
    </div>
  );
}
