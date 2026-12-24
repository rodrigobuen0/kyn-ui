"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface ColorSwatchPickerProps {
  colors?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  label?: string;
  allowCustom?: boolean;
  sound?: boolean;
  className?: string;
}

const DEFAULT_COLORS = [
  "#8b7cff",
  "#3ecf8e",
  "#5fb4ff",
  "#f5c542",
  "#ff6b4a",
  "#e879f9",
];

export function ColorSwatchPicker({
  colors = DEFAULT_COLORS,
  value,
  defaultValue = "#8b7cff",
  onChange,
  label = "Accent color",
  allowCustom = true,
  sound = false,
  className = "",
}: ColorSwatchPickerProps) {
  const reducedMotion = useReducedMotion();
  const groupId = React.useId();
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value !== undefined ? value : internal;

  const select = (hex: string) => {
    if (value === undefined) setInternal(hex);
    onChange?.(hex);
    playTone(520, sound);
  };

  return (
    <div className={`inline-flex flex-col gap-2.5 ${className}`}>
      {label ? (
        <span className="text-xs font-medium text-[var(--kyn-text)]">
          {label}
        </span>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label={label} className="flex items-center gap-2">
          {colors.map((hex) => {
            const active = hex.toLowerCase() === current.toLowerCase();
            return (
              <motion.button
                key={hex}
                role="radio"
                type="button"
                aria-checked={active}
                aria-label={hex}
                whileHover={reducedMotion ? undefined : { scale: 1.12 }}
                whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                onClick={() => select(hex)}
                className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0"
              >
                {active && (
                  <motion.span
                    layoutId={`swatch-${groupId}`}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 28 }
                    }
                    className="absolute inset-0 rounded-full ring-2 ring-[var(--kyn-text)] ring-offset-2 ring-offset-[var(--kyn-surface)]"
                  />
                )}
                <span
                  style={{ backgroundColor: hex }}
                  className="h-6 w-6 rounded-full border border-black/15"
                />
              </motion.button>
            );
          })}
        </div>

        {allowCustom ? (
          <input
            type="text"
            value={current}
            aria-label="Hex color"
            onChange={(e) => select(e.target.value)}
            className="h-7 w-20 rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-2 font-mono text-xs text-[var(--kyn-text)] focus:border-[var(--kyn-border-strong)] focus:outline-none"
          />
        ) : null}
      </div>
    </div>
  );
}
