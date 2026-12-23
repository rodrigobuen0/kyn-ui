"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

export interface RingChartSegment {
  /** Optional unique identifier for the segment */
  id?: string;
  /** Display label for the segment */
  label: string;
  /** Numeric value of the segment */
  value: number;
  /** Primary fill color (hex, rgb, or CSS color) */
  color: string;
  /** Optional 3D extrusion side color; auto-derived from `color` if omitted */
  depthColor?: string;
}

export type RingChartMode = "3d" | "flat";

export interface RingChartProps {
  /** Segments to render in the ring chart */
  segments: RingChartSegment[];
  /** Optional card title */
  title?: string;
  /** Initial or controlled display mode */
  mode?: RingChartMode;
  /** Default mode when uncontrolled */
  defaultMode?: RingChartMode;
  /** Callback when mode changes */
  onModeChange?: (mode: RingChartMode) => void;
  /** Callback when active segment changes */
  onSegmentSelect?: (segment: RingChartSegment | null, index: number | null) => void;
  /** Format value shown in the center of the ring */
  formatValue?: (value: number, total: number) => string;
  /** Format percentage shown in the legend */
  formatPercent?: (percent: number) => string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Show the 3D / Flat segmented toggle */
  showModeToggle?: boolean;
  /** Show the legend below the chart */
  showLegend?: boolean;
  /** Outer radius of the ring in SVG units (viewBox 260x230) */
  outerRadius?: number;
  /** Inner radius of the ring in SVG units */
  innerRadius?: number;
  /** Extrusion depth in 3D mode */
  depth?: number;
  /** Labels for the mode toggle buttons */
  modeLabels?: { "3d": string; flat: string };
  /** Accessible label for the SVG */
  ariaLabel?: string;
  /** Optional extra className for the outer card */
  className?: string;
}

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playTone(freq: number, enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  const now = Date.now();
  if (now - lastToneAt < 50) return;
  lastToneAt = now;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") {
      void audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const t = audioCtx.currentTime;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.04, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Ignore audio errors when blocked by browser autoplay policy
  }
}

function deriveDepthColor(hexOrColor: string): string {
  const hex = hexOrColor.trim();
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
  if (!match) {
    return `color-mix(in srgb, ${hexOrColor} 65%, #000000)`;
  }
  let raw = match[1];
  if (raw.length === 3) {
    raw = raw
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const num = parseInt(raw, 16);
  const r = Math.round(((num >> 16) & 255) * 0.68);
  const g = Math.round(((num >> 8) & 255) * 0.68);
  const b = Math.round((num & 255) * 0.68);
  return `rgb(${r}, ${g}, ${b})`;
}

function pointOnEllipse(
  angle: number,
  radius: number,
  dy: number,
  tiltFactor: number
): string {
  const x = 130 + radius * Math.cos(angle);
  const y = 110 + radius * Math.sin(angle) * (1 - 0.4 * tiltFactor) + dy;
  return `${x.toFixed(2)},${y.toFixed(2)}`;
}

function buildArcPath(
  startAngle: number,
  endAngle: number,
  outerR: number,
  innerR: number,
  dy: number,
  tiltFactor: number
): string {
  const steps = 30;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const angle = startAngle + ((endAngle - startAngle) * i) / steps;
    points.push(pointOnEllipse(angle, outerR, dy, tiltFactor));
  }
  for (let i = steps; i >= 0; i--) {
    const angle = startAngle + ((endAngle - startAngle) * i) / steps;
    points.push(pointOnEllipse(angle, innerR, dy, tiltFactor));
  }
  return `M${points.join("L")}Z`;
}

export function RingChart({
  segments,
  title,
  mode: controlledMode,
  defaultMode = "3d",
  onModeChange,
  onSegmentSelect,
  formatValue = (value) => `${value}`,
  formatPercent = (percent) => `${Math.round(percent)}%`,
  sound = false,
  showModeToggle = true,
  showLegend = true,
  outerRadius = 108,
  innerRadius = 70,
  depth = 24,
  modeLabels = { "3d": "3D", flat: "Flat" },
  ariaLabel = "Interactive ring chart",
  className = "",
}: RingChartProps) {
  const prefersReducedMotion = useReducedMotion();
  const [internalMode, setInternalMode] = React.useState<RingChartMode>(defaultMode);
  const activeMode = controlledMode ?? internalMode;

  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);
  const activeIndex = hoveredIndex ?? selectedIndex;

  const tiltMotion = useMotionValue(activeMode === "3d" ? 1 : 0);
  const [tilt, setTilt] = React.useState(activeMode === "3d" ? 1 : 0);

  React.useEffect(() => {
    const target = activeMode === "3d" ? 1 : 0;
    if (prefersReducedMotion) {
      tiltMotion.set(target);
      setTilt(target);
      return;
    }

    const controls = animate(tiltMotion, target, {
      type: "spring",
      stiffness: 240,
      damping: 26,
      mass: 0.9,
      onUpdate: (latest) => setTilt(latest),
    });

    return () => controls.stop();
  }, [activeMode, prefersReducedMotion, tiltMotion]);

  const total = React.useMemo(
    () => segments.reduce((sum, seg) => sum + Math.max(0, seg.value), 0),
    [segments]
  );

  const computedSegments = React.useMemo(() => {
    let currentAngle = -Math.PI / 2;
    const gap = segments.length > 1 ? 0.025 : 0;

    return segments.map((seg, index) => {
      const safeValue = Math.max(0, seg.value);
      const ratio = total > 0 ? safeValue / total : 0;
      const sweep = ratio * Math.PI * 2;
      const startAngle = currentAngle + gap;
      const endAngle = Math.max(startAngle, currentAngle + sweep - gap);
      const midAngle = (startAngle + endAngle) / 2;
      currentAngle += sweep;

      return {
        ...seg,
        index,
        percent: ratio * 100,
        startAngle,
        endAngle,
        midAngle,
        resolvedDepthColor: seg.depthColor ?? deriveDepthColor(seg.color),
      };
    });
  }, [segments, total]);

  // Painter's algorithm: draw back slices (smaller sin) before front slices (larger sin)
  const orderedSegments = React.useMemo(() => {
    return [...computedSegments].sort(
      (a, b) => Math.sin(a.midAngle) - Math.sin(b.midAngle)
    );
  }, [computedSegments]);

  const handleModeSelect = (nextMode: RingChartMode) => {
    if (nextMode === activeMode) return;
    if (controlledMode === undefined) {
      setInternalMode(nextMode);
    }
    playTone(nextMode === "3d" ? 520 : 380, sound);
    onModeChange?.(nextMode);
  };

  const activateSegment = (index: number) => {
    setHoveredIndex(index);
    playTone(420 + index * 110, sound);
  };

  const toggleSelectSegment = (index: number) => {
    const next = selectedIndex === index ? null : index;
    setSelectedIndex(next);
    playTone(420 + index * 110, sound);
    onSegmentSelect?.(next !== null ? segments[next] : null, next);
  };

  const handleSegmentKeyDown = (
    e: React.KeyboardEvent<SVGGElement>,
    index: number
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSelectSegment(index);
      return;
    }

    if (e.key === "Escape") {
      setSelectedIndex(null);
      setHoveredIndex(null);
      onSegmentSelect?.(null, null);
      return;
    }

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (index + 1) % segments.length;
      const el = e.currentTarget.ownerSVGElement?.querySelector<SVGGElement>(
        `[data-segment-index="${next}"]`
      );
      el?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (index - 1 + segments.length) % segments.length;
      const el = e.currentTarget.ownerSVGElement?.querySelector<SVGGElement>(
        `[data-segment-index="${prev}"]`
      );
      el?.focus();
    }
  };

  const centerValue =
    activeIndex !== null && segments[activeIndex]
      ? segments[activeIndex].value
      : total;
  const centerText = formatValue(centerValue, total);

  const layerOffsets = React.useMemo(() => {
    const maxDy = Math.round(depth * tilt);
    const offsets: number[] = [];
    for (let dy = maxDy; dy > 0; dy -= 2) {
      offsets.push(dy);
    }
    return offsets;
  }, [depth, tilt]);

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {(title || showModeToggle) && (
        <div className="mb-2 flex items-center justify-between gap-3">
          {title ? (
            <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
              {title}
            </h3>
          ) : (
            <span />
          )}

          {showModeToggle && (
            <div
              role="group"
              aria-label="Chart perspective"
              className="flex rounded-[var(--kyn-radius-pill)] bg-[var(--kyn-control-bg)] p-[3px]"
            >
              {(["3d", "flat"] as const).map((m) => {
                const pressed = activeMode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => handleModeSelect(m)}
                    className={`cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-[var(--kyn-speed-fast)] ${
                      pressed
                        ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                        : "bg-transparent text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
                    }`}
                  >
                    {modeLabels[m]}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <svg
        viewBox="0 0 260 230"
        className="block w-full overflow-visible select-none"
        role="img"
        aria-label={ariaLabel}
      >
        <g>
          {orderedSegments.map((seg) => {
            const isActive = activeIndex === seg.index;
            return (
              <motion.g
                key={seg.id ?? `${seg.label}-${seg.index}`}
                data-segment-index={seg.index}
                tabIndex={0}
                role="button"
                aria-pressed={selectedIndex === seg.index}
                aria-label={`${seg.label}: ${formatValue(seg.value, total)} (${formatPercent(seg.percent)})`}
                className="cursor-pointer outline-none focus-visible:outline-none"
                initial={false}
                animate={{ y: isActive && !prefersReducedMotion ? -10 : 0 }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 24,
                  mass: 0.7,
                }}
                onPointerEnter={() => activateSegment(seg.index)}
                onPointerLeave={() => setHoveredIndex(null)}
                onFocus={() => activateSegment(seg.index)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => toggleSelectSegment(seg.index)}
                onKeyDown={(e) => handleSegmentKeyDown(e, seg.index)}
              >
                {layerOffsets.map((dy) => (
                  <path
                    key={dy}
                    d={buildArcPath(
                      seg.startAngle,
                      seg.endAngle,
                      outerRadius,
                      innerRadius,
                      dy,
                      tilt
                    )}
                    fill={seg.resolvedDepthColor}
                    stroke={seg.resolvedDepthColor}
                    strokeWidth={4}
                    strokeLinejoin="round"
                  />
                ))}
                <path
                  d={buildArcPath(
                    seg.startAngle,
                    seg.endAngle,
                    outerRadius,
                    innerRadius,
                    0,
                    tilt
                  )}
                  fill={seg.color}
                  stroke={isActive ? "var(--kyn-text)" : seg.color}
                  strokeWidth={isActive ? 2 : 4}
                  strokeLinejoin="round"
                />
              </motion.g>
            );
          })}
        </g>

        <text
          x="130"
          y={120 + 12 * tilt}
          fill="var(--kyn-text)"
          fontSize="28"
          fontWeight="600"
          textAnchor="middle"
          className="pointer-events-none tabular-nums"
        >
          {centerText}
        </text>
      </svg>

      {showLegend && computedSegments.length > 0 && (
        <div className="mt-2 flex flex-wrap justify-center gap-x-3.5 gap-y-1.5 text-xs text-[var(--kyn-muted)]">
          {computedSegments.map((seg) => {
            const isActive = activeIndex === seg.index;
            return (
              <button
                key={seg.id ?? `${seg.label}-${seg.index}`}
                type="button"
                onPointerEnter={() => activateSegment(seg.index)}
                onPointerLeave={() => setHoveredIndex(null)}
                onClick={() => toggleSelectSegment(seg.index)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-pill)] border-0 bg-transparent px-1.5 py-0.5 text-xs transition-colors ${
                  isActive
                    ? "text-[var(--kyn-text)]"
                    : "text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                <span>
                  {seg.label} {formatPercent(seg.percent)}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
