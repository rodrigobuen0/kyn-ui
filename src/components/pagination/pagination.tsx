"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface PaginationProps {
  totalPages?: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  sound?: boolean;
  className?: string;
}

export function Pagination({
  totalPages = 5,
  page,
  defaultPage = 1,
  onPageChange,
  sound = false,
  className = "",
}: PaginationProps) {
  const reducedMotion = useReducedMotion();
  const groupId = React.useId();
  const [internal, setInternal] = React.useState(defaultPage);
  const current = Math.min(totalPages, Math.max(1, page ?? internal));

  const goTo = (next: number) => {
    const clamped = Math.min(totalPages, Math.max(1, next));
    if (clamped === current) return;
    if (page === undefined) setInternal(clamped);
    onPageChange?.(clamped);
    playTone(480, sound);
  };

  const pages = React.useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const items: Array<number | "ellipsis-l" | "ellipsis-r"> = [1];
    if (current > 3) items.push("ellipsis-l");
    for (
      let p = Math.max(2, current - 1);
      p <= Math.min(totalPages - 1, current + 1);
      p++
    ) {
      items.push(p);
    }
    if (current < totalPages - 2) items.push("ellipsis-r");
    items.push(totalPages);
    return items;
  }, [totalPages, current]);

  return (
    <nav
      aria-label="Pagination"
      className={`inline-flex items-center gap-1 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] p-1 ${className}`}
    >
      <button
        type="button"
        disabled={current <= 1}
        aria-label="Previous page"
        onClick={() => goTo(current - 1)}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((item) => {
        if (typeof item !== "number") {
          return (
            <span
              key={item}
              className="px-1.5 text-xs text-[var(--kyn-muted)]"
            >
              …
            </span>
          );
        }
        const active = item === current;
        return (
          <button
            key={item}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => goTo(item)}
            className={`relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-xs font-medium transition-colors ${
              active
                ? "text-[var(--kyn-accent-fg)]"
                : "text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`pg-${groupId}`}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 28 }
                }
                className="absolute inset-0 rounded-full bg-[var(--kyn-accent)]"
              />
            )}
            <span className="relative z-10">{item}</span>
          </button>
        );
      })}

      <button
        type="button"
        disabled={current >= totalPages}
        aria-label="Next page"
        onClick={() => goTo(current + 1)}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
