<p align="center">
  <img src="./public/kyn-logo-dark.svg" alt="Kyn UI" height="44" />
</p>

<p align="center">
  <strong>Interactive open-source UI component library built with React, TypeScript, Tailwind CSS, and Motion.</strong>
</p>

<p align="center">
  <a href="./LICENSE">MIT License</a> ·
  <a href="./CONTRIBUTING.md">Contributing</a> ·
  <a href="./public/llms.txt">llms.txt (AI Reference)</a>
</p>

---

## Features

- **58 components**: interactive charts, tactile controls, visual effects, AI interfaces, and core primitives.
- **Spring-driven physics**: powered by `motion`, with full `prefers-reduced-motion` support.
- **Dark & Light themes**: dark mode by default on `:root`, light mode via `.light` on `<html>`, customizable via `--kyn-*` CSS variables.
- **Zero global CSS pollution**: `kyn-ui/styles.css` ships compiled utility classes and `--kyn-*` tokens with no preflight or global element resets.
- **Multi-input & accessible**: mouse, touch (`PointerEvent`), and keyboard navigation across mobile and desktop viewports.
- **Optional Web Audio**: tactile sound feedback disabled by default (`sound={false}`).

## Installation

```bash
npm install kyn-ui motion
```

Import the stylesheet once in your root layout or entry file:

```tsx
import "kyn-ui/styles.css";
```

Use any component:

```tsx
import { RingChart, ElasticSlider, Button } from "kyn-ui";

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
      <Button variant="primary">Save</Button>
    </>
  );
}
```

## Theme & Tokens

- Dark mode is active by default.
- Toggle `.light` on `document.documentElement` (`<html>`) to enable light mode.
- Override `--kyn-bg`, `--kyn-surface`, `--kyn-card`, `--kyn-text`, `--kyn-muted`, `--kyn-accent`, `--kyn-accent-fg`, or `--kyn-radius-*` in your CSS to customize the palette.

## Components

### Charts & Data
`RingChart` · `LineChart` · `ActivityBars` · `ActivityHeatmap` · `GoalGauge` · `RankingBars` · `ConversionFunnel` · `MetricCard` · `Timeline`

### Controls & Navigation
`ElasticSlider` · `HoldButton` · `SlideToConfirm` · `LiquidSwitch` · `VerificationCode` · `MagneticButton` · `QuantitySelector` · `FileUpload` · `CommandBar` · `SpringTabs` · `DateRangeCalendar` · `ReorderList` · `PasswordStrength` · `StatusButton` · `StepWizard` · `SnapCarousel`

### Overlays & Feedback
`ToastStack` · `SpringModal` · `BottomDrawer` · `SharedTooltipGroup` · `ContextMenu` · `Accordion` · `SkeletonLoader` · `NotificationStack`

### Visual Effects
`HolographicCard` · `Dock` · `ConfettiButton` · `ImageCompare` · `ScrollReveal` · `ScrambleText` · `GlowGrid`

### AI & Conversational
`ChatBox` · `AIResponse` · `AgentSteps` · `ActionApproval` · `ContextMeter` · `CodeDiff` · `VoiceInput`

### Core Primitives
`Button` · `Input` · `Textarea` · `Select` · `Checkbox` · `RadioGroup` · `Badge` · `Card` · `Avatar` · `Divider` · `Spinner`

## AI Integration

Use [public/llms.txt](./public/llms.txt) (served at `/llms.txt` on the docs site) as context for AI coding assistants—it includes installation, token rules, full prop lists, and `tsx` examples for all 58 components.

## Local Development

```bash
npm install
npm run dev          # Start docs & interactive gallery at http://localhost:3000
npm run build:lib    # Build dist/ (.js, .d.ts, styles.css without preflight)
npm run build:llms   # Regenerate public/llms.txt from lib/registry.ts
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for component standards and workflow.

## License

[MIT](./LICENSE)
