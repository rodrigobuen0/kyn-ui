import fs from "node:fs";
import path from "node:path";

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ComponentMeta {
  slug: string;
  name: string;
  category: "interactive" | "primitive";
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
    slug: "aurora-background",
    name: "Aurora Background",
    category: "interactive",
    description: "Pure WebGL fragment-shader aurora with silky undulating folds, film grain, and spring cursor bending.",
    installCommand: "npm install kyn-ui motion",
    usageCode: `import { AuroraBackground } from "kyn-ui";

export function Example() {
  return (
    <AuroraBackground className="min-h-[360px] rounded-2xl p-8">
      <h2>Hero content</h2>
    </AuroraBackground>
  );
}`,
    sourcePath: "src/components/aurora-background/aurora-background.tsx",
    props: [
      { name: "colors", type: "[string, string, string]", defaultValue: '["#8b7cff", "#5fb4ff", "#e879f9"]', description: "Three accent colors for the aurora bands." },
      { name: "theme", type: '"auto" | "dark" | "light"', defaultValue: '"auto"', description: "Theme mode; auto watches html.light." },
      { name: "speed", type: "number", defaultValue: "1", description: "Animation speed multiplier." },
      { name: "grain", type: "number", defaultValue: "0.09", description: "Static per-pixel shader film-grain intensity." },
      { name: "interactive", type: "boolean", defaultValue: "true", description: "Small soft cursor glow with spring delay." },
      { name: "titleVignette", type: "boolean", defaultValue: "true", description: "Preserves contrast behind left-side title." },
    ],
  },
  {
    slug: "code-diff",
    name: "Code Diff",
    category: "interactive",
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
