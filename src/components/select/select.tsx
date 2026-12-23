"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  sound?: boolean;
  className?: string;
}

export function Select({
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select an option",
  className = "",
}: SelectProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalVal, setInternalVal] = React.useState(
    defaultValue ?? options[0]?.value ?? ""
  );
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  const selectedValue = controlledValue ?? internalVal;
  const selectedOption = options.find((o) => o.value === selectedValue);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (val: string) => {
    if (controlledValue === undefined) setInternalVal(val);
    onValueChange?.(val);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className={`relative flex w-full flex-col gap-1.5 ${className}`}>
      {label && (
        <span className="text-xs font-medium text-[var(--kyn-muted)]">
          {label}
        </span>
      )}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-[14px] border-2 border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-4 text-left text-sm text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)]"
      >
        <span className={selectedOption ? "" : "text-[var(--kyn-muted)]"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 400, damping: 24 }
          }
          className="text-xs text-[var(--kyn-muted)]"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }
            }
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="absolute top-full right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-[14px] border border-[var(--kyn-border-strong)] bg-[var(--kyn-card)] p-1.5 shadow-xl"
          >
            {options.map((opt) => {
              const active = opt.value === selectedValue;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => choose(opt.value)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-[10px] border-0 px-3 py-2 text-left text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                      : "bg-transparent text-[var(--kyn-text)] hover:bg-[var(--kyn-control-bg)]"
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && <span aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
