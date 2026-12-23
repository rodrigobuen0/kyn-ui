"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface SkeletonLoaderProps {
  /** Whether the real content has finished loading */
  loaded: boolean;
  /** Real content to morph into */
  children: React.ReactNode;
  /** Accessible loading label */
  loadingLabel?: string;
  /** Optional extra className */
  className?: string;
}

export function SkeletonLoader({
  loaded,
  children,
  loadingLabel = "Loading content",
  className = "",
}: SkeletonLoaderProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!loaded ? (
          <motion.div
            key="skeleton"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            aria-busy="true"
            aria-label={loadingLabel}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={`h-10 w-10 rounded-full bg-[var(--kyn-control-bg)] ${
                  prefersReducedMotion ? "" : "animate-pulse"
                }`}
              />
              <div className="flex flex-1 flex-col gap-2">
                <div
                  className={`h-3.5 w-2/3 rounded-full bg-[var(--kyn-control-bg)] ${
                    prefersReducedMotion ? "" : "animate-pulse"
                  }`}
                />
                <div
                  className={`h-2.5 w-1/3 rounded-full bg-[var(--kyn-control-bg)] ${
                    prefersReducedMotion ? "" : "animate-pulse"
                  }`}
                />
              </div>
            </div>
            <div
              className={`h-3 w-full rounded-full bg-[var(--kyn-control-bg)] ${
                prefersReducedMotion ? "" : "animate-pulse"
              }`}
            />
            <div
              className={`h-3 w-4/5 rounded-full bg-[var(--kyn-control-bg)] ${
                prefersReducedMotion ? "" : "animate-pulse"
              }`}
            />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 6, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
