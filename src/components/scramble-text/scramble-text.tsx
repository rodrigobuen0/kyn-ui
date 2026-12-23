"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface ScrambleTextProps {
  /** Target phrase to reveal */
  text: string;
  /** Character set used while scrambling */
  charset?: string;
  /** Reveal speed in ms per frame */
  speed?: number;
  /** Re-trigger scramble on hover or click */
  triggerOnHover?: boolean;
  /** Enable subtle Web Audio feedback on completion (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%";

export function ScrambleText({
  text,
  charset = DEFAULT_CHARSET,
  speed = 32,
  triggerOnHover = true,
  className = "",
}: ScrambleTextProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [display, setDisplay] = React.useState(text);
  const timerRef = React.useRef<number | null>(null);

  const scramble = React.useCallback(() => {
    if (prefersReducedMotion) {
      setDisplay(text);
      return;
    }
    if (timerRef.current !== null) window.clearInterval(timerRef.current);

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < iteration) return text[idx];
            return charset[Math.floor(Math.random() * charset.length)];
          })
          .join("")
      );
      iteration += 0.45;
      if (iteration >= text.length) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, speed);
  }, [charset, prefersReducedMotion, speed, text]);

  React.useEffect(() => {
    scramble();
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [scramble]);

  return (
    <button
      type="button"
      onClick={scramble}
      onPointerEnter={triggerOnHover ? scramble : undefined}
      className={`cursor-pointer border-0 bg-transparent p-0 font-mono text-lg font-semibold tracking-tight text-[var(--kyn-text)] ${className}`}
    >
      {display}
    </button>
  );
}
