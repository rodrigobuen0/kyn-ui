"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface SplitButtonAction {
  id: string;
  label: string;
  description?: string;
  danger?: boolean;
  onSelect?: () => void;
}

export interface SplitButtonProps {
  label?: string;
  onClick?: () => void;
  actions?: SplitButtonAction[];
  variant?: "primary" | "secondary";
  sound?: boolean;
  className?: string;
}

const DEFAULT_ACTIONS: SplitButtonAction[] = [
  { id: "draft", label: "Save as draft", description: "Keep unpublished" },
  { id: "schedule", label: "Schedule release", description: "Pick date & time" },
  { id: "archive", label: "Archive", danger: true },
];

export function SplitButton({
  label = "Publish",
  onClick,
  actions = DEFAULT_ACTIONS,
  variant = "primary",
  sound = false,
  className = "",
}: SplitButtonProps) {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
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
  }, [open]);

  const baseTone =
    variant === "primary"
      ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)] border-transparent"
      : "bg-[var(--kyn-card)] text-[var(--kyn-text)] border-[var(--kyn-border)] hover:border-[var(--kyn-border-strong)]";

  const dividerTone =
    variant === "primary"
      ? "border-l border-black/15"
      : "border-l border-[var(--kyn-border)]";

  return (
    <div ref={rootRef} className={`relative inline-flex ${className}`}>
      <motion.div
        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className={`inline-flex overflow-hidden rounded-[var(--kyn-radius-pill)] border ${baseTone}`}
      >
        <button
          type="button"
          onClick={() => {
            playTone(500, sound);
            onClick?.();
          }}
          className="cursor-pointer border-0 bg-transparent px-4 py-2 text-sm font-medium text-inherit transition-opacity hover:opacity-90"
        >
          {label}
        </button>

        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="More actions"
          onClick={() => {
            playTone(open ? 360 : 440, sound);
            setOpen((v) => !v);
          }}
          className={`inline-flex cursor-pointer items-center justify-center border-0 bg-transparent px-2.5 py-2 text-inherit transition-opacity hover:opacity-90 ${dividerTone}`}
        >
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="inline-flex"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.96 }
            }
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="absolute right-0 top-full z-40 mt-2 w-56 origin-top-right rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-1.5 shadow-[var(--kyn-shadow-card)]"
          >
            {actions.map((action) => (
              <button
                key={action.id}
                role="menuitem"
                type="button"
                onClick={() => {
                  playTone(480, sound);
                  action.onSelect?.();
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer flex-col rounded-[var(--kyn-radius-sm)] border-0 bg-transparent px-3 py-2 text-left transition-colors hover:bg-[var(--kyn-surface)] ${
                  action.danger ? "text-rose-400" : "text-[var(--kyn-text)]"
                }`}
              >
                <span className="text-xs font-medium">{action.label}</span>
                {action.description ? (
                  <span className="text-[11px] text-[var(--kyn-muted)]">
                    {action.description}
                  </span>
                ) : null}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
