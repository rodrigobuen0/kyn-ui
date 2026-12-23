"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface GlowGridItem {
  id: string;
  title: string;
  description: string;
}

export interface GlowGridProps {
  /** Cards rendered inside the shared glow field */
  items: GlowGridItem[];
  /** Glow color */
  glowColor?: string;
  /** Optional extra className */
  className?: string;
}

export function GlowGrid({
  items,
  glowColor = "#3ecf8e",
  className = "",
}: GlowGridProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const gridRef = React.useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = React.useState<{ x: number; y: number } | null>(
    null
  );

  return (
    <div
      ref={gridRef}
      onPointerMove={(e) => {
        if (prefersReducedMotion) return;
        setPointer({ x: e.clientX, y: e.clientY });
      }}
      onPointerLeave={() => setPointer(null)}
      className={`grid w-full max-w-[400px] grid-cols-2 gap-3 ${className}`}
    >
      {items.map((item) => (
        <GlowCardCell
          key={item.id}
          item={item}
          pointer={pointer}
          glowColor={glowColor}
        />
      ))}
    </div>
  );
}

function GlowCardCell({
  item,
  pointer,
  glowColor,
}: {
  item: GlowGridItem;
  pointer: { x: number; y: number } | null;
  glowColor: string;
}) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [localPos, setLocalPos] = React.useState<{ x: number; y: number } | null>(
    null
  );

  React.useEffect(() => {
    if (!pointer || !cardRef.current) {
      setLocalPos(null);
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    setLocalPos({
      x: pointer.x - rect.left,
      y: pointer.y - rect.top,
    });
  }, [pointer]);

  return (
    <div
      ref={cardRef}
      className="relative overflow-hidden rounded-[16px] bg-[var(--kyn-border)] p-[1.5px]"
    >
      {localPos && (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(160px circle at ${localPos.x}px ${localPos.y}px, ${glowColor}, transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0"
        />
      )}
      <div className="relative z-10 flex h-full flex-col gap-1 rounded-[14.5px] bg-[var(--kyn-card)] p-3.5">
        <span className="text-xs font-semibold text-[var(--kyn-text)]">
          {item.title}
        </span>
        <span className="text-[11px] leading-snug text-[var(--kyn-muted)]">
          {item.description}
        </span>
      </div>
    </div>
  );
}
