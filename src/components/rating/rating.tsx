"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface RatingProps {
  value?: number;
  defaultValue?: number;
  max?: number;
  onChange?: (value: number) => void;
  label?: string;
  sound?: boolean;
  className?: string;
}

export function Rating({
  value,
  defaultValue = 4,
  max = 5,
  onChange,
  label = "Rate experience",
  sound = false,
  className = "",
}: RatingProps) {
  const reducedMotion = useReducedMotion();
  const [internal, setInternal] = React.useState(defaultValue);
  const [hoverVal, setHoverVal] = React.useState<number | null>(null);
  const current = value !== undefined ? value : internal;
  const active = hoverVal ?? current;

  const select = (next: number) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
    playTone(380 + next * 65, sound);
  };

  return (
    <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
      {label ? (
        <span className="text-xs font-medium text-[var(--kyn-muted)]">
          {label}
        </span>
      ) : null}

      <div
        role="radiogroup"
        aria-label={label}
        onMouseLeave={() => setHoverVal(null)}
        className="inline-flex items-center gap-1"
      >
        {Array.from({ length: max }, (_, i) => {
          const starVal = i + 1;
          const filled = starVal <= active;
          return (
            <motion.button
              key={starVal}
              role="radio"
              type="button"
              aria-checked={current === starVal}
              aria-label={`${starVal} of ${max}`}
              onMouseEnter={() => setHoverVal(starVal)}
              onClick={() => select(starVal)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                  e.preventDefault();
                  select(Math.min(max, current + 1));
                } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                  e.preventDefault();
                  select(Math.max(1, current - 1));
                }
              }}
              whileHover={reducedMotion ? undefined : { scale: 1.18 }}
              whileTap={reducedMotion ? undefined : { scale: 0.9 }}
              transition={{ type: "spring", stiffness: 450, damping: 20 }}
              className="cursor-pointer border-0 bg-transparent p-1 focus:outline-none"
            >
              <Star
                className={`h-6 w-6 transition-colors ${
                  filled
                    ? "fill-[#f5c542] text-[#f5c542]"
                    : "fill-transparent text-[var(--kyn-muted)]/50"
                }`}
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
