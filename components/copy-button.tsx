"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

export function CopyButton({
  value,
  label,
  className = "",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];
  const [copied, setCopied] = React.useState(false);
  const displayLabel = label ?? t.copyLabel;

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
      aria-label={copied ? t.copiedLabel : displayLabel}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-2.5 py-1 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span>{t.copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[var(--kyn-muted)]" />
          <span>{displayLabel}</span>
        </>
      )}
    </button>
  );
}
