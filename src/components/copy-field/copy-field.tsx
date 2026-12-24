"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface CopyFieldProps {
  value?: string;
  label?: string;
  copyLabel?: string;
  copiedLabel?: string;
  sound?: boolean;
  className?: string;
}

export function CopyField({
  value = "https://kyn-ui.rodrigobueno.dev",
  label,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  sound = false,
  className = "",
}: CopyFieldProps) {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      playTone(620, sound);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={`flex w-full max-w-[360px] flex-col gap-1.5 ${className}`}>
      {label ? (
        <span className="text-xs font-medium text-[var(--kyn-text)]">
          {label}
        </span>
      ) : null}

      <div className="flex items-center justify-between gap-2 rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-3 py-2">
        <input
          type="text"
          readOnly
          value={value}
          aria-label={label ?? "Copyable value"}
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 border-0 bg-transparent font-mono text-xs text-[var(--kyn-text)] focus:outline-none"
        />

        <motion.button
          type="button"
          whileTap={reducedMotion ? undefined : { scale: 0.94 }}
          onClick={handleCopy}
          aria-label={copied ? copiedLabel : copyLabel}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2.5 py-1 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1 text-emerald-400"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{copiedLabel}</span>
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1"
              >
                <Copy className="h-3.5 w-3.5 text-[var(--kyn-muted)]" />
                <span>{copyLabel}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
