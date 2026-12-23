"use client";

import * as React from "react";
import {
  ActivityHeatmap,
  type ActivityHeatmapDay,
  Button,
  Checkbox,
  Input,
} from "kyn-ui";
import { useSound } from "./sound-provider";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

function buildSampleHeatmapData(weeks = 12): ActivityHeatmapDay[] {
  const pattern = [0, 2, 5, 1, 7, 3, 9, 4, 0, 6, 8, 2, 3, 10, 1, 4, 6, 0, 5];
  const days = weeks * 7;
  const base = new Date(2026, 9, 1);
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const value = pattern[(i * 7 + (i % 5)) % pattern.length];
    return { id: iso, date: iso, label, value };
  });
}

const SAMPLE_HEATMAP = buildSampleHeatmapData(12);

export function ActivityHeatmapGalleryPreview() {
  const { soundEnabled } = useSound();
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];

  return (
    <ActivityHeatmap
      title={t.heatmapTitle}
      unit={t.heatmapUnit}
      data={SAMPLE_HEATMAP}
      sound={soundEnabled}
    />
  );
}

export function ActivityHeatmapPlayground() {
  const { soundEnabled } = useSound();
  const [title, setTitle] = React.useState("Activity");
  const [unit, setUnit] = React.useState("commits");
  const [accentColor, setAccentColor] = React.useState("#3ecf8e");
  const [showLegend, setShowLegend] = React.useState(true);
  const [localSound, setLocalSound] = React.useState<boolean | null>(null);

  const effectiveSound = localSound ?? soundEnabled;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="flex min-h-[380px] items-center justify-center rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] p-6 sm:p-10">
        <ActivityHeatmap
          title={title || undefined}
          unit={unit}
          accentColor={accentColor}
          showLegend={showLegend}
          data={SAMPLE_HEATMAP}
          sound={effectiveSound}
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
              setTitle("Activity");
              setUnit("commits");
              setAccentColor("#3ecf8e");
              setShowLegend(true);
              setLocalSound(null);
            }}
          >
            Reset
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            label="unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[var(--kyn-muted)]">
            accentColor
          </span>
          <div className="flex flex-wrap gap-2">
            {["#3ecf8e", "#8b7cff", "#f5c542", "#ff6b4a", "#5fb4ff"].map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setAccentColor(c)}
                  aria-label={`Set color ${c}`}
                  style={{ backgroundColor: c }}
                  className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform ${
                    accentColor === c
                      ? "scale-110 border-[var(--kyn-text)]"
                      : "border-transparent"
                  }`}
                />
              )
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">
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
      </div>
    </div>
  );
}
