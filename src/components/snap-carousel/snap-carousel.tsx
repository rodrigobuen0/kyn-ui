"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface CarouselItem {
  id: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
}

export interface SnapCarouselProps {
  /** Slides to display */
  items: CarouselItem[];
  /** Accessible navigation labels */
  labels?: { previous?: string; next?: string };
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playSnapTone(enabled: boolean) {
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
    osc.frequency.value = 500;
    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.045);
  } catch {
    // Ignore audio errors
  }
}

export function SnapCarousel({
  items,
  labels,
  sound = false,
  className = "",
}: SnapCarouselProps) {
  const prevLabel = labels?.previous ?? "Previous slide";
  const nextLabel = labels?.next ?? "Next slide";
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [index, setIndex] = React.useState(0);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = React.useState(300);

  React.useEffect(() => {
    const measure = () => {
      if (viewportRef.current) {
        setSlideWidth(viewportRef.current.clientWidth);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, next));
    if (clamped !== index) {
      setIndex(clamped);
      playSnapTone(sound);
    }
  };

  return (
    <div className={`flex w-full max-w-[360px] flex-col gap-3 ${className}`}>
      <div
        ref={viewportRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Interactive carousel"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(index + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(index - 1);
          }
        }}
        className="overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] shadow-[var(--kyn-shadow-card)]"
      >
        <motion.div
          drag={prefersReducedMotion ? false : "x"}
          dragConstraints={{
            left: -Math.max(0, items.length - 1) * slideWidth,
            right: 0,
          }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            const projected =
              -index * slideWidth + info.offset.x + info.velocity.x * 0.18;
            const nearest = Math.round(-projected / Math.max(1, slideWidth));
            goTo(nearest);
          }}
          animate={{ x: -index * slideWidth }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 320, damping: 30 }
          }
          className="flex cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          {items.map((item) => (
            <div
              key={item.id}
              style={{ width: slideWidth }}
              className="flex h-[150px] shrink-0 flex-col justify-between p-5"
            >
              <span
                className="h-2.5 w-8 rounded-full"
                style={{ backgroundColor: item.accentColor ?? "#3ecf8e" }}
              />
              <div>
                <h3 className="m-0 text-base font-semibold text-[var(--kyn-text)]">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="m-0 mt-1 text-xs text-[var(--kyn-muted)]">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex items-center justify-between px-1">
        <div className="flex gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 cursor-pointer rounded-full border-0 p-0 transition-all ${
                i === index
                  ? "w-5 bg-[var(--kyn-text)]"
                  : "w-1.5 bg-[var(--kyn-border-strong)]"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
            aria-label={prevLabel}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] text-xs text-[var(--kyn-text)] disabled:opacity-35"
          >
            ←
          </button>
          <button
            type="button"
            disabled={index === items.length - 1}
            onClick={() => goTo(index + 1)}
            aria-label={nextLabel}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] text-xs text-[var(--kyn-text)] disabled:opacity-35"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
