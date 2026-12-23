"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface ImageCompareProps {
  /** Before layer (image URL or custom ReactNode) */
  before: React.ReactNode;
  /** After layer (image URL or custom ReactNode) */
  after: React.ReactNode;
  /** Initial divider position (0 to 100) */
  defaultPosition?: number;
  /** Label for before side */
  beforeLabel?: string;
  /** Label for after side */
  afterLabel?: string;
  /** Show or hide the corner labels */
  showLabels?: boolean;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

export function ImageCompare({
  before,
  after,
  defaultPosition = 50,
  beforeLabel = "Before",
  afterLabel = "After",
  showLabels = true,
  className = "",
}: ImageCompareProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [position, setPosition] = React.useState(defaultPosition);
  const [dragging, setDragging] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, Math.round(pct * 10) / 10)));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  const renderLayer = (node: React.ReactNode, alt: string) => {
    if (typeof node === "string") {
      return (
        <img
          src={node}
          alt={alt}
          draggable={false}
          className="pointer-events-none h-full w-full object-cover select-none"
        />
      );
    }
    return node;
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onDragStart={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onKeyDown={handleKeyDown}
      className={`relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] shadow-[var(--kyn-shadow-card)] touch-none select-none ${className}`}
    >
      {/* After layer (clipped to right side) */}
      <div
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        className="pointer-events-none absolute inset-0 h-full w-full [&>img]:pointer-events-none [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:select-none"
      >
        {renderLayer(after, afterLabel)}
      </div>

      {/* Before layer (clipped to left side) */}
      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="pointer-events-none absolute inset-0 h-full w-full [&>img]:pointer-events-none [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:select-none"
      >
        {renderLayer(before, beforeLabel)}
      </div>

      {/* Labels */}
      {showLabels && beforeLabel && (
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {beforeLabel}
        </span>
      )}
      {showLabels && afterLabel && (
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {afterLabel}
        </span>
      )}

      {/* Divider line & handle */}
      <div
        style={{ left: `${position}%` }}
        className={`pointer-events-none absolute top-0 bottom-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] ${
          prefersReducedMotion ? "" : "transition-[transform]"
        }`}
      >
        <div
          className={`absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-[#141416] text-xs font-bold text-white shadow-lg ${
            dragging && !prefersReducedMotion ? "scale-110" : "scale-100"
          } transition-transform`}
        >
          ↔
        </div>
      </div>
    </div>
  );
}
