"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface StatusStepItem {
  id: string;
  label: string;
  detail?: string;
}

export interface StatusStepperProps {
  steps?: StatusStepItem[];
  activeIndex?: number;
  defaultActiveIndex?: number;
  onStepClick?: (index: number) => void;
  sound?: boolean;
  className?: string;
}

const DEFAULT_STEPS: StatusStepItem[] = [
  { id: "order", label: "Order", detail: "10:15" },
  { id: "build", label: "Build", detail: "10:17" },
  { id: "review", label: "Review", detail: "Now" },
  { id: "ship", label: "Ship" },
];

export function StatusStepper({
  steps = DEFAULT_STEPS,
  activeIndex,
  defaultActiveIndex = 2,
  onStepClick,
  sound = false,
  className = "",
}: StatusStepperProps) {
  const reducedMotion = useReducedMotion();
  const [internalIdx, setInternalIdx] = React.useState(defaultActiveIndex);
  const current = activeIndex !== undefined ? activeIndex : internalIdx;

  const select = (idx: number) => {
    if (activeIndex === undefined) setInternalIdx(idx);
    onStepClick?.(idx);
    playTone(460 + idx * 50, sound);
  };

  const progressPct =
    steps.length > 1
      ? Math.min(100, Math.max(0, (current / (steps.length - 1)) * 100))
      : 0;

  return (
    <div className={`w-full max-w-[400px] px-2 ${className}`}>
      <div className="relative flex items-start justify-between">
        {/* Background track */}
        <div
          aria-hidden="true"
          className="absolute left-4 right-4 top-3.5 h-0.5 bg-[var(--kyn-border)]"
        />
        {/* Animated fill */}
        <div
          aria-hidden="true"
          className="absolute left-4 right-4 top-3.5 h-0.5 overflow-hidden"
        >
          <motion.div
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 260, damping: 26 }
            }
            className="h-full bg-[#3ecf8e]"
          />
        </div>

        {steps.map((step, idx) => {
          const done = idx < current;
          const active = idx === current;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => select(idx)}
              className="relative z-10 flex cursor-pointer flex-col items-center gap-1.5 border-0 bg-transparent p-0 text-center"
            >
              <motion.span
                animate={
                  reducedMotion ? undefined : { scale: active ? 1.12 : 1 }
                }
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
                  done
                    ? "border-[#3ecf8e] bg-[#3ecf8e] text-[#0a0a0a]"
                    : active
                      ? "border-[#8b7cff] bg-[var(--kyn-card)] text-[#8b7cff] ring-4 ring-[#8b7cff]/20"
                      : "border-[var(--kyn-border)] bg-[var(--kyn-card)] text-[var(--kyn-muted)]"
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
              </motion.span>
              <span
                className={`text-[11px] font-medium ${
                  active || done
                    ? "text-[var(--kyn-text)]"
                    : "text-[var(--kyn-muted)]"
                }`}
              >
                {step.label}
              </span>
              {step.detail ? (
                <span className="text-[10px] text-[var(--kyn-muted)]">
                  {step.detail}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
