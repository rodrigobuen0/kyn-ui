"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export interface SpotlightCardProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  spotlightColor?: string;
  children?: React.ReactNode;
  className?: string;
}

export function SpotlightCard({
  eyebrow = "Interactive",
  title = "Spotlight Surface",
  description = "Move your pointer across this card to reveal the subtle radial focus.",
  spotlightColor = "rgba(139, 124, 255, 0.16)",
  children,
  className = "",
}: SpotlightCardProps) {
  const reducedMotion = useReducedMotion();
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = React.useState(false);

  const rawX = useMotionValue(160);
  const rawY = useMotionValue(100);
  const springX = useSpring(rawX, { stiffness: 240, damping: 28 });
  const springY = useSpring(rawY, { stiffness: 240, damping: 28 });
  const bg = useMotionTemplate`radial-gradient(280px circle at ${springX}px ${springY}px, ${spotlightColor}, transparent 75%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`relative w-full max-w-[340px] overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] transition-colors hover:border-[var(--kyn-border-strong)] ${className}`}
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: bg, opacity: hovered ? 1 : 0 }}
        />
      )}

      <div className="relative z-10 flex flex-col gap-1.5">
        {eyebrow ? (
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#8b7cff]">
            {eyebrow}
          </span>
        ) : null}
        {title ? (
          <h3 className="m-0 text-base font-semibold text-[var(--kyn-text)]">
            {title}
          </h3>
        ) : null}
        {description ? (
          <p className="m-0 text-xs leading-relaxed text-[var(--kyn-muted)]">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-2">{children}</div> : null}
      </div>
    </div>
  );
}
