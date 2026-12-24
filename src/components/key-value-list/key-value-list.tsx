"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface KeyValueItem {
  id: string;
  label: string;
  value: string;
  copyable?: boolean;
}

export interface KeyValueListProps {
  title?: string;
  items?: KeyValueItem[];
  sound?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: KeyValueItem[] = [
  { id: "env", label: "Environment", value: "Production" },
  { id: "region", label: "Region", value: "gru1 (São Paulo)" },
  { id: "key", label: "Project ID", value: "kyn_prod_84f2a9", copyable: true },
  { id: "ver", label: "Version", value: "v0.1.2" },
];

export function KeyValueList({
  title = "Deployment details",
  items = DEFAULT_ITEMS,
  sound = false,
  className = "",
}: KeyValueListProps) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleCopy = async (item: KeyValueItem) => {
    try {
      await navigator.clipboard.writeText(item.value);
      setCopiedId(item.id);
      playTone(600, sound);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div
      className={`w-full max-w-[380px] overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {title ? (
        <div className="border-b border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-4 py-2.5">
          <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--kyn-muted)]">
            {title}
          </h3>
        </div>
      ) : null}

      <dl className="m-0 divide-y divide-[var(--kyn-border)]">
        {items.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
            >
              <dt className="text-[var(--kyn-muted)]">{item.label}</dt>
              <dd className="m-0 flex items-center gap-1.5 font-mono font-medium text-[var(--kyn-text)]">
                <span>{item.value}</span>
                {item.copyable ? (
                  <button
                    type="button"
                    aria-label={`Copy ${item.label}`}
                    onClick={() => handleCopy(item)}
                    className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)]"
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                ) : null}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
