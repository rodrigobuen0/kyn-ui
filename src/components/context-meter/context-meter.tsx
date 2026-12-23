"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ContextMeterProps {
  /** Tokens currently used */
  used: number;
  /** Maximum token limit */
  limit: number;
  /** Card title */
  title?: string;
  /** Unit label */
  unit?: string;
  /** Remaining suffix text */
  remainingLabel?: string;
  /** Optional extra className */
  className?: string;
}

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}k`;
  return String(n);
}

export function ContextMeter({
  used,
  limit,
  title = "Context window",
  unit = "tokens",
  remainingLabel = "remaining",
  className = "",
}: ContextMeterProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const safeLimit = Math.max(1, limit);
  const safeUsed = Math.max(0, Math.min(safeLimit, used));
  const pct = Math.round((safeUsed / safeLimit) * 100);

  const barColor =
    pct >= 85 ? "#e5484d" : pct >= 65 ? "#f5c542" : "#3ecf8e";

  return (
    <div
      className={`w-full max-w-[400px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
        <span className="font-mono text-sm font-semibold text-[var(--kyn-text)] tabular-nums">
          {pct}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={safeLimit}
        aria-valuenow={safeUsed}
        className="h-3 w-full overflow-hidden rounded-full bg-[var(--kyn-control-bg)] p-0.5"
      >
        <motion.div
          initial={false}
          animate={{ width: `${pct}%`, backgroundColor: barColor }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 280, damping: 26 }
          }
          className="h-full rounded-full"
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between text-xs text-[var(--kyn-muted)] tabular-nums">
        <span>
          {formatCompact(safeUsed)} / {formatCompact(safeLimit)} {unit}
        </span>
        <span>
          {formatCompact(safeLimit - safeUsed)} {remainingLabel}
        </span>
      </div>
    </div>
  );
}
