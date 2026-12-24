"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ProgressBarProps {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  indeterminate?: boolean;
  color?: string;
  className?: string;
}

export function ProgressBar({
  value = 64,
  max = 100,
  label = "Upload progress",
  showValue = true,
  indeterminate = false,
  color = "#8b7cff",
  className = "",
}: ProgressBarProps) {
  const reducedMotion = useReducedMotion();
  const clamped = Math.min(max, Math.max(0, value));
  const pct = max > 0 ? Math.round((clamped / max) * 100) : 0;

  return (
    <div className={`flex w-full max-w-[340px] flex-col gap-2 ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label ? (
            <span className="font-medium text-[var(--kyn-text)]">{label}</span>
          ) : (
            <span />
          )}
          {showValue && !indeterminate ? (
            <span className="font-mono tabular-nums text-[var(--kyn-muted)]">
              {pct}%
            </span>
          ) : null}
        </div>
      )}

      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : clamped}
        className="relative h-2.5 w-full overflow-hidden rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)]"
      >
        {indeterminate ? (
          <motion.div
            animate={
              reducedMotion ? undefined : { x: ["-100%", "220%"] }
            }
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ backgroundColor: color }}
            className="h-full w-2/5 rounded-[var(--kyn-radius-pill)]"
          />
        ) : (
          <motion.div
            initial={reducedMotion ? false : { width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 180, damping: 24 }
            }
            style={{ backgroundColor: color }}
            className="h-full rounded-[var(--kyn-radius-pill)]"
          />
        )}
      </div>
    </div>
  );
}
