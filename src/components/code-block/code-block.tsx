"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface CodeBlockTab {
  id: string;
  label: string;
  code: string;
}

export interface CodeBlockProps {
  tabs?: CodeBlockTab[];
  code?: string;
  title?: string;
  showLineNumbers?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  sound?: boolean;
  className?: string;
}

const DEFAULT_TABS: CodeBlockTab[] = [
  { id: "npm", label: "npm", code: "npm install kyn-ui motion" },
  { id: "pnpm", label: "pnpm", code: "pnpm add kyn-ui motion" },
  { id: "bun", label: "bun", code: "bun add kyn-ui motion" },
];

export function CodeBlock({
  tabs,
  code,
  title,
  showLineNumbers = false,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  sound = false,
  className = "",
}: CodeBlockProps) {
  const reducedMotion = useReducedMotion();
  const layoutGroupId = React.useId();
  const items = React.useMemo(() => {
    if (tabs && tabs.length > 0) return tabs;
    if (code !== undefined) return [{ id: "code", label: title ?? "Code", code }];
    return DEFAULT_TABS;
  }, [tabs, code, title]);

  const [activeId, setActiveId] = React.useState(items[0]?.id ?? "");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!items.some((t) => t.id === activeId)) {
      setActiveId(items[0]?.id ?? "");
    }
  }, [items, activeId]);

  const activeTab = items.find((t) => t.id === activeId) ?? items[0];
  const lines = (activeTab?.code ?? "").split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab?.code ?? "");
      setCopied(true);
      playTone(620, sound);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`w-full max-w-[440px] overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-3 py-2">
        <div className="flex items-center gap-1" role="tablist">
          {items.map((tab) => {
            const active = tab.id === activeTab?.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveId(tab.id);
                  playTone(440, sound);
                }}
                className={`relative cursor-pointer rounded-[var(--kyn-radius-sm)] border-0 bg-transparent px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "text-[var(--kyn-accent-fg)]"
                    : "text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`code-tab-${layoutGroupId}`}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 30 }
                    }
                    className="absolute inset-0 rounded-[var(--kyn-radius-sm)] bg-[var(--kyn-accent)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? copiedLabel : copyLabel}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2.5 py-1 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--kyn-muted)]" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4">
        <pre className="m-0 font-mono text-xs leading-relaxed text-[var(--kyn-text)]">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              {showLineNumbers ? (
                <span className="select-none text-[var(--kyn-muted)]/60">
                  {i + 1}
                </span>
              ) : null}
              <span>{line}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
