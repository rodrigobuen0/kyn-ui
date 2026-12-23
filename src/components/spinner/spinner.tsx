"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-2",
  lg: "h-9 w-9 border-[3px]",
};

export function Spinner({
  size = "md",
  label = "Loading",
  className = "",
}: SpinnerProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-block rounded-full border-[var(--kyn-border-strong)] border-t-[var(--kyn-text)] ${
        prefersReducedMotion ? "" : "animate-spin"
      } ${SIZE_MAP[size]} ${className}`}
    />
  );
}
