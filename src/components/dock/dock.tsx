"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

export interface DockItem {
  /** Unique identifier */
  id: string;
  /** Accessible label */
  label: string;
  /** Icon or short glyph */
  icon: React.ReactNode;
  /** Optional click callback */
  onClick?: () => void;
}

export interface DockProps {
  /** Items displayed in the dock */
  items: DockItem[];
  /** Base icon size in pixels */
  baseSize?: number;
  /** Maximum magnified icon size in pixels */
  maxSize?: number;
  /** Proximity radius in pixels */
  distance?: number;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playDockTone(freq: number, enabled: boolean) {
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
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  } catch {
    // Ignore audio errors
  }
}

function DockIcon({
  item,
  mouseX,
  baseSize,
  maxSize,
  distance,
  reducedMotion,
  sound,
  index,
}: {
  item: DockItem;
  mouseX: MotionValue<number>;
  baseSize: number;
  maxSize: number;
  distance: number;
  reducedMotion: boolean;
  sound: boolean;
  index: number;
}) {
  const ref = React.useRef<HTMLButtonElement>(null);

  const dist = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const targetSize = useTransform(
    dist,
    [-distance, 0, distance],
    [baseSize, reducedMotion ? baseSize : maxSize, baseSize]
  );

  const size = useSpring(targetSize, {
    mass: 0.15,
    stiffness: 220,
    damping: 16,
  });

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={item.label}
      title={item.label}
      style={{ width: size, height: size }}
      whileTap={reducedMotion ? undefined : { scale: 0.9 }}
      onClick={() => {
        playDockTone(420 + index * 60, sound);
        item.onClick?.();
      }}
      className="grid shrink-0 cursor-pointer place-items-center rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] text-sm font-medium text-[var(--kyn-text)] shadow-sm transition-colors hover:border-[var(--kyn-border-strong)]"
    >
      {item.icon}
    </motion.button>
  );
}

export function Dock({
  items,
  baseSize = 44,
  maxSize = 68,
  distance = 130,
  sound = false,
  className = "",
}: DockProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onPointerMove={(e) => {
        if (!prefersReducedMotion) mouseX.set(e.clientX);
      }}
      onPointerLeave={() => mouseX.set(Infinity)}
      className={`inline-flex h-[68px] items-end gap-2.5 rounded-[22px] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-3 pb-2.5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {items.map((item, i) => (
        <DockIcon
          key={item.id}
          item={item}
          index={i}
          mouseX={mouseX}
          baseSize={baseSize}
          maxSize={maxSize}
          distance={distance}
          reducedMotion={prefersReducedMotion}
          sound={sound}
        />
      ))}
    </div>
  );
}
