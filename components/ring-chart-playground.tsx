"use client";

import * as React from "react";
import {
  Button,
  Checkbox,
  ElasticSlider,
  Input,
  RingChart,
  type RingChartMode,
  type RingChartSegment,
} from "kyn-ui";
import { useSound } from "./sound-provider";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

const SAMPLE_SEGMENTS: RingChartSegment[] = [
  { id: "build", label: "Build", value: 16, color: "#ff6b4a", depthColor: "#b4432e" },
  { id: "meetings", label: "Meetings", value: 10, color: "#f5c542", depthColor: "#a8841f" },
  { id: "study", label: "Study", value: 8, color: "#3ecf8e", depthColor: "#238a5c" },
  { id: "break", label: "Break", value: 6, color: "#8b7cff", depthColor: "#574ab8" },
];

export function RingChartGalleryPreview() {
  const { soundEnabled } = useSound();
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];
  const localizedSegments = React.useMemo(
    () =>
      SAMPLE_SEGMENTS.map((seg, i) => ({
        ...seg,
        label: t.ringLabels[i] ?? seg.label,
      })),
    [t]
  );

  return (
    <RingChart
      title={t.ringTitle}
      modeLabels={t.ringModes}
      segments={localizedSegments}
      formatValue={(v) => `${v} h`}
      sound={soundEnabled}
    />
  );
}

export function RingChartPlayground() {
  const { soundEnabled } = useSound();
  const [title, setTitle] = React.useState("Weekly time");
  const [mode, setMode] = React.useState<RingChartMode>("3d");
  const [depth, setDepth] = React.useState(24);
  const [showModeToggle, setShowModeToggle] = React.useState(true);
  const [showLegend, setShowLegend] = React.useState(true);
  const [localSound, setLocalSound] = React.useState<boolean | null>(null);
  const [segments, setSegments] = React.useState<RingChartSegment[]>(SAMPLE_SEGMENTS);

  const effectiveSound = localSound ?? soundEnabled;

  const updateSegmentValue = (index: number, nextValue: number) => {
    setSegments((prev) =>
      prev.map((seg, i) => (i === index ? { ...seg, value: nextValue } : seg))
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="flex min-h-[440px] items-center justify-center rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] p-6 sm:p-10">
        <RingChart
          title={title || undefined}
          segments={segments}
          mode={mode}
          onModeChange={setMode}
          depth={depth}
          showModeToggle={showModeToggle}
          showLegend={showLegend}
          sound={effectiveSound}
          formatValue={(v) => `${v} h`}
        />
      </div>

      <div className="flex flex-col gap-5 rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-6">
        <div className="flex items-center justify-between">
          <h2 className="m-0 text-sm font-semibold tracking-tight text-[var(--kyn-text)]">
            Props Controls
          </h2>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setTitle("Weekly time");
              setMode("3d");
              setDepth(24);
              setShowModeToggle(true);
              setShowLegend(true);
              setLocalSound(null);
              setSegments(SAMPLE_SEGMENTS);
            }}
          >
            Reset
          </Button>
        </div>

        <Input
          label="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Optional title"
        />

        <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
          <span>mode</span>
          <div className="grid grid-cols-2 gap-2 rounded-[var(--kyn-radius-sm)] bg-[var(--kyn-control-bg)] p-1">
            {(["3d", "flat"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`cursor-pointer rounded-[8px] py-1.5 text-xs font-medium transition-colors ${
                  mode === m
                    ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                    : "text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
                }`}
              >
                {m === "3d" ? "3D" : "Flat"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
          <div className="flex justify-between">
            <span>depth</span>
            <span className="font-mono text-[var(--kyn-text)]">{depth}px</span>
          </div>
          <ElasticSlider
            card={false}
            showValue={false}
            showTicks={false}
            trackHeight={32}
            min={0}
            max={40}
            value={depth}
            onValueChange={setDepth}
            sound={effectiveSound}
            ariaLabel="Ring chart depth"
          />
        </div>

        <div className="flex flex-col gap-3">
          <Checkbox
            label="showModeToggle"
            checked={showModeToggle}
            onCheckedChange={setShowModeToggle}
          />
          <Checkbox
            label="showLegend"
            checked={showLegend}
            onCheckedChange={setShowLegend}
          />
          <Checkbox
            label="sound (Web Audio)"
            checked={effectiveSound}
            onCheckedChange={setLocalSound}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs text-[var(--kyn-muted)]">segments</span>
          <div className="grid gap-2">
            {segments.map((seg, i) => (
              <div
                key={seg.id ?? seg.label}
                className="flex items-center gap-3 rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-3 py-1.5 text-xs"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="w-16 truncate text-[var(--kyn-text)]">
                  {seg.label}
                </span>
                <div className="flex-1">
                  <ElasticSlider
                    card={false}
                    showValue={false}
                    showTicks={false}
                    trackHeight={26}
                    min={1}
                    max={40}
                    value={seg.value}
                    onValueChange={(v) => updateSegmentValue(i, v)}
                    sound={effectiveSound}
                    ariaLabel={`${seg.label} value`}
                  />
                </div>
                <span className="w-8 text-right font-mono text-[var(--kyn-muted)]">
                  {seg.value}h
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
