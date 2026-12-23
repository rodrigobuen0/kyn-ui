"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  /** Visual variant */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Show loading spinner and disable clicks */
  loading?: boolean;
  /** Enable subtle Web Audio feedback on click (off by default) */
  sound?: boolean;
  children?: React.ReactNode;
}

let audioCtx: AudioContext | null = null;

function playClickTone(enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const t = audioCtx.currentTime;
    osc.frequency.value = 540;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  } catch {
    // Ignore audio errors
  }
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)] border-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_rgba(0,0,0,0.28)]",
  secondary:
    "bg-[var(--kyn-control-bg)] text-[var(--kyn-text)] border-[var(--kyn-border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_16px_rgba(0,0,0,0.18)] hover:border-[var(--kyn-border-strong)]",
  ghost:
    "bg-transparent text-[var(--kyn-muted)] border-transparent hover:bg-[var(--kyn-control-bg)] hover:text-[var(--kyn-text)]",
  danger:
    "bg-[#e5484d] text-white border-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_24px_rgba(229,72,77,0.3)]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs rounded-[12px]",
  md: "h-11 px-5 text-sm rounded-[15px]",
  lg: "h-[52px] px-7 text-base rounded-[16px]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      sound = false,
      disabled = false,
      className = "",
      onClick,
      onPointerMove,
      onPointerLeave,
      type = "button",
      children,
      ...rest
    },
    ref
  ) => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const [spot, setSpot] = React.useState<{ x: number; y: number } | null>(null);
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        whileHover={
          isDisabled || prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }
        }
        whileTap={
          isDisabled || prefersReducedMotion ? undefined : { scale: 0.94, y: 1 }
        }
        transition={{ type: "spring", stiffness: 460, damping: 20, mass: 0.6 }}
        onPointerMove={(e) => {
          if (!prefersReducedMotion && !isDisabled) {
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
        onClick={(e) => {
          if (!isDisabled) playClickTone(sound);
          onClick?.(e);
        }}
        className={`relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden border font-medium transition-colors select-none disabled:cursor-not-allowed disabled:opacity-45 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
        {...rest}
      >
        {spot && (
          <span
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.22), transparent 60%)`,
            }}
            className="pointer-events-none absolute inset-0"
          />
        )}
        {loading && (
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
