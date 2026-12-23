"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, error, id, className = "", onFocus, onBlur, ...rest }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const prefersReducedMotion = Boolean(useReducedMotion());
    const [focused, setFocused] = React.useState(false);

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
        >
          <textarea
            ref={ref}
            id={inputId}
            suppressHydrationWarning
            aria-invalid={Boolean(error) || undefined}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            className={`min-h-[96px] w-full resize-y rounded-[15px] border-2 bg-[var(--kyn-control-bg)] px-4 py-3 text-sm text-[var(--kyn-text)] shadow-[inset_0_2px_6px_rgba(0,0,0,0.22)] placeholder:text-[var(--kyn-muted)]/60 transition-colors outline-none ${
              error
                ? "border-[#e5484d]"
                : focused
                  ? "border-[var(--kyn-text)]"
                  : "border-[var(--kyn-border)] hover:border-[var(--kyn-border-strong)]"
            }`}
            {...rest}
          />
        </motion.div>
        {error ? (
          <span className="text-xs text-[#e5484d]">{error}</span>
        ) : hint ? (
          <span className="text-xs text-[var(--kyn-muted)]">{hint}</span>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
