"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface OrbitMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onSelect?: () => void;
}

export interface OrbitMenuProps {
  items?: OrbitMenuItem[];
  triggerLabel?: string;
  radius?: number;
  sound?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: OrbitMenuItem[] = [
  { id: "new", label: "New", icon: "N" },
  { id: "share", label: "Share", icon: "S" },
  { id: "edit", label: "Edit", icon: "E" },
  { id: "save", label: "Save", icon: "V" },
];

export function OrbitMenu({
  items = DEFAULT_ITEMS,
  triggerLabel = "Toggle quick actions",
  radius = 74,
  sound = false,
  className = "",
}: OrbitMenuProps) {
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

  const count = items.length;

  return (
    <div
      ref={rootRef}
      className={`relative inline-flex h-[180px] w-[180px] items-center justify-center ${className}`}
    >
      <AnimatePresence>
        {open &&
          items.map((item, idx) => {
            // Spread items in an upper arc (-165deg to -15deg)
            const startAngle = -Math.PI * 0.92;
            const endAngle = -Math.PI * 0.08;
            const angle =
              count === 1
                ? -Math.PI / 2
                : startAngle + ((endAngle - startAngle) * idx) / (count - 1);
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <motion.button
                key={item.id}
                type="button"
                title={item.label}
                aria-label={item.label}
                initial={
                  reducedMotion
                    ? { opacity: 0, x, y }
                    : { opacity: 0, x: 0, y: 0, scale: 0.4 }
                }
                animate={{ opacity: 1, x, y, scale: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 0, y: 0, scale: 0.4 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0.1 }
                    : {
                        type: "spring",
                        stiffness: 380,
                        damping: 22,
                        delay: idx * 0.035,
                      }
                }
                whileHover={reducedMotion ? undefined : { scale: 1.1 }}
                whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                onClick={() => {
                  playTone(540 + idx * 50, sound);
                  item.onSelect?.();
                  setOpen(false);
                }}
                className="absolute flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-card)] text-xs font-semibold text-[var(--kyn-text)] shadow-[var(--kyn-shadow-card)] transition-colors hover:border-[var(--kyn-border-strong)]"
              >
                {item.icon ?? item.label.slice(0, 1)}
              </motion.button>
            );
          })}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-expanded={open}
        aria-label={triggerLabel}
        whileTap={reducedMotion ? undefined : { scale: 0.92 }}
        onClick={() => {
          const next = !open;
          playTone(next ? 500 : 360, sound);
          setOpen(next);
        }}
        className="relative z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)] shadow-[var(--kyn-shadow-card)]"
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 420, damping: 24 }
          }
          className="inline-flex"
        >
          <Plus className="h-5 w-5" />
        </motion.span>
      </motion.button>
    </div>
  );
}
