"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface PopoverProps {
  triggerLabel?: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "center" | "end";
  sound?: boolean;
  className?: string;
}

export function Popover({
  triggerLabel = "Open popover",
  title = "Workspace settings",
  description = "Configure spring stiffness and theme tokens.",
  children,
  open: controlledOpen,
  onOpenChange,
  align = "center",
  sound = false,
  className = "",
}: PopoverProps) {
  const reducedMotion = useReducedMotion();
  const [internalOpen, setInternalOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const panelId = React.useId();

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, setOpen]);

  const alignClass =
    align === "start"
      ? "left-0 origin-top-left"
      : align === "end"
        ? "right-0 origin-top-right"
        : "left-1/2 -translate-x-1/2 origin-top";

  return (
    <div ref={rootRef} className={`relative inline-flex ${className}`}>
      <motion.button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        onClick={() => {
          const next = !isOpen;
          playTone(next ? 480 : 360, sound);
          setOpen(next);
        }}
        className="cursor-pointer rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-4 py-2 text-sm font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)]"
      >
        {triggerLabel}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            role="dialog"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.95 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -4, scale: 0.96 }
            }
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className={`absolute top-full z-40 mt-2.5 w-72 rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-4 shadow-[var(--kyn-shadow-card)] ${alignClass}`}
          >
            {title ? (
              <h4 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                {title}
              </h4>
            ) : null}
            {description ? (
              <p className="m-0 mt-1 text-xs leading-relaxed text-[var(--kyn-muted)]">
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-3">{children}</div> : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
