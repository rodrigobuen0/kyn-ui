"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export type BadgeVariant = "neutral" | "accent" | "success" | "warning" | "danger";

export interface BadgeProps extends Omit<HTMLMotionProps<"span">, "children"> {
  /** Visual variant */
  variant?: BadgeVariant;
  children?: React.ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral:
    "border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] text-[var(--kyn-muted)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
  accent:
    "border-transparent bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
  success:
    "border-[#3ecf8e]/35 bg-[#3ecf8e]/15 text-[#3ecf8e]",
  warning:
    "border-[#f5c542]/35 bg-[#f5c542]/15 text-[#f5c542]",
  danger:
    "border-[#e5484d]/35 bg-[#e5484d]/15 text-[#e5484d]",
};

export function Badge({
  variant = "neutral",
  className = "",
  children,
  ...rest
}: BadgeProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <motion.span
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 450, damping: 20 }}
      className={`relative inline-flex items-center gap-2 overflow-hidden rounded-[var(--kyn-radius-pill)] border px-3 py-1 text-xs font-medium select-none ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
    </motion.span>
  );
}
