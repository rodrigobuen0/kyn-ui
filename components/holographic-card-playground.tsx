"use client";

import * as React from "react";
import { Button, Checkbox, ElasticSlider, HolographicCard, Input } from "kyn-ui";
import { useSound } from "./sound-provider";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

export function HolographicCardGalleryPreview() {
  const { soundEnabled } = useSound();
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];

  return (
    <HolographicCard
      label={t.cardLabel}
      serial={t.cardSerial}
      holder={t.cardHolder}
      year="2026"
      sound={soundEnabled}
    />
  );
}

export function HolographicCardPlayground() {
  const { soundEnabled } = useSound();
  const [label, setLabel] = React.useState("Creator pass");
  const [serial, setSerial] = React.useState("NO. 0001");
  const [holder, setHolder] = React.useState("Your name here");
  const [year, setYear] = React.useState("2026");
  const [showChip, setShowChip] = React.useState(true);
  const [maxTilt, setMaxTilt] = React.useState(20);
  const [localSound, setLocalSound] = React.useState<boolean | null>(null);

  const effectiveSound = localSound ?? soundEnabled;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="flex min-h-[400px] items-center justify-center rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] p-6 sm:p-10">
        <HolographicCard
          label={label}
          serial={serial}
          holder={holder}
          year={year}
          showChip={showChip}
          maxTilt={maxTilt}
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
              setLabel("Creator pass");
              setSerial("NO. 0001");
              setHolder("Your name here");
              setYear("2026");
              setShowChip(true);
              setMaxTilt(20);
              setLocalSound(null);
            }}
          >
            Reset
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input label="label" value={label} onChange={(e) => setLabel(e.target.value)} />
          <Input label="serial" value={serial} onChange={(e) => setSerial(e.target.value)} />
          <Input label="holder" value={holder} onChange={(e) => setHolder(e.target.value)} />
          <Input label="year" value={year} onChange={(e) => setYear(e.target.value)} />
        </div>

        <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
          <div className="flex justify-between">
            <span>maxTilt</span>
            <span className="font-mono text-[var(--kyn-text)]">{maxTilt}°</span>
          </div>
          <ElasticSlider
            card={false}
            showValue={false}
            showTicks={false}
            trackHeight={32}
            min={0}
            max={40}
            value={maxTilt}
            onValueChange={setMaxTilt}
            sound={effectiveSound}
            ariaLabel="Maximum tilt angle"
          />
        </div>

        <div className="flex flex-col gap-3">
          <Checkbox
            label="showChip"
            checked={showChip}
            onCheckedChange={setShowChip}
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
