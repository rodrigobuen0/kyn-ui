"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface SegmentedOption {
  id: string;
  label: string;
}

export interface SegmentedControlProps {
  options?: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  sound?: boolean;
  className?: string;
}

const DEFAULT_OPTIONS: SegmentedOption[] = [
  { id: "day", label: "Day" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
];

export function SegmentedControl({
  options = DEFAULT_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  sound = false,
  className = "",
}: SegmentedControlProps) {
  const reducedMotion = useReducedMotion();
  const groupId = React.useId();
  const [internal, setInternal] = React.useState(
    defaultValue ?? options[0]?.id ?? ""
  );
  const activeId = value !== undefined ? value : internal;

  const select = (id: string) => {
    if (value === undefined) setInternal(id);
    onValueChange?.(id);
    playTone(480, sound);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = options[(idx + 1) % options.length];
      if (next) select(next.id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = options[(idx - 1 + options.length) % options.length];
      if (prev) select(prev.id);
    }
  };

  return (
    <div
      role="radiogroup"
      className={`inline-flex rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] p-1 ${className}`}
    >
      {options.map((opt, idx) => {
        const active = opt.id === activeId;
        return (
          <button
            key={opt.id}
            role="radio"
            type="button"
            aria-checked={active}
            onClick={() => select(opt.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-transparent px-3.5 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "text-[var(--kyn-accent-fg)]"
                : "text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`seg-${groupId}`}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 30 }
                }
                className="absolute inset-0 rounded-[var(--kyn-radius-pill)] bg-[var(--kyn-accent)]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
