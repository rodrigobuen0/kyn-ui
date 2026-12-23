"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function RadioGroup({
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  ariaLabel = "Radio options",
  className = "",
}: RadioGroupProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalVal, setInternalVal] = React.useState(
    defaultValue ?? options[0]?.value ?? ""
  );
  const selected = controlledValue ?? internalVal;

  const select = (val: string) => {
    if (controlledValue === undefined) setInternalVal(val);
    onValueChange?.(val);
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`flex w-full max-w-[320px] flex-col gap-2 ${className}`}
    >
      {options.map((opt) => {
        const checked = opt.value === selected;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => select(opt.value)}
            className={`flex w-full cursor-pointer items-start gap-3 rounded-[14px] border px-3.5 py-2.5 text-left transition-colors ${
              checked
                ? "border-[var(--kyn-text)] bg-[var(--kyn-control-bg)]"
                : "border-[var(--kyn-border)] bg-transparent hover:border-[var(--kyn-border-strong)]"
            }`}
          >
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-[var(--kyn-border-strong)] bg-[var(--kyn-card)]">
              <motion.span
                initial={false}
                animate={{ scale: checked ? 1 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 500, damping: 22 }
                }
                className="h-2.5 w-2.5 rounded-full bg-[var(--kyn-accent)]"
              />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-[var(--kyn-text)]">
                {opt.label}
              </span>
              {opt.description && (
                <span className="text-xs text-[var(--kyn-muted)]">
                  {opt.description}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
