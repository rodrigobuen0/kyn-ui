"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  value,
  label = "Copy",
  className = "",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : label}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-2.5 py-1 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[var(--kyn-muted)]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
