"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface LiquidSwitchProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state when uncontrolled */
  defaultChecked?: boolean;
  /** Callback when state changes */
  onCheckedChange?: (checked: boolean) => void;
  /** Active track color */
  activeColor?: string;
  /** Accessible label */
  ariaLabel?: string;
  /** Disable interaction */
  disabled?: boolean;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playSwitchTone(checked: boolean, enabled: boolean) {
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
    osc.frequency.value = checked ? 700 : 400;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function LiquidSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  activeColor = "#3ecf8e",
  ariaLabel = "Toggle switch",
  disabled = false,
  sound = false,
  className = "",
}: LiquidSwitchProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const [isPressed, setIsPressed] = React.useState(false);
  const isChecked = controlledChecked ?? internalChecked;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) {
      setInternalChecked(next);
    }
    playSwitchTone(next, sound);
    onCheckedChange?.(next);
  };

  const thumbWidth = isPressed && !prefersReducedMotion ? 44 : 32;
  const thumbLeft = isChecked
    ? isPressed && !prefersReducedMotion
      ? 27
      : 39
    : 5;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={toggle}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      style={{
        backgroundColor: isChecked ? activeColor : "var(--kyn-border-strong)",
      }}
      className={`relative h-[42px] w-[76px] shrink-0 cursor-pointer rounded-full border-0 p-0 transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          left: thumbLeft,
          width: thumbWidth,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 420, damping: 24, mass: 0.7 }
        }
        className="absolute top-[5px] block h-[32px] rounded-full bg-white shadow-sm"
      />
    </button>
  );
}
