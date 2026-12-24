"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface FilterChipItem {
  id: string;
  label: string;
  count?: number;
}

export interface FilterChipsProps {
  items?: FilterChipItem[];
  selected?: string[];
  defaultSelected?: string[];
  multiple?: boolean;
  onChange?: (selected: string[]) => void;
  sound?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: FilterChipItem[] = [
  { id: "active", label: "Active", count: 12 },
  { id: "pending", label: "Pending", count: 4 },
  { id: "archived", label: "Archived", count: 8 },
  { id: "flagged", label: "Flagged", count: 2 },
];

export function FilterChips({
  items = DEFAULT_ITEMS,
  selected,
  defaultSelected = ["active"],
  multiple = true,
  onChange,
  sound = false,
  className = "",
}: FilterChipsProps) {
  const reducedMotion = useReducedMotion();
  const [internal, setInternal] = React.useState<string[]>(defaultSelected);
  const current = selected !== undefined ? selected : internal;

  const toggle = (id: string) => {
    let next: string[];
    if (multiple) {
      next = current.includes(id)
        ? current.filter((x) => x !== id)
        : [...current, id];
    } else {
      next = current.includes(id) ? [] : [id];
    }
    if (selected === undefined) setInternal(next);
    onChange?.(next);
    playTone(next.includes(id) ? 520 : 380, sound);
  };

  return (
    <div
      role="group"
      aria-label="Filters"
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
      {items.map((item) => {
        const active = current.includes(item.id);
        return (
          <motion.button
            key={item.id}
            type="button"
            aria-pressed={active}
            layout={!reducedMotion}
            whileTap={reducedMotion ? undefined : { scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            onClick={() => toggle(item.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-pill)] border px-3 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "border-transparent bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                : "border-[var(--kyn-border)] bg-[var(--kyn-card)] text-[var(--kyn-muted)] hover:border-[var(--kyn-border-strong)] hover:text-[var(--kyn-text)]"
            }`}
          >
            <AnimatePresence initial={false}>
              {active && (
                <motion.span
                  initial={reducedMotion ? false : { width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex overflow-hidden"
                >
                  <Check className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="opacity-65">{item.count}</span>
            ) : null}
          </motion.button>
        );
      })}
    </div>
  );
}
