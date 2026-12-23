"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional field label */
  label?: string;
  /** Helper text shown below the input */
  hint?: string;
  /** Error message; highlights border and shakes when set */
  error?: string;
  /** Show a quick clear button when the input has a value */
  clearable?: boolean;
  /** Accessible label for the clear button */
  clearLabel?: string;
  /** Callback when cleared */
  onClear?: () => void;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      clearable = false,
      clearLabel = "Clear input",
      onClear,
      id,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      className = "",
      ...rest
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const prefersReducedMotion = Boolean(useReducedMotion());
    const [focused, setFocused] = React.useState(false);
    const [internalVal, setInternalVal] = React.useState(
      String(defaultValue ?? "")
    );
    const innerRef = React.useRef<HTMLInputElement | null>(null);

    const currentVal = value !== undefined ? String(value) : internalVal;
    const hasValue = currentVal.length > 0;

    const setRefs = (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    const handleClear = () => {
      if (value === undefined) {
        setInternalVal("");
        if (innerRef.current) {
          innerRef.current.value = "";
        }
      }
      onClear?.();
      innerRef.current?.focus();
    };

    return (
      <div className={`flex w-full flex-col gap-1.5 ${className}`}>
        {label && (
          <label
            htmlFor={inputId}
            className={`text-xs font-medium transition-colors ${
              focused ? "text-[var(--kyn-text)]" : "text-[var(--kyn-muted)]"
            }`}
          >
            {label}
          </label>
        )}

        <motion.div
          animate={
            error && !prefersReducedMotion
              ? { x: [0, -7, 7, -4, 4, 0] }
              : focused && !prefersReducedMotion
                ? { scale: 1.01 }
                : { scale: 1, x: 0 }
          }
          transition={
            error
              ? { duration: 0.36, ease: "easeInOut" }
              : { type: "spring", stiffness: 420, damping: 24 }
          }
          className="relative"
        >
          <input
            ref={setRefs}
            id={inputId}
            suppressHydrationWarning
            value={value !== undefined ? value : internalVal}
            aria-invalid={Boolean(error) || undefined}
            onChange={(e) => {
              if (value === undefined) setInternalVal(e.target.value);
              onChange?.(e);
            }}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            className={`h-12 w-full rounded-[15px] border-2 bg-[var(--kyn-control-bg)] px-4 text-sm text-[var(--kyn-text)] shadow-[inset_0_2px_6px_rgba(0,0,0,0.22)] placeholder:text-[var(--kyn-muted)]/60 transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
              clearable && hasValue ? "pr-10" : ""
            } ${
              error
                ? "border-[#e5484d]"
                : focused
                  ? "border-[var(--kyn-text)]"
                  : "border-[var(--kyn-border)] hover:border-[var(--kyn-border-strong)]"
            }`}
            {...rest}
          />

          {clearable && hasValue && (
            <motion.button
              type="button"
              onClick={handleClear}
              aria-label={clearLabel}
              initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.85 }}
              className="absolute top-1/2 right-2.5 grid h-6 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-0 bg-[var(--kyn-border)] text-xs text-[var(--kyn-text)] hover:bg-[var(--kyn-border-strong)]"
            >
              ×
            </motion.button>
          )}
        </motion.div>

        {error ? (
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-[#e5484d]"
          >
            {error}
          </motion.span>
        ) : hint ? (
          <span className="text-xs text-[var(--kyn-muted)]">{hint}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
