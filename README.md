<div align="center">

<a href="https://kyn-ui.rodrigobueno.dev/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rodrigobuen0/kyn-ui/refs/heads/master/public/kyn-logo-dark.svg" />
    <img src="https://raw.githubusercontent.com/rodrigobuen0/kyn-ui/refs/heads/master/public/kyn-logo-light.svg" alt="Kyn UI" height="56" />
  </picture>
</a>

<br />
<br />

**Interactive UI components built to feel alive.**
<br />
React · TypeScript · Motion — spring physics, dark & light themes, keyboard and touch ready.

<br />

[![npm version](https://img.shields.io/npm/v/kyn-ui?style=flat-square&color=3ecf8e&label=npm)](https://www.npmjs.com/package/kyn-ui)
[![npm downloads](https://img.shields.io/npm/dm/kyn-ui?style=flat-square&color=8b7cff)](https://www.npmjs.com/package/kyn-ui)
[![license](https://img.shields.io/npm/l/kyn-ui?style=flat-square&color=5fb4ff)](https://github.com/rodrigobuen0/kyn-ui/blob/master/LICENSE)
[![types](https://img.shields.io/npm/types/kyn-ui?style=flat-square&color=3178c6)](https://www.npmjs.com/package/kyn-ui)
[![GitHub stars](https://img.shields.io/github/stars/rodrigobuen0/kyn-ui?style=flat-square&color=f5c542)](https://github.com/rodrigobuen0/kyn-ui)
[![last commit](https://img.shields.io/github/last-commit/rodrigobuen0/kyn-ui?style=flat-square&color=ff6b4a)](https://github.com/rodrigobuen0/kyn-ui/commits/master)

[**Live Docs**](https://kyn-ui.rodrigobueno.dev/) ·
[**npm**](https://www.npmjs.com/package/kyn-ui) ·
[**GitHub**](https://github.com/rodrigobuen0/kyn-ui) ·
[**AI reference (llms.txt)**](https://kyn-ui.rodrigobueno.dev/llms.txt) ·
[**Contributing**](https://github.com/rodrigobuen0/kyn-ui/blob/master/CONTRIBUTING.md)

</div>

---

## Why Kyn UI

- **90 components** — charts, tactile controls, overlays, visual effects, AI interfaces and core primitives.
- **Spring physics** — every motion is powered by [`motion`](https://motion.dev) and respects `prefers-reduced-motion`.
- **Dark & light** — dark by default, light with a single `.light` class. Colors, radii and speeds are CSS variables (`--kyn-*`).
- **Safe to install** — `kyn-ui/styles.css` ships only `--kyn-*` tokens and compiled utility classes. No Tailwind required, no preflight, no global resets.
- **Accessible input** — mouse, touch (`PointerEvent`) and keyboard on every interactive component, responsive down to small screens.
- **Optional sound** — subtle Web Audio feedback, **off by default** (`sound={false}`).
- **Typed props with defaults** — no hard-coded data; everything comes from props.
- **AI friendly** — a full component and props reference in [`llms.txt`](https://kyn-ui.r![alt text](image.png)odrigobueno.dev/llms.txt).

## Installation

```bash
npm install kyn-ui motion
```

Peer dependencies: `react` and `react-dom` (18 or 19) and `motion` (12+).

Import the stylesheet **once**, in your root layout or entry file:

```tsx
import "kyn-ui/styles.css";
```

## Quick start

```tsx
import "kyn-ui/styles.css";
import { RingChart, ElasticSlider, HoldButton, Button } from "kyn-ui";

export function Example() {
  return (
    <>
      <RingChart
        title="Weekly time"
        formatValue={(v) => `${v} h`}
        segments={[
          { label: "Build", value: 16, color: "#ff6b4a" },
          { label: "Meetings", value: 10, color: "#f5c542" },
          { label: "Study", value: 8, color: "#3ecf8e" },
        ]}
      />

      <ElasticSlider title="Intensity" defaultValue={60} />

      <HoldButton label="Hold to delete" onConfirm={() => console.log("Deleted")} />

      <Button variant="primary">Save</Button>
    </>
  );
}
```

### Next.js (App Router)

Components that use state or browser APIs are client components. Import the stylesheet in `app/layout.tsx` and use the components from any file marked with `"use client"`.

## Theming

Dark mode is the default. Add the `light` class to `<html>` to switch:

```ts
document.documentElement.classList.toggle("light");
```

Override any token in your own CSS:

```css
:root {
  --kyn-accent: #3ecf8e;
  --kyn-accent-fg: #0a0a0a;
  --kyn-radius-lg: 24px;
}
```

| Token | Purpose |
| :--- | :--- |
| `--kyn-bg` · `--kyn-surface` · `--kyn-card` | Backgrounds and surfaces |
| `--kyn-text` · `--kyn-muted` | Text colors |
| `--kyn-accent` · `--kyn-accent-fg` | Primary action and its foreground |
| `--kyn-border` · `--kyn-border-strong` | Borders |
| `--kyn-radius-sm` … `--kyn-radius-pill` | Corner radii |
| `--kyn-speed-fast` · `--kyn-speed-base` · `--kyn-speed-slow` | Animation speeds |
| `--kyn-shadow-card` | Card elevation |

## Components

<details open>
<summary><strong>Charts & data</strong> (16)</summary>

`RingChart` · `LineChart` · `AreaChart` · `StackedBarChart` · `RadarChart` · `ScatterPlot` · `Treemap` · `ActivityBars` · `ActivityHeatmap` · `GoalGauge` · `RankingBars` · `ConversionFunnel` · `MetricCard` · `Timeline` · `NumberTicker` · `SortableTable`

</details>

<details open>
<summary><strong>Controls & navigation</strong> (32)</summary>

`ElasticSlider` · `HoldButton` · `SlideToConfirm` · `LiquidSwitch` · `VerificationCode` · `MagneticButton` · `QuantitySelector` · `FileUpload` · `CommandBar` · `SpringTabs` · `DateRangeCalendar` · `ReorderList` · `PasswordStrength` · `StatusButton` · `StepWizard` · `SnapCarousel` · `TagInput` · `SplitButton` · `CodeBlock` · `OrbitMenu` · `Combobox` · `SegmentedControl` · `CopyField` · `Breadcrumbs` · `Pagination` · `Rating` · `ColorSwatchPicker` · `FilterChips` · `SidebarNav` · `KeyValueList` · `StatusStepper` · `LiveSearch`

</details>

<details open>
<summary><strong>Overlays & feedback</strong> (14)</summary>

`ToastStack` · `SpringModal` · `BottomDrawer` · `SideDrawer` · `SharedTooltipGroup` · `ContextMenu` · `Accordion` · `SkeletonLoader` · `NotificationStack` · `Popover` · `AvatarGroup` · `ProgressBar` · `AlertBanner` · `EmptyState`

</details>

<details open>
<summary><strong>Visual effects</strong> (10)</summary>

`VectorField` · `HolographicCard` · `Dock` · `ConfettiButton` · `ImageCompare` · `ScrollReveal` · `ScrambleText` · `GlowGrid` · `Marquee` · `SpotlightCard`

</details>

<details open>
<summary><strong>AI & conversational</strong> (7)</summary>

`ChatBox` · `AIResponse` · `AgentSteps` · `ActionApproval` · `ContextMeter` · `CodeDiff` · `VoiceInput`

</details>

<details open>
<summary><strong>Core primitives</strong> (11)</summary>

`Button` · `Input` · `Textarea` · `Select` · `Checkbox` · `RadioGroup` · `Badge` · `Card` · `Avatar` · `Divider` · `Spinner`

</details>

## Use with AI assistants

Give your coding assistant the full reference so it uses the right imports, props and examples:

```text
Use the Kyn UI library in this project.
1. Install: npm install kyn-ui motion
2. Import styles once in the root layout: import "kyn-ui/styles.css";
3. Import components from "kyn-ui".
4. Dark mode is the default; toggle the "light" class on <html> for light mode.
5. Full component and prop reference:
   https://kyn-ui.rodrigobueno.dev/llms.txt
```

## Development

```bash
git clone https://github.com/rodrigobuen0/kyn-ui.git
cd kyn-ui
npm install
npm run dev          # docs and interactive gallery at http://localhost:3000
npm run build:lib    # builds dist/ (JS, types and styles.css without preflight)
npm run build:llms   # regenerates public/llms.txt from lib/registry.ts
```

## Contributing

Contributions are welcome. Read the [contributing guide](https://github.com/rodrigobuen0/kyn-ui/blob/master/CONTRIBUTING.md) for the component standards and workflow.

## License

[MIT](https://github.com/rodrigobuen0/kyn-ui/blob/master/LICENSE) © Kyn UI

<div align="center">
  <br />
  <a href="https://kyn-ui.rodrigobueno.dev/">
    <img src="https://raw.githubusercontent.com/rodrigobuen0/kyn-ui/refs/heads/master/public/kyn-icon.svg" alt="Kyn UI icon" height="28" />
  </a>
</div>
