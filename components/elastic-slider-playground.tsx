"use client";

import * as React from "react";
import { Button, Checkbox, ElasticSlider, Input } from "kyn-ui";
import { useSound } from "./sound-provider";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

export function ElasticSliderGalleryPreview() {
  const { soundEnabled } = useSound();
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];

  return (
    <ElasticSlider
      title={t.sliderTitle}
      defaultValue={60}
      keyboardStep={5}
      sound={soundEnabled}
    />
  );
}

export function ElasticSliderPlayground() {
  const { soundEnabled } = useSound();
  const [title, setTitle] = React.useState("Intensity");
  const [value, setValue] = React.useState(60);
  const [min, setMin] = React.useState(0);
  const [max, setMax] = React.useState(100);
  const [step, setStep] = React.useState(1);
  const [unit, setUnit] = React.useState("%");
  const [showValue, setShowValue] = React.useState(true);
  const [showTicks, setShowTicks] = React.useState(true);
  const [localSound, setLocalSound] = React.useState<boolean | null>(null);

  const effectiveSound = localSound ?? soundEnabled;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="flex min-h-[400px] items-center justify-center rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] p-6 sm:p-10">
        <ElasticSlider
          title={title || undefined}
          value={value}
          onValueChange={setValue}
          min={min}
          max={max}
          step={step}
          keyboardStep={Math.max(step, 5)}
          unit={unit}
          showValue={showValue}
          showTicks={showTicks}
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
              setTitle("Intensity");
              setValue(60);
              setMin(0);
              setMax(100);
              setStep(1);
              setUnit("%");
              setShowValue(true);
              setShowTicks(true);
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
            placeholder="Optional title"
          />
          <Input
            label="unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="%"
          />
        </div>

        <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
          <div className="flex justify-between">
            <span>value</span>
            <span className="font-mono text-[var(--kyn-text)]">
              {value}
              {unit}
            </span>
          </div>
          <ElasticSlider
            card={false}
            showValue={false}
            showTicks={false}
            trackHeight={32}
            min={min}
            max={max}
            step={step}
            value={value}
            onValueChange={setValue}
            sound={effectiveSound}
            ariaLabel="Control value"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <label className="flex flex-col gap-1 text-xs text-[var(--kyn-muted)]">
            <span>min</span>
            <input
              type="number"
              value={min}
              onChange={(e) => {
                const next = Number(e.target.value);
                setMin(next);
                if (value < next) setValue(next);
              }}
              className="rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-2.5 py-1.5 text-sm text-[var(--kyn-text)] outline-none"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-[var(--kyn-muted)]">
            <span>max</span>
            <input
              type="number"
              value={max}
              onChange={(e) => {
                const next = Number(e.target.value);
                setMax(next);
                if (value > next) setValue(next);
              }}
              className="rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-2.5 py-1.5 text-sm text-[var(--kyn-text)] outline-none"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-[var(--kyn-muted)]">
            <span>step</span>
            <input
              type="number"
              min={1}
              value={step}
              onChange={(e) => setStep(Math.max(1, Number(e.target.value) || 1))}
              className="rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-2.5 py-1.5 text-sm text-[var(--kyn-text)] outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col gap-3">
          <Checkbox
            label="showValue"
            checked={showValue}
            onCheckedChange={setShowValue}
          />
          <Checkbox
            label="showTicks"
            checked={showTicks}
            onCheckedChange={setShowTicks}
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
