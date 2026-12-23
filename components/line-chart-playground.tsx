"use client";

import * as React from "react";
import {
  Button,
  Checkbox,
  Input,
  LineChart,
  type LineChartPoint,
} from "kyn-ui";
import { useSound } from "./sound-provider";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

const SAMPLE_LINE_DATA: LineChartPoint[] = [
  { id: "mon", label: "Mon", value: 24 },
  { id: "tue", label: "Tue", value: 38 },
  { id: "wed", label: "Wed", value: 31 },
  { id: "thu", label: "Thu", value: 52 },
  { id: "fri", label: "Fri", value: 47 },
  { id: "sat", label: "Sat", value: 68 },
  { id: "sun", label: "Sun", value: 64 },
];

export function LineChartGalleryPreview() {
  const { soundEnabled } = useSound();
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];

  return (
    <LineChart
      title={t.lineTitle}
      unit="k"
      data={SAMPLE_LINE_DATA}
      sound={soundEnabled}
    />
  );
}

export function LineChartPlayground() {
  const { soundEnabled } = useSound();
  const [title, setTitle] = React.useState("Weekly visits");
  const [unit, setUnit] = React.useState("k");
  const [color, setColor] = React.useState("#3ecf8e");
  const [showArea, setShowArea] = React.useState(true);
  const [showLabels, setShowLabels] = React.useState(true);
  const [localSound, setLocalSound] = React.useState<boolean | null>(null);

  const effectiveSound = localSound ?? soundEnabled;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="flex min-h-[380px] items-center justify-center rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] p-6 sm:p-10">
        <LineChart
          title={title || undefined}
          unit={unit}
          color={color}
          showArea={showArea}
          showLabels={showLabels}
          data={SAMPLE_LINE_DATA}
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
              setTitle("Weekly visits");
              setUnit("k");
              setColor("#3ecf8e");
              setShowArea(true);
              setShowLabels(true);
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
            color
          </span>
          <div className="flex flex-wrap gap-2">
            {["#3ecf8e", "#8b7cff", "#f5c542", "#ff6b4a", "#5fb4ff"].map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  aria-label={`Set color ${c}`}
                  style={{ backgroundColor: c }}
                  className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform ${
                    color === c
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
            label="showArea"
            checked={showArea}
            onCheckedChange={setShowArea}
          />
          <Checkbox
            label="showLabels"
            checked={showLabels}
            onCheckedChange={setShowLabels}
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
