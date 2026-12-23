"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface PasswordStrengthProps {
  /** Controlled password value */
  value?: string;
  /** Callback when password changes */
  onValueChange?: (value: string) => void;
  /** Card title */
  title?: string;
  /** Input placeholder */
  placeholder?: string;
  /** Minimum character length requirement */
  minLength?: number;
  /** Optional extra className */
  className?: string;
}

export function PasswordStrength({
  value: controlledValue,
  onValueChange,
  title = "Create password",
  placeholder = "Type a password...",
  minLength = 8,
  className = "",
}: PasswordStrengthProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalVal, setInternalVal] = React.useState("");
  const [visible, setVisible] = React.useState(false);

  const val = controlledValue ?? internalVal;

  const rules = [
    { id: "len", label: `At least ${minLength} characters`, met: val.length >= minLength },
    { id: "upper", label: "One uppercase letter", met: /[A-Z]/.test(val) },
    { id: "num", label: "One number", met: /\d/.test(val) },
    { id: "sym", label: "One symbol", met: /[^A-Za-z0-9]/.test(val) },
  ];

  const score = rules.filter((r) => r.met).length;
  const barColor =
    score <= 1 ? "#e5484d" : score === 2 ? "#f5c542" : score === 3 ? "#5fb4ff" : "#3ecf8e";
  const label =
    val.length === 0
      ? "Enter password"
      : score <= 1
        ? "Weak"
        : score === 2
          ? "Fair"
          : score === 3
            ? "Good"
            : "Strong";

  return (
    <div
      className={`w-full max-w-[380px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
        <span className="text-xs font-medium text-[var(--kyn-muted)]">
          {label}
        </span>
      </div>

      <div className="relative flex items-center">
        <input
          type={visible ? "text" : "password"}
          suppressHydrationWarning
          name="kyn-password-demo"
          autoComplete="new-password"
          value={val}
          onChange={(e) => {
            if (controlledValue === undefined) setInternalVal(e.target.value);
            onValueChange?.(e.target.value);
          }}
          placeholder={placeholder}
          aria-label={title}
          className="h-11 w-full rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] pr-14 pl-3.5 text-sm text-[var(--kyn-text)] outline-none focus:border-[var(--kyn-border-strong)]"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-2.5 cursor-pointer rounded-[8px] border-0 bg-transparent px-2 py-1 text-xs font-medium text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((idx) => {
          const filled = idx < score;
          return (
            <div
              key={idx}
              className="h-1.5 overflow-hidden rounded-full bg-[var(--kyn-control-bg)]"
            >
              <motion.div
                initial={false}
                animate={{
                  scaleX: filled ? 1 : 0,
                  backgroundColor: filled ? barColor : "transparent",
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 360, damping: 24 }
                }
                className="h-full origin-left rounded-full"
              />
            </div>
          );
        })}
      </div>

      <ul className="m-0 mt-3.5 flex list-none flex-col gap-1.5 p-0 text-xs">
        {rules.map((r) => (
          <li
            key={r.id}
            className={`flex items-center gap-2 transition-colors ${
              r.met ? "text-[var(--kyn-text)]" : "text-[var(--kyn-muted)]"
            }`}
          >
            <span
              className={`grid h-4 w-4 place-items-center rounded-full text-[10px] font-bold transition-colors ${
                r.met
                  ? "bg-[#3ecf8e] text-[#0a0a0a]"
                  : "border border-[var(--kyn-border-strong)] text-transparent"
              }`}
            >
              ✓
            </span>
            <span>{r.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
