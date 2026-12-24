"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Inbox } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  sound?: boolean;
  className?: string;
}

export function EmptyState({
  title = "No items yet",
  description = "Create your first item to start tracking activity here.",
  actionLabel = "Create item",
  onAction,
  icon,
  sound = false,
  className = "",
}: EmptyStateProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`flex w-full max-w-[360px] flex-col items-center justify-center gap-3 rounded-[var(--kyn-radius-lg)] border border-dashed border-[var(--kyn-border-strong)] bg-[var(--kyn-surface)] px-6 py-8 text-center ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-card)] text-[var(--kyn-muted)]">
        {icon ?? <Inbox className="h-5 w-5" />}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
          {title}
        </h3>
        {description ? (
          <p className="m-0 max-w-[260px] text-xs leading-relaxed text-[var(--kyn-muted)]">
            {description}
          </p>
        ) : null}
      </div>

      {actionLabel ? (
        <motion.button
          type="button"
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          onClick={() => {
            playTone(500, sound);
            onAction?.();
          }}
          className="mt-1 cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-[var(--kyn-accent)] px-4 py-1.5 text-xs font-medium text-[var(--kyn-accent-fg)] transition-opacity hover:opacity-90"
        >
          {actionLabel}
        </motion.button>
      ) : null}
    </motion.div>
  );
}
