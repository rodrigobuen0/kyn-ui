"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface SideDrawerProps {
  triggerLabel?: string;
  title?: string;
  description?: string;
  side?: "left" | "right";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
  sound?: boolean;
  className?: string;
}

export function SideDrawer({
  triggerLabel = "Open side drawer",
  title = "Inspector panel",
  description = "Review properties, tokens, and live state.",
  side = "right",
  open: controlledOpen,
  onOpenChange,
  children,
  sound = false,
  className = "",
}: SideDrawerProps) {
  const reducedMotion = useReducedMotion();
  const [internalOpen, setInternalOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
      if (!next) {
        window.setTimeout(() => triggerRef.current?.focus(), 0);
      }
    },
    [controlledOpen, onOpenChange]
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, setOpen]);

  const offscreenX = side === "right" ? "100%" : "-100%";

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
        onClick={() => {
          playTone(480, sound);
          setOpen(true);
        }}
        className={`cursor-pointer rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-4 py-2 text-sm font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)] ${className}`}
      >
        {triggerLabel}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                playTone(360, sound);
                setOpen(false);
              }}
              className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={title}
              initial={reducedMotion ? { opacity: 0 } : { x: offscreenX }}
              animate={{ x: 0, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { x: offscreenX }}
              transition={
                reducedMotion
                  ? { duration: 0.12 }
                  : { type: "spring", stiffness: 360, damping: 32 }
              }
              className={`fixed top-0 bottom-0 z-10 flex w-full max-w-sm flex-col gap-4 border-[var(--kyn-border)] bg-[var(--kyn-card)] p-6 shadow-2xl ${
                side === "right" ? "right-0 border-l" : "left-0 border-r"
              }`}
            >
              <div className="flex items-start justify-between gap-3 border-b border-[var(--kyn-border)] pb-4">
                <div>
                  <h3 className="m-0 text-base font-semibold text-[var(--kyn-text)]">
                    {title}
                  </h3>
                  {description ? (
                    <p className="m-0 mt-1 text-xs text-[var(--kyn-muted)]">
                      {description}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  aria-label="Close drawer"
                  onClick={() => {
                    playTone(360, sound);
                    setOpen(false);
                  }}
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-surface)] text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto text-xs leading-relaxed text-[var(--kyn-muted)]">
                {children ?? (
                  <p className="m-0">
                    Press Escape or click outside to close this side drawer.
                  </p>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
