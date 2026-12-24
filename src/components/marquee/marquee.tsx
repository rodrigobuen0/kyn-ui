"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface MarqueeItem {
  id: string;
  label: string;
  meta?: string;
}

export interface MarqueeProps {
  items?: MarqueeItem[];
  children?: React.ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: MarqueeItem[] = [
  { id: "m1", label: "Spring Physics", meta: "Motion" },
  { id: "m2", label: "Dark & Light", meta: "--kyn-*" },
  { id: "m3", label: "Web Audio", meta: "Opt-in" },
  { id: "m4", label: "Keyboard Ready", meta: "A11y" },
  { id: "m5", label: "Zero Preflight", meta: "Safe CSS" },
];

export function Marquee({
  items = DEFAULT_ITEMS,
  children,
  speed = 20,
  pauseOnHover = true,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = React.useState(false);

  const renderTrack = (keyPrefix: string) =>
    children ? (
      <div className="flex shrink-0 items-center gap-3 pr-3">{children}</div>
    ) : (
      <div className="flex shrink-0 items-center gap-3 pr-3">
        {items.map((item) => (
          <div
            key={`${keyPrefix}-${item.id}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-3.5 py-2 text-xs font-medium text-[var(--kyn-text)]"
          >
            <span>{item.label}</span>
            {item.meta ? (
              <span className="text-[11px] text-[var(--kyn-muted)]">
                {item.meta}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    );

  return (
    <div
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      onFocusCapture={() => pauseOnHover && setPaused(true)}
      onBlurCapture={() => pauseOnHover && setPaused(false)}
      className={`relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      <style>{`
        @keyframes kyn-marquee-scroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div
        className="flex w-max"
        style={
          reducedMotion
            ? undefined
            : {
                animation: `kyn-marquee-scroll ${speed}s linear infinite`,
                animationDirection: reverse ? "reverse" : "normal",
                animationPlayState: paused ? "paused" : "running",
              }
        }
      >
        {renderTrack("a")}
        {!reducedMotion ? renderTrack("b") : null}
      </div>
    </div>
  );
}
