"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ScrollRevealProps {
  /** Content to reveal when entering the viewport */
  children: React.ReactNode;
  /** Vertical offset in pixels before reveal */
  offsetY?: number;
  /** Stagger delay in seconds */
  delay?: number;
  /** Trigger only once */
  once?: boolean;
  /** Optional extra className */
  className?: string;
}

export function ScrollReveal({
  children,
  offsetY = 20,
  delay = 0,
  once = true,
  className = "",
}: ScrollRevealProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: offsetY, scale: 0.98 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.25 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 280,
              damping: 26,
              delay,
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
