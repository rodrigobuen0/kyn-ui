"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  /** Padding size */
  padding?: "sm" | "md" | "lg";
  /** Subtle spring hover lift and cursor spotlight */
  interactive?: boolean;
  children?: React.ReactNode;
}

const PADDING_CLASSES = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  padding = "md",
  interactive = false,
  className = "",
  onPointerMove,
  onPointerLeave,
  children,
  ...rest
}: CardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [spot, setSpot] = React.useState<{ x: number; y: number } | null>(null);

  return (
    <motion.div
      whileHover={
        interactive && !prefersReducedMotion
          ? { y: -4, scale: 1.015 }
          : undefined
      }
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      onPointerMove={(e) => {
        if (interactive && !prefersReducedMotion) {
          const rect = e.currentTarget.getBoundingClientRect();
          setSpot({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        }
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        setSpot(null);
        onPointerLeave?.(e);
      }}
      className={`relative isolate overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] shadow-[var(--kyn-shadow-card)] transition-colors ${
        interactive ? "hover:border-[var(--kyn-border-strong)]" : ""
      } ${PADDING_CLASSES[padding]} ${className}`}
      {...rest}
    >
      {interactive && spot && (
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.08), transparent 55%)`,
          }}
          className="pointer-events-none absolute inset-0 -z-10"
        />
      )}
      {children}
    </motion.div>
  );
}

export function CardHeader({
  className = "",
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`mb-3 flex items-center justify-between gap-3 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  className = "",
  children,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`m-0 text-[15px] font-semibold tracking-tight text-[var(--kyn-text)] ${className}`}
      {...rest}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className = "",
  children,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`m-0 text-sm text-[var(--kyn-muted)] ${className}`} {...rest}>
      {children}
    </p>
  );
}
