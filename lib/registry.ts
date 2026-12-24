import fs from "node:fs";
import path from "node:path";

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export type ComponentGroup = "charts" | "controls" | "navigation" | "overlays" | "effects" | "ai";

export interface ComponentMeta {
  slug: string;
  name: string;
  category: "interactive" | "primitive";
  group: ComponentGroup;
  description: string;
  installCommand: string;
  usageCode: string;
  sourcePath: string;
  props: PropDoc[];
}

export const COMPONENTS: ComponentMeta[] = [
  {
    slug: "ring-chart",
    name: "Ring Chart",
    category: "interactive",
    group: "charts",
    description:
      "Interactive 3D/flat ring chart with spring transitions, keyboard navigation, and optional Web Audio feedback.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { RingChart } from "kyn-ui";

export function Example() {
  return (
    <RingChart
      title="Weekly time"
      formatValue={(v) => \`\${v} h\`}
      segments={[
        { label: "Build", value: 16, color: "#ff6b4a" },
        { label: "Meetings", value: 10, color: "#f5c542" },
        { label: "Study", value: 8, color: "#3ecf8e" },
        { label: "Break", value: 6, color: "#8b7cff" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/ring-chart/ring-chart.tsx",
    props: [
      { name: "segments", type: "RingChartSegment[]", defaultValue: "required", description: "Segments ({ id?, label, value, color, depthColor? }) to render." },
      { name: "title", type: "string", defaultValue: "undefined", description: "Optional card title." },
      { name: "mode", type: '"3d" | "flat"', defaultValue: "undefined", description: "Controlled perspective mode." },
      { name: "defaultMode", type: '"3d" | "flat"', defaultValue: '"3d"', description: "Initial perspective mode." },
      { name: "formatValue", type: "(value, total) => string", defaultValue: "(v) => `${v}`", description: "Formatter for center value." },
      { name: "depth", type: "number", defaultValue: "24", description: "Extrusion height in 3D mode." },
      { name: "showModeToggle", type: "boolean", defaultValue: "true", description: "Shows 3D / Flat toggle." },
      { name: "showLegend", type: "boolean", defaultValue: "true", description: "Shows interactive legend." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "elastic-slider",
    name: "Elastic Slider",
    category: "interactive",
    group: "controls",
    description:
      "Tactile range slider with rolling digit counter, over-drag elastic stretch, and proximity-reactive tick marks.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ElasticSlider } from "kyn-ui";

export function Example() {
  return <ElasticSlider title="Intensity" defaultValue={60} unit="%" />;
}`,
    sourcePath: "src/components/elastic-slider/elastic-slider.tsx",
    props: [
      { name: "value", type: "number", defaultValue: "undefined", description: "Controlled value." },
      { name: "defaultValue", type: "number", defaultValue: "60", description: "Initial uncontrolled value." },
      { name: "min", type: "number", defaultValue: "0", description: "Minimum value." },
      { name: "max", type: "number", defaultValue: "100", description: "Maximum value." },
      { name: "step", type: "number", defaultValue: "1", description: "Step increment." },
      { name: "unit", type: "string", defaultValue: '"%"', description: "Unit suffix after digits." },
      { name: "showValue", type: "boolean", defaultValue: "true", description: "Shows rolling digit counter." },
      { name: "showTicks", type: "boolean", defaultValue: "true", description: "Shows proximity tick marks." },
      { name: "card", type: "boolean", defaultValue: "true", description: "Wraps slider in a card container." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "holographic-card",
    name: "Holographic Card",
    category: "interactive",
    group: "effects",
    description:
      "Interactive pass card with spring-driven 3D tilt, holographic rainbow foil, and specular spotlight.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { HolographicCard } from "kyn-ui";

export function Example() {
  return (
    <HolographicCard
      label="Creator pass"
      serial="NO. 0001"
      holder="Your name here"
      year="2026"
    />
  );
}`,
    sourcePath: "src/components/holographic-card/holographic-card.tsx",
    props: [
      { name: "label", type: "string", defaultValue: '"Creator pass"', description: "Top-left card label." },
      { name: "serial", type: "string", defaultValue: '"NO. 0001"', description: "Top-right embossed serial." },
      { name: "holder", type: "string", defaultValue: '"Your name here"', description: "Bottom-left holder name." },
      { name: "year", type: "string", defaultValue: '"2026"', description: "Bottom-right embossed year." },
      { name: "showChip", type: "boolean", defaultValue: "true", description: "Shows metallic chip." },
      { name: "maxTilt", type: "number", defaultValue: "20", description: "Maximum 3D tilt in degrees." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "hold-button",
    name: "Hold to Confirm",
    category: "interactive",
    group: "controls",
    description:
      "Press-and-hold confirmation button with smooth fill progress, keyboard Space/Enter support, and auto-reset.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { HoldButton } from "kyn-ui";

export function Example() {
  return (
    <HoldButton
      label="Hold to delete"
      holdingLabel="Keep holding..."
      confirmedLabel="Deleted"
      onConfirm={() => console.log("Confirmed")}
    />
  );
}`,
    sourcePath: "src/components/hold-button/hold-button.tsx",
    props: [
      { name: "label", type: "string", defaultValue: '"Hold to confirm"', description: "Idle button label." },
      { name: "holdingLabel", type: "string", defaultValue: '"Keep holding..."', description: "Label while holding." },
      { name: "confirmedLabel", type: "string", defaultValue: '"Confirmed"', description: "Label after completion." },
      { name: "duration", type: "number", defaultValue: "1200", description: "Hold duration in ms." },
      { name: "fillColor", type: "string", defaultValue: '"#e5484d"', description: "Progress fill color." },
      { name: "onConfirm", type: "() => void", defaultValue: "undefined", description: "Called when hold completes." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "agent-steps",
    name: "Agent Steps",
    category: "interactive",
    group: "ai",
    description:
      "Animated step-by-step execution tracker with progress bar, spinner/check states, and step metadata.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { AgentSteps } from "kyn-ui";

export function Example() {
  return (
    <AgentSteps
      title="Agent"
      steps={[
        { label: "Read files", detail: "12 files" },
        { label: "Plan changes", detail: "3 steps" },
        { label: "Write code", detail: "+48 lines" },
        { label: "Run tests", detail: "9 of 9" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/agent-steps/agent-steps.tsx",
    props: [
      { name: "steps", type: "AgentStepItem[]", defaultValue: "required", description: "List of steps ({ id?, label, detail?, status? })." },
      { name: "title", type: "string", defaultValue: '"Agent"', description: "Card heading." },
      { name: "showAction", type: "boolean", defaultValue: "true", description: "Shows built-in Run/Repeat button." },
      { name: "stepDuration", type: "number", defaultValue: "900", description: "Milliseconds per step in demo mode." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "activity-bars",
    name: "Activity Bars",
    category: "interactive",
    group: "charts",
    description:
      "Staggered spring bar chart with hover/focus inspection and optional Web Audio tones.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ActivityBars } from "kyn-ui";

export function Example() {
  return (
    <ActivityBars
      title="Activity"
      subtitle="Week"
      unit="min"
      bars={[
        { label: "Mon", value: 35 },
        { label: "Tue", value: 60 },
        { label: "Wed", value: 45 },
        { label: "Thu", value: 80 },
        { label: "Fri", value: 95 },
      ]}
    />
  );
}`,
    sourcePath: "src/components/activity-bars/activity-bars.tsx",
    props: [
      { name: "bars", type: "ActivityBarItem[]", defaultValue: "required", description: "Bars ({ id?, label, value, color? }) to render." },
      { name: "title", type: "string", defaultValue: '"Activity"', description: "Card heading." },
      { name: "subtitle", type: "string", defaultValue: '"Week"', description: "Default header readout." },
      { name: "unit", type: "string", defaultValue: '"min"', description: "Unit suffix on hover/focus." },
      { name: "barColor", type: "string", defaultValue: '"#f5c542"', description: "Default bar fill color." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "goal-gauge",
    name: "Goal Gauge",
    category: "interactive",
    group: "charts",
    description:
      "Semi-circular SVG progress gauge with animated arc sweep, numeric readout, and replay control.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { GoalGauge } from "kyn-ui";

export function Example() {
  return <GoalGauge title="Monthly goal" value={72} />;
}`,
    sourcePath: "src/components/goal-gauge/goal-gauge.tsx",
    props: [
      { name: "value", type: "number", defaultValue: "72", description: "Target percentage (0–100)." },
      { name: "title", type: "string", defaultValue: '"Monthly goal"', description: "Card heading." },
      { name: "color", type: "string", defaultValue: '"#3ecf8e"', description: "Arc stroke color." },
      { name: "showReplay", type: "boolean", defaultValue: "true", description: "Shows replay button." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "liquid-switch",
    name: "Liquid Switch",
    category: "interactive",
    group: "controls",
    description:
      "Tactile toggle switch with a stretching thumb on press and spring-animated state transitions.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { LiquidSwitch } from "kyn-ui";

export function Example() {
  return <LiquidSwitch ariaLabel="Focus mode" defaultChecked={false} />;
}`,
    sourcePath: "src/components/liquid-switch/liquid-switch.tsx",
    props: [
      { name: "checked", type: "boolean", defaultValue: "undefined", description: "Controlled checked state." },
      { name: "defaultChecked", type: "boolean", defaultValue: "false", description: "Initial uncontrolled state." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", defaultValue: "undefined", description: "Callback on toggle." },
      { name: "activeColor", type: "string", defaultValue: '"#3ecf8e"', description: "Track color when checked." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables interaction." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "verification-code",
    name: "Verification Code",
    category: "interactive",
    group: "controls",
    description:
      "One-time passcode (OTP) input with spring digit lift, success/error states, and shake feedback.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { VerificationCode } from "kyn-ui";

export function Example() {
  return <VerificationCode length={4} expectedCode="1234" />;
}`,
    sourcePath: "src/components/verification-code/verification-code.tsx",
    props: [
      { name: "length", type: "number", defaultValue: "4", description: "Number of digit slots." },
      { name: "expectedCode", type: "string", defaultValue: "undefined", description: "Optional code for built-in validation." },
      { name: "onComplete", type: "(code: string) => void", defaultValue: "undefined", description: "Called when all digits are entered." },
      { name: "status", type: '"idle" | "success" | "error"', defaultValue: "undefined", description: "External validation state." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "magnetic-button",
    name: "Magnetic Button",
    category: "interactive",
    group: "effects",
    description:
      "Button that subtly pulls toward the pointer within a configurable radius using spring physics.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { MagneticButton } from "kyn-ui";

export function Example() {
  return <MagneticButton>Come closer</MagneticButton>;
}`,
    sourcePath: "src/components/magnetic-button/magnetic-button.tsx",
    props: [
      { name: "children", type: "React.ReactNode", defaultValue: '"Come closer"', description: "Button content." },
      { name: "radius", type: "number", defaultValue: "170", description: "Attraction radius in pixels." },
      { name: "strength", type: "number", defaultValue: "0.4", description: "Pull multiplier (0–1)." },
      { name: "onClick", type: "() => void", defaultValue: "undefined", description: "Click handler." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "notification-stack",
    name: "Notification Stack",
    category: "interactive",
    group: "overlays",
    description:
      "Collapsible stack of notification cards that fans out with spring physics on click or keyboard activation.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { NotificationStack } from "kyn-ui";

export function Example() {
  return (
    <NotificationStack
      items={[
        { icon: "M", title: "New comment", description: "Ana replied", time: "now", accentColor: "#8b7cff" },
        { icon: "R", title: "Release live", description: "v1.0 deployed", time: "5m", accentColor: "#3ecf8e" },
        { icon: "$", title: "Payment received", description: "$120.00", time: "1h", accentColor: "#f5c542" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/notification-stack/notification-stack.tsx",
    props: [
      { name: "items", type: "NotificationItem[]", defaultValue: "required", description: "Up to 3 notification items." },
      { name: "expanded", type: "boolean", defaultValue: "undefined", description: "Controlled expanded state." },
      { name: "defaultExpanded", type: "boolean", defaultValue: "false", description: "Initial expanded state." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "chat-box",
    name: "Chat",
    category: "interactive",
    group: "ai",
    description:
      "Compact conversational thread with auto-resizing composer, typing indicator, and keyboard submission.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ChatBox } from "kyn-ui";

export function Example() {
  return (
    <ChatBox
      defaultMessages={[{ role: "assistant", content: "Hello! How can I help?" }]}
      onSendMessage={async () => "Here is a sample reply."}
    />
  );
}`,
    sourcePath: "src/components/chat-box/chat-box.tsx",
    props: [
      { name: "messages", type: "ChatMessage[]", defaultValue: "undefined", description: "Controlled messages array." },
      { name: "defaultMessages", type: "ChatMessage[]", defaultValue: "[]", description: "Initial messages." },
      { name: "onSendMessage", type: "(text) => string | void | Promise<...>", defaultValue: "undefined", description: "Handles sent messages." },
      { name: "isTyping", type: "boolean", defaultValue: "false", description: "Shows typing dots." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "ai-response",
    name: "AI Response",
    category: "interactive",
    group: "ai",
    description:
      "Streaming AI output card with animated conic orb, thinking phase, word-by-word reveal, stop, and copy.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { AIResponse } from "kyn-ui";

export function Example() {
  return (
    <AIResponse responseText="This is a sample response streaming word by word." />
  );
}`,
    sourcePath: "src/components/ai-response/ai-response.tsx",
    props: [
      { name: "responseText", type: "string", defaultValue: "required", description: "Text to stream word by word." },
      { name: "title", type: "string", defaultValue: '"AI Response"', description: "Card heading." },
      { name: "thinkingDelay", type: "number", defaultValue: "900", description: "Thinking phase delay (ms)." },
      { name: "wordInterval", type: "number", defaultValue: "85", description: "Delay between words (ms)." },
      { name: "labels", type: "{ generate?, generateAgain?, stop?, copy?, copied?, interrupted? }", defaultValue: "English defaults", description: "Custom button and status text." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "button",
    name: "Button",
    category: "primitive",
    group: "controls",
    description:
      "Spring-pressed button primitive with primary, secondary, ghost, and danger variants.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Button } from "kyn-ui";

export function Example() {
  return <Button variant="primary">Save changes</Button>;
}`,
    sourcePath: "src/components/button/button.tsx",
    props: [
      { name: "variant", type: '"primary" | "secondary" | "ghost" | "danger"', defaultValue: '"primary"', description: "Visual style." },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Button size." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio click tone." },
    ],
  },
  {
    slug: "input",
    name: "Input",
    category: "primitive",
    group: "controls",
    description:
      "Clean text input primitive with label, helper hint, and error state.",
    installCommand: "npm install kyn-ui",
    usageCode: `import { Input } from "kyn-ui";

export function Example() {
  return <Input label="Project name" placeholder="kyn-ui" />;
}`,
    sourcePath: "src/components/input/input.tsx",
    props: [
      { name: "label", type: "string", defaultValue: "undefined", description: "Optional field label." },
      { name: "hint", type: "string", defaultValue: "undefined", description: "Helper text below input." },
      { name: "error", type: "string", defaultValue: "undefined", description: "Error message and highlight." },
    ],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "primitive",
    group: "controls",
    description:
      "Accessible checkbox primitive with spring-animated checkmark, optional description, and sound.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Checkbox } from "kyn-ui";

export function Example() {
  return <Checkbox label="Enable notifications" defaultChecked />;
}`,
    sourcePath: "src/components/checkbox/checkbox.tsx",
    props: [
      { name: "checked", type: "boolean", defaultValue: "undefined", description: "Controlled checked state." },
      { name: "defaultChecked", type: "boolean", defaultValue: "false", description: "Initial state." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", defaultValue: "undefined", description: "Change handler." },
      { name: "label", type: "string", defaultValue: "undefined", description: "Label text." },
      { name: "description", type: "string", defaultValue: "undefined", description: "Secondary description." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    category: "primitive",
    group: "overlays",
    description:
      "Compact pill badge for status indicators, tags, and counts.",
    installCommand: "npm install kyn-ui",
    usageCode: `import { Badge } from "kyn-ui";

export function Example() {
  return <Badge variant="success">Ready</Badge>;
}`,
    sourcePath: "src/components/badge/badge.tsx",
    props: [
      { name: "variant", type: '"neutral" | "accent" | "success" | "warning" | "danger"', defaultValue: '"neutral"', description: "Color variant." },
    ],
  },
  {
    slug: "card",
    name: "Card",
    category: "primitive",
    group: "navigation",
    description:
      "Surface container with consistent Kyn UI radius, border, and elevation tokens.",
    installCommand: "npm install kyn-ui",
    usageCode: `import { Card, CardHeader, CardTitle, CardDescription } from "kyn-ui";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Title</CardTitle>
      </CardHeader>
      <CardDescription>Clean surface container.</CardDescription>
    </Card>
  );
}`,
    sourcePath: "src/components/card/card.tsx",
    props: [
      { name: "padding", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Inner padding." },
    ],
  },
  {
    slug: "activity-heatmap",
    name: "Activity Heatmap",
    category: "interactive",
    group: "charts",
    description:
      "Weekly activity grid where hovering, focusing, or tapping any day reveals its value with spring scaling and optional Web Audio feedback.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ActivityHeatmap } from "kyn-ui";

export function Example() {
  return (
    <ActivityHeatmap
      title="Activity"
      unit="commits"
      data={[
        { date: "2026-01-01", value: 4 },
        { date: "2026-01-02", value: 9 },
        { date: "2026-01-03", value: 2 },
      ]}
    />
  );
}`,
    sourcePath: "src/components/activity-heatmap/activity-heatmap.tsx",
    props: [
      { name: "data", type: "ActivityHeatmapDay[]", defaultValue: "required", description: "Daily entries ({ id?, date, value, label? })." },
      { name: "title", type: "string", defaultValue: '"Activity heatmap"', description: "Card heading." },
      { name: "subtitle", type: "string", defaultValue: "total + unit", description: "Default header readout when no cell is active." },
      { name: "unit", type: "string", defaultValue: '"actions"', description: "Unit suffix shown next to the day value." },
      { name: "accentColor", type: "string", defaultValue: '"#3ecf8e"', description: "Base accent color for active cells." },
      { name: "rows", type: "number", defaultValue: "7", description: "Rows per column (7 for a week)." },
      { name: "showLegend", type: "boolean", defaultValue: "true", description: "Shows the Less / More intensity legend." },
      { name: "legendLabels", type: "{ less: string; more: string }", defaultValue: '{ less: "Less", more: "More" }', description: "Custom legend labels." },
      { name: "onDaySelect", type: "(day: ActivityHeatmapDay | null) => void", defaultValue: "undefined", description: "Callback when a day is clicked or toggled." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "line-chart",
    name: "Line Chart",
    category: "interactive",
    group: "charts",
    description:
      "Smooth SVG line chart with a spring-animated cursor marker, rolling digit counter, keyboard scrubbing, and optional Web Audio feedback.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { LineChart } from "kyn-ui";

export function Example() {
  return (
    <LineChart
      title="Weekly revenue"
      unit="k"
      data={[
        { label: "Mon", value: 24 },
        { label: "Tue", value: 38 },
        { label: "Wed", value: 31 },
        { label: "Thu", value: 52 },
        { label: "Fri", value: 64 },
      ]}
    />
  );
}`,
    sourcePath: "src/components/line-chart/line-chart.tsx",
    props: [
      { name: "data", type: "LineChartPoint[]", defaultValue: "required", description: "Ordered points ({ id?, label, value })." },
      { name: "title", type: "string", defaultValue: '"Line chart"', description: "Card heading." },
      { name: "unit", type: "string", defaultValue: '""', description: "Unit suffix next to rolling digits." },
      { name: "color", type: "string", defaultValue: '"#3ecf8e"', description: "Line, area, and marker accent color." },
      { name: "showArea", type: "boolean", defaultValue: "true", description: "Shows subtle gradient fill under the line." },
      { name: "showLabels", type: "boolean", defaultValue: "true", description: "Shows start, mid, and end X-axis labels." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback when scrubbing." },
    ],
  },
  {
    slug: "ranking-bars",
    name: "Ranking",
    category: "interactive",
    group: "charts",
    description: "Animated leaderboard bars that smoothly reorder when values change.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { RankingBars } from "kyn-ui";

export function Example() {
  return (
    <RankingBars
      title="Top frameworks"
      items={[
        { id: "a", label: "Next.js", value: 92 },
        { id: "b", label: "Motion", value: 84 },
        { id: "c", label: "Tailwind", value: 78 },
      ]}
    />
  );
}`,
    sourcePath: "src/components/ranking-bars/ranking-bars.tsx",
    props: [
      { name: "items", type: "RankingItem[]", defaultValue: "required", description: "Items ({ id, label, value, color? }) to sort." },
      { name: "title", type: "string", defaultValue: '"Ranking"', description: "Card heading." },
      { name: "unit", type: "string", defaultValue: '""', description: "Optional value suffix." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "file-upload",
    name: "File Upload",
    category: "interactive",
    group: "controls",
    description: "Dropzone that expands on drag-over and shows animated upload progress.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { FileUpload } from "kyn-ui";

export function Example() {
  return <FileUpload onFilesSelected={(files) => console.log(files)} />;
}`,
    sourcePath: "src/components/file-upload/file-upload.tsx",
    props: [
      { name: "accept", type: "string", defaultValue: "undefined", description: "Accepted file MIME/extensions." },
      { name: "multiple", type: "boolean", defaultValue: "true", description: "Allow multiple files." },
      { name: "label", type: "string", defaultValue: '"Drop files here or click to browse"', description: "Primary prompt." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "command-bar",
    name: "Command Bar",
    category: "interactive",
    group: "navigation",
    description: "Ctrl+K / Cmd+K command palette with instant search and arrow-key navigation.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { CommandBar } from "kyn-ui";

export function Example() {
  return (
    <CommandBar
      items={[
        { id: "theme", label: "Toggle theme", hint: "T" },
        { id: "docs", label: "Open docs", hint: "D" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/command-bar/command-bar.tsx",
    props: [
      { name: "items", type: "CommandItem[]", defaultValue: "required", description: "Commands ({ id, label, hint?, onSelect? })." },
      { name: "shortcut", type: "boolean", defaultValue: "true", description: "Enables Ctrl+K / Cmd+K shortcut." },
      { name: "selectedLabel", type: "string", defaultValue: '"Selected:"', description: "Prefix before the last selected command." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "spring-tabs",
    name: "Tabs",
    category: "interactive",
    group: "navigation",
    description: "Segmented tab bar where the active pill slides smoothly with spring physics.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SpringTabs } from "kyn-ui";

export function Example() {
  return (
    <SpringTabs
      tabs={[
        { id: "overview", label: "Overview", content: "Overview panel" },
        { id: "tokens", label: "Tokens", content: "CSS variables panel" },
        { id: "code", label: "Code", content: "Usage snippet" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/spring-tabs/spring-tabs.tsx",
    props: [
      { name: "tabs", type: "SpringTabItem[]", defaultValue: "required", description: "Tabs ({ id, label, content? })." },
      { name: "value", type: "string", defaultValue: "undefined", description: "Controlled active tab id." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "quantity-selector",
    name: "Quantity Selector",
    category: "interactive",
    group: "controls",
    description: "Numeric stepper with rolling digits and press-and-hold acceleration.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { QuantitySelector } from "kyn-ui";

export function Example() {
  return <QuantitySelector defaultValue={1} min={0} max={99} />;
}`,
    sourcePath: "src/components/quantity-selector/quantity-selector.tsx",
    props: [
      { name: "value", type: "number", defaultValue: "undefined", description: "Controlled quantity." },
      { name: "defaultValue", type: "number", defaultValue: "1", description: "Initial quantity." },
      { name: "min", type: "number", defaultValue: "0", description: "Minimum value." },
      { name: "max", type: "number", defaultValue: "999", description: "Maximum value." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "dock",
    name: "Dock",
    category: "interactive",
    group: "navigation",
    description: "Interactive icon dock that magnifies items smoothly as the pointer approaches.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Dock } from "kyn-ui";

export function Example() {
  return (
    <Dock
      items={[
        { id: "home", label: "Home", icon: "H" },
        { id: "search", label: "Search", icon: "S" },
        { id: "settings", label: "Settings", icon: "G" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/dock/dock.tsx",
    props: [
      { name: "items", type: "DockItem[]", defaultValue: "required", description: "Dock items ({ id, label, icon, onClick? })." },
      { name: "baseSize", type: "number", defaultValue: "44", description: "Idle icon size in px." },
      { name: "maxSize", type: "number", defaultValue: "68", description: "Magnified icon size in px." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "confetti-button",
    name: "Confetti",
    category: "interactive",
    group: "effects",
    description: "Button that bursts spring-animated confetti particles from its click point.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ConfettiButton } from "kyn-ui";

export function Example() {
  return <ConfettiButton>Celebrate</ConfettiButton>;
}`,
    sourcePath: "src/components/confetti-button/confetti-button.tsx",
    props: [
      { name: "children", type: "React.ReactNode", defaultValue: '"Celebrate"', description: "Button label." },
      { name: "particleCount", type: "number", defaultValue: "24", description: "Particles per burst." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "image-compare",
    name: "Image Compare",
    category: "interactive",
    group: "effects",
    description: "Before/after comparison container with a draggable and keyboard-accessible divider.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ImageCompare } from "kyn-ui";

export function Example() {
  return (
    <ImageCompare
      before={<div className="h-full w-full bg-neutral-800" />}
      after={<div className="h-full w-full bg-emerald-600" />}
    />
  );
}`,
    sourcePath: "src/components/image-compare/image-compare.tsx",
    props: [
      { name: "before", type: "React.ReactNode", defaultValue: "required", description: "Left / before layer." },
      { name: "after", type: "React.ReactNode", defaultValue: "required", description: "Right / after layer." },
      { name: "defaultPosition", type: "number", defaultValue: "50", description: "Initial split percentage (0–100)." },
      { name: "beforeLabel", type: "string", defaultValue: '"Before"', description: "Text badge shown on the before side." },
      { name: "afterLabel", type: "string", defaultValue: '"After"', description: "Text badge shown on the after side." },
      { name: "showLabels", type: "boolean", defaultValue: "true", description: "Shows or hides the corner labels." },
    ],
  },
  {
    slug: "action-approval",
    name: "Action Approval",
    category: "interactive",
    group: "ai",
    description: "AI agent permission prompt with command preview and Approve / Reject actions.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ActionApproval } from "kyn-ui";

export function Example() {
  return (
    <ActionApproval
      title="Run database migration"
      description="The agent wants to apply 2 pending migrations."
      command="npx prisma migrate deploy"
    />
  );
}`,
    sourcePath: "src/components/action-approval/action-approval.tsx",
    props: [
      { name: "title", type: "string", defaultValue: "required", description: "Action title." },
      { name: "eyebrow", type: "string", defaultValue: '"Agent permission"', description: "Small label above the title." },
      { name: "description", type: "string", defaultValue: "required", description: "Action details." },
      { name: "command", type: "string", defaultValue: "undefined", description: "Optional command preview." },
      { name: "labels", type: "{ approve?, reject?, approved?, rejected?, reset? }", defaultValue: "English defaults", description: "Custom button and badge text." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "context-meter",
    name: "Context Meter",
    category: "interactive",
    group: "ai",
    description: "Context window usage meter showing consumed tokens, percentage, and threshold color.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ContextMeter } from "kyn-ui";

export function Example() {
  return <ContextMeter used={74000} limit={128000} />;
}`,
    sourcePath: "src/components/context-meter/context-meter.tsx",
    props: [
      { name: "used", type: "number", defaultValue: "required", description: "Consumed tokens." },
      { name: "limit", type: "number", defaultValue: "required", description: "Maximum token limit." },
      { name: "title", type: "string", defaultValue: '"Context window"', description: "Card heading." },
      { name: "unit", type: "string", defaultValue: '"tokens"', description: "Token unit label." },
      { name: "remainingLabel", type: "string", defaultValue: '"remaining"', description: "Suffix for remaining count." },
    ],
  },
  {
    slug: "conversion-funnel",
    name: "Conversion Funnel",
    category: "interactive",
    group: "charts",
    description:
      "Multi-stage funnel showing proportional bars and step-to-step drop-off loss between stages.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ConversionFunnel } from "kyn-ui";

export function Example() {
  return (
    <ConversionFunnel
      title="Signup funnel"
      stages={[
        { label: "Visited", value: 4000 },
        { label: "Started signup", value: 2480 },
        { label: "Verified email", value: 1620 },
        { label: "Activated", value: 940 },
      ]}
    />
  );
}`,
    sourcePath: "src/components/conversion-funnel/conversion-funnel.tsx",
    props: [
      { name: "stages", type: "FunnelStage[]", defaultValue: "required", description: "Ordered stages ({ id?, label, value, color? })." },
      { name: "title", type: "string", defaultValue: '"Conversion funnel"', description: "Card heading." },
      { name: "barColor", type: "string", defaultValue: '"#3ecf8e"', description: "Default stage bar color." },
      { name: "formatValue", type: "(value: number) => string", defaultValue: "toLocaleString", description: "Formats stage counts." },
      { name: "labels", type: "{ overall?, lost?, retained? }", defaultValue: "English defaults", description: "Custom text suffixes for conversion & drop-off." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "metric-card",
    name: "Metric Card",
    category: "interactive",
    group: "charts",
    description: "KPI card with animated counting number, trend delta badge, and SVG sparkline.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { MetricCard } from "kyn-ui";

export function Example() {
  return (
    <MetricCard
      title="Monthly recurring revenue"
      prefix="$"
      value={48290}
      delta="+18.4%"
      sparkline={[18, 24, 21, 32, 39, 44, 48]}
    />
  );
}`,
    sourcePath: "src/components/metric-card/metric-card.tsx",
    props: [
      { name: "title", type: "string", defaultValue: "required", description: "Metric label." },
      { name: "value", type: "number", defaultValue: "required", description: "Target numeric value." },
      { name: "delta", type: "string", defaultValue: "undefined", description: "Delta badge text." },
      { name: "sparkline", type: "number[]", defaultValue: "[]", description: "Sparkline data points." },
    ],
  },
  {
    slug: "timeline",
    name: "Timeline",
    category: "interactive",
    group: "charts",
    description: "Chronological event list where clicking or activating any item expands its details.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Timeline } from "kyn-ui";

export function Example() {
  return (
    <Timeline
      events={[
        { id: "1", title: "Release v1.0", time: "10:00", summary: "Initial deploy", details: "All checks passed." },
      ]}
    />
  );
}`,
    sourcePath: "src/components/timeline/timeline.tsx",
    props: [
      { name: "events", type: "TimelineEvent[]", defaultValue: "required", description: "List of events ({ id, title, time, summary, details })." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "date-range-calendar",
    name: "Calendar",
    category: "interactive",
    group: "controls",
    description: "Monthly calendar supporting drag-to-select date ranges and month navigation.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { DateRangeCalendar } from "kyn-ui";

export function Example() {
  return <DateRangeCalendar initialMonth="2026-12" />;
}`,
    sourcePath: "src/components/date-range-calendar/date-range-calendar.tsx",
    props: [
      { name: "initialMonth", type: "string", defaultValue: '"2026-12"', description: "Initial YYYY-MM month." },
      { name: "locale", type: "string", defaultValue: '"en-US"', description: "Locale for month/year formatting (e.g. pt-BR)." },
      { name: "weekdays", type: "string[]", defaultValue: '["Su",...]', description: "7 weekday column headers." },
      { name: "labels", type: "{ start?, end? }", defaultValue: '{ start: "Start", end: "End" }', description: "Footer placeholder labels." },
      { name: "onRangeChange", type: "(range: DateRange) => void", defaultValue: "undefined", description: "Callback on range change." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "reorder-list",
    name: "Reorder List",
    category: "interactive",
    group: "controls",
    description: "Drag-and-drop list with spring physics and accessible up/down keyboard buttons.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ReorderList } from "kyn-ui";

export function Example() {
  return (
    <ReorderList
      items={[
        { id: "1", label: "Design tokens" },
        { id: "2", label: "Spring physics" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/reorder-list/reorder-list.tsx",
    props: [
      { name: "items", type: "ReorderListItem[]", defaultValue: "required", description: "Items ({ id, label, meta? })." },
      { name: "onReorder", type: "(items) => void", defaultValue: "undefined", description: "Called when order changes." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "password-strength",
    name: "Password Strength",
    category: "interactive",
    group: "controls",
    description: "Password field with live strength meter and animated requirement checklist.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { PasswordStrength } from "kyn-ui";

export function Example() {
  return <PasswordStrength title="Create password" />;
}`,
    sourcePath: "src/components/password-strength/password-strength.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Create password"', description: "Card heading." },
      { name: "minLength", type: "number", defaultValue: "8", description: "Minimum length rule." },
      { name: "labels", type: "{ show?, hide?, empty?, weak?, fair?, good?, strong?, minLength?, uppercase?, number?, symbol? }", defaultValue: "English defaults", description: "Custom strength and rule labels." },
    ],
  },
  {
    slug: "slide-to-confirm",
    name: "Slide to Confirm",
    category: "interactive",
    group: "controls",
    description: "Draggable pill handle that springs back if released before reaching the end.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SlideToConfirm } from "kyn-ui";

export function Example() {
  return <SlideToConfirm label="Slide to pay" confirmedLabel="Paid" />;
}`,
    sourcePath: "src/components/slide-to-confirm/slide-to-confirm.tsx",
    props: [
      { name: "label", type: "string", defaultValue: '"Slide to confirm"', description: "Idle prompt." },
      { name: "confirmedLabel", type: "string", defaultValue: '"Confirmed"', description: "Completed text." },
      { name: "onConfirm", type: "() => void", defaultValue: "undefined", description: "Called on completion." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "scroll-reveal",
    name: "Scroll Reveal",
    category: "interactive",
    group: "effects",
    description: "Viewport-triggered spring reveal wrapper respecting reduced-motion preferences.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ScrollReveal } from "kyn-ui";

export function Example() {
  return (
    <ScrollReveal>
      <div>Revealed on scroll</div>
    </ScrollReveal>
  );
}`,
    sourcePath: "src/components/scroll-reveal/scroll-reveal.tsx",
    props: [
      { name: "offsetY", type: "number", defaultValue: "20", description: "Initial vertical offset in px." },
      { name: "delay", type: "number", defaultValue: "0", description: "Delay in seconds." },
      { name: "once", type: "boolean", defaultValue: "true", description: "Trigger only once." },
    ],
  },
  {
    slug: "scramble-text",
    name: "Scramble Text",
    category: "interactive",
    group: "effects",
    description: "Kinetic text reveal where glyphs scramble before locking into the target phrase.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ScrambleText } from "kyn-ui";

export function Example() {
  return <ScrambleText text="KYN DESIGN SYSTEM" />;
}`,
    sourcePath: "src/components/scramble-text/scramble-text.tsx",
    props: [
      { name: "text", type: "string", defaultValue: "required", description: "Target phrase." },
      { name: "speed", type: "number", defaultValue: "32", description: "Frame interval in ms." },
      { name: "triggerOnHover", type: "boolean", defaultValue: "true", description: "Re-scramble on hover." },
    ],
  },
  {
    slug: "glow-grid",
    name: "Glow Border Grid",
    category: "interactive",
    group: "effects",
    description: "Multi-card grid where a shared radial glow tracks the cursor across card borders.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { GlowGrid } from "kyn-ui";

export function Example() {
  return (
    <GlowGrid
      items={[
        { id: "1", title: "Fast", description: "60fps springs" },
        { id: "2", title: "Typed", description: "Full TypeScript" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/glow-grid/glow-grid.tsx",
    props: [
      { name: "items", type: "GlowGridItem[]", defaultValue: "required", description: "Cards ({ id, title, description })." },
      { name: "glowColor", type: "string", defaultValue: '"#3ecf8e"', description: "Border glow color." },
    ],
  },
  {
    slug: "vector-field",
    name: "Vector Field",
    category: "interactive",
    group: "effects",
    description: "2D Canvas grid of micro-dashes that smoothly orient toward the cursor with spring damping.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { VectorField } from "kyn-ui";

export function Example() {
  return (
    <VectorField className="h-[300px] rounded-2xl border p-6">
      <h2>Interactive canvas</h2>
    </VectorField>
  );
}`,
    sourcePath: "src/components/vector-field/vector-field.tsx",
    props: [
      { name: "color", type: "string", defaultValue: '"#8b7cff"', description: "Accent color for active dashes near the cursor." },
      { name: "spacing", type: "number", defaultValue: "44", description: "Grid spacing in CSS pixels." },
      { name: "radius", type: "number", defaultValue: "220", description: "Cursor influence radius in CSS pixels." },
      { name: "theme", type: '"auto" | "dark" | "light"', defaultValue: '"auto"', description: "Theme mode; auto watches html.light." },
    ],
  },
  {
    slug: "tag-input",
    name: "Tag Input",
    category: "primitive",
    group: "controls",
    description: "Tokenized input where Enter creates spring-animated tag chips and Backspace removes them.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { TagInput } from "kyn-ui";

export function Example() {
  return <TagInput label="Keywords" defaultValue={["react", "motion"]} />;
}`,
    sourcePath: "src/components/tag-input/tag-input.tsx",
    props: [
      { name: "value", type: "string[]", defaultValue: "undefined", description: "Controlled tags array." },
      { name: "defaultValue", type: "string[]", defaultValue: '["react", "motion"]', description: "Initial tags." },
      { name: "label", type: "string", defaultValue: "undefined", description: "Optional field label." },
      { name: "maxTags", type: "number", defaultValue: "undefined", description: "Maximum number of tags allowed." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "marquee",
    name: "Marquee",
    category: "interactive",
    group: "effects",
    description: "Continuous scrolling strip that pauses smoothly on hover or keyboard focus.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Marquee } from "kyn-ui";

export function Example() {
  return (
    <Marquee
      items={[
        { id: "1", label: "Spring Physics", meta: "Motion" },
        { id: "2", label: "Dark & Light", meta: "--kyn-*" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/marquee/marquee.tsx",
    props: [
      { name: "items", type: "MarqueeItem[]", defaultValue: "5 items", description: "Pill items to scroll." },
      { name: "speed", type: "number", defaultValue: "20", description: "Loop duration in seconds." },
      { name: "pauseOnHover", type: "boolean", defaultValue: "true", description: "Pause scroll on hover/focus." },
      { name: "reverse", type: "boolean", defaultValue: "false", description: "Reverse scroll direction." },
    ],
  },
  {
    slug: "combobox",
    name: "Combobox",
    category: "primitive",
    group: "controls",
    description: "Searchable select input with instant filtering, keyboard navigation, and spring menu.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Combobox } from "kyn-ui";

export function Example() {
  return <Combobox label="Framework" />;
}`,
    sourcePath: "src/components/combobox/combobox.tsx",
    props: [
      { name: "options", type: "ComboboxOption[]", defaultValue: "5 options", description: "Selectable options." },
      { name: "value", type: "string", defaultValue: "undefined", description: "Controlled value." },
      { name: "placeholder", type: "string", defaultValue: '"Search framework..."', description: "Search input placeholder." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "spotlight-card",
    name: "Spotlight Card",
    category: "interactive",
    group: "effects",
    description: "Surface card with a soft spring-tracked radial spotlight following the pointer.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SpotlightCard } from "kyn-ui";

export function Example() {
  return (
    <SpotlightCard
      eyebrow="Interactive"
      title="Spotlight Surface"
      description="Move your pointer across this card."
    />
  );
}`,
    sourcePath: "src/components/spotlight-card/spotlight-card.tsx",
    props: [
      { name: "eyebrow", type: "string", defaultValue: '"Interactive"', description: "Small uppercase label." },
      { name: "title", type: "string", defaultValue: '"Spotlight Surface"', description: "Card title." },
      { name: "spotlightColor", type: "string", defaultValue: '"rgba(139, 124, 255, 0.16)"', description: "Radial spotlight color." },
    ],
  },
  {
    slug: "segmented-control",
    name: "Segmented Control",
    category: "primitive",
    group: "navigation",
    description: "Compact pill selector with a spring-sliding active indicator and arrow-key support.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SegmentedControl } from "kyn-ui";

export function Example() {
  return (
    <SegmentedControl
      options={[
        { id: "day", label: "Day" },
        { id: "week", label: "Week" },
        { id: "month", label: "Month" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/segmented-control/segmented-control.tsx",
    props: [
      { name: "options", type: "SegmentedOption[]", defaultValue: "Day/Week/Month", description: "Segment options." },
      { name: "value", type: "string", defaultValue: "undefined", description: "Controlled active id." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "copy-field",
    name: "Copy Field",
    category: "primitive",
    group: "controls",
    description: "Read-only monospace field with one-click copy and animated check feedback.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { CopyField } from "kyn-ui";

export function Example() {
  return <CopyField label="Share URL" value="https://kyn-ui.rodrigobueno.dev" />;
}`,
    sourcePath: "src/components/copy-field/copy-field.tsx",
    props: [
      { name: "value", type: "string", defaultValue: '"https://kyn-ui.rodrigobueno.dev"', description: "Text to copy." },
      { name: "label", type: "string", defaultValue: "undefined", description: "Optional label." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "avatar-group",
    name: "Avatar Group",
    category: "primitive",
    group: "overlays",
    description: "Overlapping circular avatar stack that fans apart smoothly with spring physics on hover.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { AvatarGroup } from "kyn-ui";

export function Example() {
  return <AvatarGroup max={4} />;
}`,
    sourcePath: "src/components/avatar-group/avatar-group.tsx",
    props: [
      { name: "items", type: "AvatarGroupItem[]", defaultValue: "5 items", description: "Avatar entries." },
      { name: "max", type: "number", defaultValue: "4", description: "Max avatars before +N badge." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "progress-bar",
    name: "Progress Bar",
    category: "primitive",
    group: "overlays",
    description: "Spring-animated progress bar with percentage label and indeterminate mode.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ProgressBar } from "kyn-ui";

export function Example() {
  return <ProgressBar label="Upload progress" value={64} />;
}`,
    sourcePath: "src/components/progress-bar/progress-bar.tsx",
    props: [
      { name: "value", type: "number", defaultValue: "64", description: "Current progress value." },
      { name: "max", type: "number", defaultValue: "100", description: "Maximum value." },
      { name: "indeterminate", type: "boolean", defaultValue: "false", description: "Continuous loading animation." },
      { name: "color", type: "string", defaultValue: '"#8b7cff"', description: "Fill bar color." },
    ],
  },
  {
    slug: "breadcrumbs",
    name: "Breadcrumbs",
    category: "primitive",
    group: "navigation",
    description: "Accessible navigation trail with customizable separator and current-page state.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Breadcrumbs } from "kyn-ui";

export function Example() {
  return (
    <Breadcrumbs
      items={[
        { id: "1", label: "Home", href: "/" },
        { id: "2", label: "Components", href: "#gallery" },
        { id: "3", label: "Breadcrumbs" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/breadcrumbs/breadcrumbs.tsx",
    props: [
      { name: "items", type: "BreadcrumbItem[]", defaultValue: "3 items", description: "Breadcrumb links." },
      { name: "separator", type: "ReactNode", defaultValue: "ChevronRight", description: "Custom separator element." },
    ],
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "primitive",
    group: "navigation",
    description: "Page selector with a spring-sliding active pill and automatic ellipsis.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Pagination } from "kyn-ui";

export function Example() {
  return <Pagination totalPages={8} defaultPage={1} />;
}`,
    sourcePath: "src/components/pagination/pagination.tsx",
    props: [
      { name: "totalPages", type: "number", defaultValue: "5", description: "Total number of pages." },
      { name: "page", type: "number", defaultValue: "undefined", description: "Controlled active page." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "sortable-table",
    name: "Sortable Table",
    category: "interactive",
    group: "charts",
    description: "Column-sortable table where rows smoothly reorder with spring layout transitions.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SortableTable } from "kyn-ui";

export function Example() {
  return <SortableTable />;
}`,
    sourcePath: "src/components/sortable-table/sortable-table.tsx",
    props: [
      { name: "columns", type: "SortableColumn[]", defaultValue: "3 columns", description: "Table column definitions." },
      { name: "rows", type: "SortableRow[]", defaultValue: "4 rows", description: "Table row data." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "rating",
    name: "Rating",
    category: "interactive",
    group: "controls",
    description: "Star rating control with spring hover/select physics and keyboard arrow navigation.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Rating } from "kyn-ui";

export function Example() {
  return <Rating label="Rate experience" defaultValue={4} />;
}`,
    sourcePath: "src/components/rating/rating.tsx",
    props: [
      { name: "value", type: "number", defaultValue: "undefined", description: "Controlled rating value." },
      { name: "max", type: "number", defaultValue: "5", description: "Number of stars." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "color-swatch-picker",
    name: "Color Swatch Picker",
    category: "interactive",
    group: "controls",
    description: "Color swatch selector with a spring-sliding active ring and hex input.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ColorSwatchPicker } from "kyn-ui";

export function Example() {
  return <ColorSwatchPicker label="Accent color" />;
}`,
    sourcePath: "src/components/color-swatch-picker/color-swatch-picker.tsx",
    props: [
      { name: "colors", type: "string[]", defaultValue: "6 presets", description: "Preset hex swatches." },
      { name: "value", type: "string", defaultValue: "undefined", description: "Controlled hex color." },
      { name: "allowCustom", type: "boolean", defaultValue: "true", description: "Show hex text input." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "area-chart",
    name: "Area Chart",
    category: "interactive",
    group: "charts",
    description: "Gradient SVG area chart with animated stroke path and interactive point inspection.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { AreaChart } from "kyn-ui";

export function Example() {
  return <AreaChart title="Revenue trend" prefix="$" suffix="k" />;
}`,
    sourcePath: "src/components/area-chart/area-chart.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Revenue trend"', description: "Chart heading." },
      { name: "data", type: "AreaChartPoint[]", defaultValue: "7 points", description: "Series data points." },
      { name: "color", type: "string", defaultValue: '"#8b7cff"', description: "Stroke and gradient accent color." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "stacked-bar-chart",
    name: "Stacked Bar Chart",
    category: "interactive",
    group: "charts",
    description: "Multi-series stacked vertical bars with spring entrance, hover dimming, and legend.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { StackedBarChart } from "kyn-ui";

export function Example() {
  return <StackedBarChart title="Traffic by channel" />;
}`,
    sourcePath: "src/components/stacked-bar-chart/stacked-bar-chart.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Traffic by channel"', description: "Chart heading." },
      { name: "data", type: "StackedBarGroup[]", defaultValue: "4 groups", description: "Grouped bar segments." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "radar-chart",
    name: "Radar Chart",
    category: "interactive",
    group: "charts",
    description: "Polygonal radar chart with spring-scaled area and interactive vertex inspection.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { RadarChart } from "kyn-ui";

export function Example() {
  return <RadarChart title="Quality metrics" />;
}`,
    sourcePath: "src/components/radar-chart/radar-chart.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Quality metrics"', description: "Chart heading." },
      { name: "axes", type: "RadarAxis[]", defaultValue: "5 axes", description: "Radar axis values." },
      { name: "color", type: "string", defaultValue: '"#8b7cff"', description: "Polygon accent color." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "scatter-plot",
    name: "Scatter Plot",
    category: "interactive",
    group: "charts",
    description: "2D scatter plot with proportional spring-animated bubbles and point readout.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ScatterPlot } from "kyn-ui";

export function Example() {
  return <ScatterPlot title="Spend vs. Conversions" />;
}`,
    sourcePath: "src/components/scatter-plot/scatter-plot.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Spend vs. Conversions"', description: "Chart heading." },
      { name: "points", type: "ScatterPoint[]", defaultValue: "5 points", description: "Data points." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "treemap",
    name: "Treemap",
    category: "interactive",
    group: "charts",
    description: "Proportional treemap blocks with spring entrance for visualizing resource distribution.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Treemap } from "kyn-ui";

export function Example() {
  return <Treemap title="Resource allocation" />;
}`,
    sourcePath: "src/components/treemap/treemap.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Resource allocation"', description: "Chart heading." },
      { name: "items", type: "TreemapItem[]", defaultValue: "4 items", description: "Proportional blocks." },
      { name: "unit", type: "string", defaultValue: '"%"', description: "Value unit suffix." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "alert-banner",
    name: "Alert Banner",
    category: "primitive",
    group: "overlays",
    description: "Dismissible status banner with semantic variants and spring entrance/exit.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { AlertBanner } from "kyn-ui";

export function Example() {
  return (
    <AlertBanner
      variant="success"
      title="Deployment ready"
      description="Your latest build is live."
    />
  );
}`,
    sourcePath: "src/components/alert-banner/alert-banner.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Deployment ready"', description: "Banner heading." },
      { name: "variant", type: '"info" | "success" | "warning" | "danger"', defaultValue: '"info"', description: "Semantic style." },
      { name: "dismissible", type: "boolean", defaultValue: "true", description: "Show close button." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "empty-state",
    name: "Empty State",
    category: "primitive",
    group: "overlays",
    description: "Dashed empty-state container with icon, message, and spring CTA button.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { EmptyState } from "kyn-ui";

export function Example() {
  return <EmptyState title="No items yet" actionLabel="Create item" />;
}`,
    sourcePath: "src/components/empty-state/empty-state.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"No items yet"', description: "Empty state heading." },
      { name: "description", type: "string", defaultValue: "default text", description: "Supporting message." },
      { name: "actionLabel", type: "string", defaultValue: '"Create item"', description: "Primary button label." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "filter-chips",
    name: "Filter Chips",
    category: "primitive",
    group: "controls",
    description: "Multi-select pill filter bar with animated checkmarks and spring tap feedback.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { FilterChips } from "kyn-ui";

export function Example() {
  return <FilterChips />;
}`,
    sourcePath: "src/components/filter-chips/filter-chips.tsx",
    props: [
      { name: "items", type: "FilterChipItem[]", defaultValue: "4 items", description: "Filter chip options." },
      { name: "multiple", type: "boolean", defaultValue: "true", description: "Allow multiple active chips." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "sidebar-nav",
    name: "Sidebar Nav",
    category: "primitive",
    group: "navigation",
    description: "Collapsible vertical navigation rail with a spring-sliding active indicator.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SidebarNav } from "kyn-ui";

export function Example() {
  return <SidebarNav />;
}`,
    sourcePath: "src/components/sidebar-nav/sidebar-nav.tsx",
    props: [
      { name: "items", type: "SidebarNavItem[]", defaultValue: "5 items", description: "Navigation items." },
      { name: "collapsible", type: "boolean", defaultValue: "true", description: "Show collapse toggle." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "key-value-list",
    name: "Key Value List",
    category: "primitive",
    group: "navigation",
    description: "Aligned key-value summary card for metadata, deployments, or user details with copyable rows.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { KeyValueList } from "kyn-ui";

export function Example() {
  return <KeyValueList title="Deployment details" />;
}`,
    sourcePath: "src/components/key-value-list/key-value-list.tsx",
    props: [
      { name: "title", type: "string", defaultValue: '"Deployment details"', description: "Card header title." },
      { name: "items", type: "KeyValueItem[]", defaultValue: "4 items", description: "Key-value pairs." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "status-stepper",
    name: "Status Stepper",
    category: "interactive",
    group: "navigation",
    description: "Horizontal pipeline stepper with spring-animated progress connector and clickable stages.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { StatusStepper } from "kyn-ui";

export function Example() {
  return <StatusStepper defaultActiveIndex={2} />;
}`,
    sourcePath: "src/components/status-stepper/status-stepper.tsx",
    props: [
      { name: "steps", type: "StatusStepItem[]", defaultValue: "4 steps", description: "Pipeline step items." },
      { name: "activeIndex", type: "number", defaultValue: "undefined", description: "Controlled active step." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "side-drawer",
    name: "Side Drawer",
    category: "primitive",
    group: "overlays",
    description: "Spring-animated slide-over panel anchored to the left or right edge with Escape dismiss.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SideDrawer } from "kyn-ui";

export function Example() {
  return <SideDrawer triggerLabel="Open inspector" side="right" />;
}`,
    sourcePath: "src/components/side-drawer/side-drawer.tsx",
    props: [
      { name: "triggerLabel", type: "string", defaultValue: '"Open side drawer"', description: "Trigger button text." },
      { name: "side", type: '"left" | "right"', defaultValue: '"right"', description: "Drawer edge." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "live-search",
    name: "Live Search",
    category: "interactive",
    group: "navigation",
    description: "Instant filter search box with keyboard shortcut focus and spring results dropdown.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { LiveSearch } from "kyn-ui";

export function Example() {
  return <LiveSearch placeholder="Quick search..." />;
}`,
    sourcePath: "src/components/live-search/live-search.tsx",
    props: [
      { name: "items", type: "LiveSearchItem[]", defaultValue: "5 items", description: "Searchable items." },
      { name: "shortcutKey", type: "string", defaultValue: '"/"', description: "Global shortcut key." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "split-button",
    name: "Split Button",
    category: "primitive",
    group: "controls",
    description: "Primary action button paired with a spring-animated dropdown of secondary actions.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SplitButton } from "kyn-ui";

export function Example() {
  return (
    <SplitButton
      label="Publish"
      actions={[
        { id: "draft", label: "Save as draft" },
        { id: "schedule", label: "Schedule release" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/split-button/split-button.tsx",
    props: [
      { name: "label", type: "string", defaultValue: '"Publish"', description: "Primary button label." },
      { name: "actions", type: "SplitButtonAction[]", defaultValue: "default list", description: "Secondary menu actions." },
      { name: "variant", type: '"primary" | "secondary"', defaultValue: '"primary"', description: "Visual variant." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "code-block",
    name: "Code Block",
    category: "interactive",
    group: "ai",
    description: "Tabbed code snippet viewer with a spring-sliding active tab indicator and copy feedback.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { CodeBlock } from "kyn-ui";

export function Example() {
  return (
    <CodeBlock
      tabs={[
        { id: "npm", label: "npm", code: "npm install kyn-ui motion" },
        { id: "pnpm", label: "pnpm", code: "pnpm add kyn-ui motion" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/code-block/code-block.tsx",
    props: [
      { name: "tabs", type: "CodeBlockTab[]", defaultValue: "npm/pnpm/bun", description: "Tabbed code snippets." },
      { name: "code", type: "string", defaultValue: "undefined", description: "Single snippet when tabs are omitted." },
      { name: "showLineNumbers", type: "boolean", defaultValue: "false", description: "Show line numbers." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "number-ticker",
    name: "Number Ticker",
    category: "interactive",
    group: "charts",
    description: "Spring-animated numeric counter with locale formatting, prefix, and suffix support.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { NumberTicker } from "kyn-ui";

export function Example() {
  return <NumberTicker value={48290} prefix="$" className="text-3xl font-semibold" />;
}`,
    sourcePath: "src/components/number-ticker/number-ticker.tsx",
    props: [
      { name: "value", type: "number", defaultValue: "1280", description: "Target numeric value." },
      { name: "prefix", type: "string", defaultValue: '""', description: "Prefix before the number." },
      { name: "suffix", type: "string", defaultValue: '""', description: "Suffix after the number." },
      { name: "decimals", type: "number", defaultValue: "0", description: "Fraction digits to display." },
    ],
  },
  {
    slug: "popover",
    name: "Popover",
    category: "primitive",
    group: "overlays",
    description: "Anchored floating panel with spring entrance, alignment options, and Escape/outside-click dismiss.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Popover } from "kyn-ui";

export function Example() {
  return (
    <Popover
      triggerLabel="Settings"
      title="Motion tokens"
      description="Adjust spring damping and duration."
    />
  );
}`,
    sourcePath: "src/components/popover/popover.tsx",
    props: [
      { name: "triggerLabel", type: "string", defaultValue: '"Open popover"', description: "Trigger button text." },
      { name: "title", type: "string", defaultValue: '"Workspace settings"', description: "Panel heading." },
      { name: "description", type: "string", defaultValue: "default text", description: "Panel description." },
      { name: "align", type: '"start" | "center" | "end"', defaultValue: '"center"', description: "Horizontal alignment." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "orbit-menu",
    name: "Orbit Menu",
    category: "interactive",
    group: "navigation",
    description: "Radial action menu that fans shortcuts out in an arc around the trigger button with spring physics.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { OrbitMenu } from "kyn-ui";

export function Example() {
  return <OrbitMenu />;
}`,
    sourcePath: "src/components/orbit-menu/orbit-menu.tsx",
    props: [
      { name: "items", type: "OrbitMenuItem[]", defaultValue: "4 items", description: "Radial shortcut items." },
      { name: "radius", type: "number", defaultValue: "74", description: "Orbit radius in pixels." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enable subtle Web Audio feedback." },
    ],
  },
  {
    slug: "code-diff",
    name: "Code Diff",
    category: "interactive",
    group: "ai",
    description: "AI code change viewer highlighting removed and added lines with Accept / Reject actions.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { CodeDiff } from "kyn-ui";

export function Example() {
  return (
    <CodeDiff
      filename="src/theme.ts"
      lines={[
        { type: "removed", content: "const radius = 8;" },
        { type: "added", content: "const radius = 16;" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/code-diff/code-diff.tsx",
    props: [
      { name: "filename", type: "string", defaultValue: '"src/theme.ts"', description: "Header filename." },
      { name: "lines", type: "DiffLine[]", defaultValue: "required", description: "Diff lines ({ type, content })." },
      { name: "labels", type: "{ accept?, reject?, accepted?, rejected?, reset? }", defaultValue: "English defaults", description: "Custom button and status labels." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "voice-input",
    name: "Voice Input",
    category: "interactive",
    group: "ai",
    description: "Microphone button requesting permission and animating sound waves from live audio input.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { VoiceInput } from "kyn-ui";

export function Example() {
  return <VoiceInput label="Start voice input" />;
}`,
    sourcePath: "src/components/voice-input/voice-input.tsx",
    props: [
      { name: "label", type: "string", defaultValue: '"Start voice input"', description: "Idle button label." },
      { name: "listeningLabel", type: "string", defaultValue: '"Listening..."', description: "Active button label." },
      { name: "barCount", type: "number", defaultValue: "7", description: "Number of waveform bars (3–32)." },
      { name: "onListeningChange", type: "(listening: boolean) => void", defaultValue: "undefined", description: "Called when mic toggles." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback on toggle." },
    ],
  },
  {
    slug: "toast-stack",
    name: "Toast",
    category: "interactive",
    group: "overlays",
    description:
      "Stacked toast notifications that can be dragged horizontally to dismiss or closed via button.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ToastStack } from "kyn-ui";

export function Example() {
  return (
    <ToastStack
      toasts={[
        { id: "1", title: "Saved", description: "Your changes are live.", variant: "success" },
      ]}
      onDismiss={(id) => console.log("Dismissed", id)}
    />
  );
}`,
    sourcePath: "src/components/toast-stack/toast-stack.tsx",
    props: [
      { name: "toasts", type: "ToastItem[]", defaultValue: "required", description: "Toast items ({ id, title, description?, variant? })." },
      { name: "onDismiss", type: "(id: string) => void", defaultValue: "required", description: "Called when a toast is swiped or closed." },
      { name: "maxVisible", type: "number", defaultValue: "3", description: "Maximum visible stacked toasts." },
      { name: "emptyText", type: "string", defaultValue: '"No active notifications."', description: "Text shown when list is empty." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback on dismiss." },
    ],
  },
  {
    slug: "spring-modal",
    name: "Modal",
    category: "interactive",
    group: "overlays",
    description: "Accessible dialog that opens from the trigger button's coordinates and traps keyboard focus.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SpringModal } from "kyn-ui";

export function Example() {
  return (
    <SpringModal title="Confirm action" description="Focus is trapped inside until closed.">
      <p>Modal content</p>
    </SpringModal>
  );
}`,
    sourcePath: "src/components/spring-modal/spring-modal.tsx",
    props: [
      { name: "triggerLabel", type: "string", defaultValue: '"Open modal"', description: "Trigger button text." },
      { name: "title", type: "string", defaultValue: "required", description: "Dialog title." },
      { name: "description", type: "string", defaultValue: "undefined", description: "Optional subtitle." },
      { name: "closeLabel", type: "string", defaultValue: '"Done"', description: "Footer close button text." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "bottom-drawer",
    name: "Drawer",
    category: "interactive",
    group: "overlays",
    description: "Mobile-friendly bottom sheet that slides up and dismisses when dragged down.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { BottomDrawer } from "kyn-ui";

export function Example() {
  return (
    <BottomDrawer title="Filter options">
      <p>Drag down or press Escape to close.</p>
    </BottomDrawer>
  );
}`,
    sourcePath: "src/components/bottom-drawer/bottom-drawer.tsx",
    props: [
      { name: "triggerLabel", type: "string", defaultValue: '"Open drawer"', description: "Trigger button text." },
      { name: "title", type: "string", defaultValue: "required", description: "Drawer heading." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "shared-tooltip",
    name: "Tooltip",
    category: "interactive",
    group: "overlays",
    description: "Shared floating tooltip that slides smoothly between items without disappearing.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SharedTooltipGroup } from "kyn-ui";

export function Example() {
  return (
    <SharedTooltipGroup
      items={[
        { id: "copy", label: "Copy", tooltip: "Copy to clipboard" },
        { id: "share", label: "Share", tooltip: "Share link" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/shared-tooltip/shared-tooltip.tsx",
    props: [
      { name: "items", type: "SharedTooltipItem[]", defaultValue: "required", description: "Items ({ id, label, tooltip })." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "context-menu",
    name: "Context Menu",
    category: "interactive",
    group: "overlays",
    description: "Floating menu opening on right-click or touch long-press at the pointer position.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { ContextMenu } from "kyn-ui";

export function Example() {
  return (
    <ContextMenu
      items={[
        { id: "dup", label: "Duplicate" },
        { id: "del", label: "Delete", danger: true },
      ]}
    />
  );
}`,
    sourcePath: "src/components/context-menu/context-menu.tsx",
    props: [
      { name: "items", type: "ContextMenuItem[]", defaultValue: "required", description: "Menu actions ({ id, label, danger?, onSelect? })." },
      { name: "prompt", type: "string", defaultValue: '"Right-click or long-press here"', description: "Area prompt." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "accordion",
    name: "Accordion",
    category: "interactive",
    group: "overlays",
    description: "Expandable sections opening and closing with smooth spring-animated height.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Accordion } from "kyn-ui";

export function Example() {
  return (
    <Accordion
      items={[
        { id: "1", title: "What is Kyn UI?", content: "An interactive component library." },
      ]}
    />
  );
}`,
    sourcePath: "src/components/accordion/accordion.tsx",
    props: [
      { name: "items", type: "AccordionItem[]", defaultValue: "required", description: "Sections ({ id, title, content })." },
      { name: "multiple", type: "boolean", defaultValue: "false", description: "Allow multiple sections open." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "skeleton-loader",
    name: "Skeleton",
    category: "interactive",
    group: "overlays",
    description: "Shimmer placeholder that smoothly morphs into the loaded content.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SkeletonLoader } from "kyn-ui";

export function Example() {
  return (
    <SkeletonLoader loaded={true}>
      <p>Loaded content</p>
    </SkeletonLoader>
  );
}`,
    sourcePath: "src/components/skeleton-loader/skeleton-loader.tsx",
    props: [
      { name: "loaded", type: "boolean", defaultValue: "required", description: "Toggles between skeleton and content." },
    ],
  },
  {
    slug: "step-wizard",
    name: "Step Wizard",
    category: "interactive",
    group: "navigation",
    description: "Multi-step form container with animated progress bar and step transitions.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { StepWizard } from "kyn-ui";

export function Example() {
  return (
    <StepWizard
      steps={[
        { id: "1", title: "Account", content: "Enter your details." },
        { id: "2", title: "Confirm", content: "Review and finish." },
      ]}
    />
  );
}`,
    sourcePath: "src/components/step-wizard/step-wizard.tsx",
    props: [
      { name: "steps", type: "WizardStep[]", defaultValue: "required", description: "Steps ({ id, title, content })." },
      { name: "onComplete", type: "() => void", defaultValue: "undefined", description: "Called when finished." },
      { name: "labels", type: "{ back?, next?, finish?, restart?, completed?, completedTitle?, completedDescription?, stepOf? }", defaultValue: "English defaults", description: "Custom navigation and completion text." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "snap-carousel",
    name: "Carousel",
    category: "interactive",
    group: "navigation",
    description: "Draggable carousel with inertia that snaps cleanly to the nearest slide.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { SnapCarousel } from "kyn-ui";

export function Example() {
  return (
    <SnapCarousel
      items={[
        { id: "1", title: "Slide 1", subtitle: "Drag or use arrow keys" },
        { id: "2", title: "Slide 2", subtitle: "Snaps with spring physics" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/snap-carousel/snap-carousel.tsx",
    props: [
      { name: "items", type: "CarouselItem[]", defaultValue: "required", description: "Slides ({ id, title, subtitle?, accentColor? })." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "status-button",
    name: "Status Button",
    category: "interactive",
    group: "controls",
    description: "Stateful action button transitioning across idle, loading, success, and error.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { StatusButton } from "kyn-ui";

export function Example() {
  return <StatusButton />;
}`,
    sourcePath: "src/components/status-button/status-button.tsx",
    props: [
      { name: "status", type: '"idle" | "loading" | "success" | "error"', defaultValue: "undefined", description: "Controlled status." },
      { name: "onAction", type: "() => Promise<void>", defaultValue: "undefined", description: "Async action handler." },
      { name: "sound", type: "boolean", defaultValue: "false", description: "Enables Web Audio feedback." },
    ],
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "primitive",
    group: "controls",
    description: "Multiline text input with focus spring, recessed surface, and error shake.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Textarea } from "kyn-ui";

export function Example() {
  return <Textarea label="Notes" placeholder="Write something..." />;
}`,
    sourcePath: "src/components/textarea/textarea.tsx",
    props: [
      { name: "label", type: "string", defaultValue: "undefined", description: "Field label." },
      { name: "hint", type: "string", defaultValue: "undefined", description: "Helper text." },
      { name: "error", type: "string", defaultValue: "undefined", description: "Error message." },
    ],
  },
  {
    slug: "select",
    name: "Select",
    category: "primitive",
    group: "controls",
    description: "Animated dropdown select with spring menu entrance and active check indicator.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Select } from "kyn-ui";

export function Example() {
  return (
    <Select
      label="Theme"
      options={[
        { value: "dark", label: "Dark mode" },
        { value: "light", label: "Light mode" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/select/select.tsx",
    props: [
      { name: "options", type: "SelectOption[]", defaultValue: "required", description: "Options ({ value, label })." },
      { name: "label", type: "string", defaultValue: "undefined", description: "Field label." },
      { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "Selection handler." },
    ],
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    category: "primitive",
    group: "controls",
    description: "Tactile radio cards with spring-scaled selection dot and descriptions.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { RadioGroup } from "kyn-ui";

export function Example() {
  return (
    <RadioGroup
      options={[
        { value: "fast", label: "Fast", description: "Snappy 160ms springs" },
        { value: "calm", label: "Calm", description: "Gentle 300ms springs" },
      ]}
    />
  );
}`,
    sourcePath: "src/components/radio-group/radio-group.tsx",
    props: [
      { name: "options", type: "RadioOption[]", defaultValue: "required", description: "Options ({ value, label, description? })." },
      { name: "onValueChange", type: "(value: string) => void", defaultValue: "undefined", description: "Change handler." },
    ],
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "primitive",
    group: "overlays",
    description: "Circular user avatar with initials fallback, status dot, and spring hover.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Avatar } from "kyn-ui";

export function Example() {
  return <Avatar fallback="RD" status="online" />;
}`,
    sourcePath: "src/components/avatar/avatar.tsx",
    props: [
      { name: "fallback", type: "string", defaultValue: "required", description: "Initials shown when no image." },
      { name: "src", type: "string", defaultValue: "undefined", description: "Optional image URL." },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Avatar size." },
      { name: "status", type: '"online" | "busy" | "offline"', defaultValue: "undefined", description: "Optional status dot." },
    ],
  },
  {
    slug: "divider",
    name: "Divider",
    category: "primitive",
    group: "navigation",
    description: "Clean horizontal separator with optional centered text label.",
    installCommand: "npm install kyn-ui",
    usageCode: `import { Divider } from "kyn-ui";

export function Example() {
  return <Divider label="OR" />;
}`,
    sourcePath: "src/components/divider/divider.tsx",
    props: [
      { name: "label", type: "string", defaultValue: "undefined", description: "Optional centered label." },
    ],
  },
  {
    slug: "spinner",
    name: "Spinner",
    category: "primitive",
    group: "overlays",
    description: "Minimal loading spinner respecting reduced-motion preferences.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { Spinner } from "kyn-ui";

export function Example() {
  return <Spinner size="md" />;
}`,
    sourcePath: "src/components/spinner/spinner.tsx",
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Spinner diameter." },
      { name: "label", type: "string", defaultValue: '"Loading"', description: "Accessible label." },
    ],
  },
];

export function getComponentBySlug(slug: string): ComponentMeta | undefined {
  return COMPONENTS.find((c) => c.slug === slug);
}

export function getComponentSource(sourcePath?: string): string {
  if (!sourcePath) return "";
  try {
    return fs.readFileSync(path.join(process.cwd(), sourcePath), "utf8");
  } catch {
    return "";
  }
}
