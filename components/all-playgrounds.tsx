"use client";

import * as React from "react";
import {
  AIResponse,
  Accordion,
  ActionApproval,
  ActivityBars,
  AgentSteps,
  Avatar,
  Badge,
  BottomDrawer,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  ChatBox,
  Checkbox,
  CodeDiff,
  CommandBar,
  ConfettiButton,
  ContextMenu,
  ContextMeter,
  ConversionFunnel,
  DateRangeCalendar,
  Divider,
  Dock,
  ElasticSlider,
  FileUpload,
  GlowGrid,
  GoalGauge,
  HoldButton,
  ImageCompare,
  Input,
  LiquidSwitch,
  MagneticButton,
  MetricCard,
  NotificationStack,
  PasswordStrength,
  QuantitySelector,
  RadioGroup,
  RankingBars,
  ReorderList,
  ScrambleText,
  ScrollReveal,
  Select,
  SharedTooltipGroup,
  SkeletonLoader,
  SlideToConfirm,
  SnapCarousel,
  Spinner,
  SpringModal,
  SpringTabs,
  StatusButton,
  StepWizard,
  Textarea,
  Timeline,
  ToastStack,
  VerificationCode,
  VoiceInput,
} from "kyn-ui";
import { useSound } from "./sound-provider";

const SAMPLE_STEPS = [
  { id: "read", label: "Read files", detail: "12 files" },
  { id: "plan", label: "Plan changes", detail: "3 steps" },
  { id: "write", label: "Write code", detail: "+48 lines" },
  { id: "test", label: "Run tests", detail: "9 of 9" },
];

const SAMPLE_BARS = [
  { id: "d1", label: "Day 1", value: 35 },
  { id: "d2", label: "Day 2", value: 60 },
  { id: "d3", label: "Day 3", value: 45 },
  { id: "d4", label: "Day 4", value: 80 },
  { id: "d5", label: "Day 5", value: 55 },
  { id: "d6", label: "Day 6", value: 95 },
  { id: "d7", label: "Day 7", value: 70 },
];

const SAMPLE_NOTIFICATIONS = [
  {
    id: "n1",
    icon: "M",
    accentColor: "#8b7cff",
    title: "New comment",
    description: "Ana replied to you",
    time: "now",
  },
  {
    id: "n2",
    icon: "R",
    accentColor: "#3ecf8e",
    title: "Project published",
    description: "Version 1.0 is live",
    time: "5 min",
  },
  {
    id: "n3",
    icon: "$",
    accentColor: "#f5c542",
    title: "Payment received",
    description: "$120.00 example",
    time: "1 h",
  },
];

const SAMPLE_AI_TEXT =
  "This is a sample response, appearing word by word, just like an AI assistant.";

const SAMPLE_TOOLTIPS = [
  { id: "copy", label: "Copy", tooltip: "Copy to clipboard" },
  { id: "share", label: "Share", tooltip: "Share link" },
  { id: "edit", label: "Edit", tooltip: "Edit component" },
  { id: "save", label: "Save", tooltip: "Save preset" },
];

const SAMPLE_CONTEXT_ITEMS = [
  { id: "dup", label: "Duplicate" },
  { id: "rename", label: "Rename" },
  { id: "del", label: "Delete", danger: true },
];

const SAMPLE_ACCORDION = [
  { id: "a1", title: "How does Kyn UI work?", content: "Every component uses CSS variables and Motion springs." },
  { id: "a2", title: "Does it support reduced motion?", content: "Yes, every animation checks useReducedMotion()." },
  { id: "a3", title: "Is sound enabled by default?", content: "No, sound is opt-in via sound={true}." },
];

const SAMPLE_WIZARD = [
  { id: "w1", title: "Project setup", content: "Choose your theme tokens and base radius." },
  { id: "w2", title: "Motion & Audio", content: "Configure spring physics and optional Web Audio." },
  { id: "w3", title: "Ready to ship", content: "Review your configuration and finish." },
];

const SAMPLE_CAROUSEL = [
  { id: "c1", title: "Spring Physics", subtitle: "Natural inertia and snapping", accentColor: "#3ecf8e" },
  { id: "c2", title: "Dark & Light", subtitle: "Consistent --kyn-* CSS variables", accentColor: "#8b7cff" },
  { id: "c3", title: "Accessible", subtitle: "Mouse, touch, and keyboard ready", accentColor: "#5fb4ff" },
];

const INITIAL_TOASTS = [
  { id: "t1", title: "Deployment complete", description: "Production build is live.", variant: "success" as const },
  { id: "t2", title: "New comment", description: "Ana mentioned you in #ui.", variant: "neutral" as const },
  { id: "t3", title: "Rate limit near", description: "85% of quota used.", variant: "warning" as const },
];

const SAMPLE_TIMELINE = [
  { id: "t1", title: "Design tokens", time: "09:15", summary: "CSS variables configured", details: "Added --kyn-* tokens for dark and light modes.", color: "#3ecf8e" },
  { id: "t2", title: "Motion physics", time: "11:40", summary: "Spring presets tuned", details: "Configured reduced-motion fallbacks across all interactive controls.", color: "#8b7cff" },
  { id: "t3", title: "Release v1.0", time: "14:20", summary: "Published package", details: "Verified all 30+ components across desktop and mobile.", color: "#5fb4ff" },
];

const SAMPLE_REORDER = [
  { id: "r1", label: "Ship interactive charts", meta: "P0" },
  { id: "r2", label: "Verify keyboard nav", meta: "P1" },
  { id: "r3", label: "Audit reduced motion", meta: "P2" },
];

const SAMPLE_GLOW_GRID = [
  { id: "g1", title: "Springs", description: "Natural physics" },
  { id: "g2", title: "Tokens", description: "Dark & light" },
  { id: "g3", title: "A11y", description: "Keyboard ready" },
  { id: "g4", title: "Audio", description: "Optional feedback" },
];

const SAMPLE_DIFF = [
  { type: "context" as const, content: "export const theme = {" },
  { type: "removed" as const, content: "  radius: 8," },
  { type: "added" as const, content: "  radius: 16," },
  { type: "context" as const, content: "};" },
];

const SAMPLE_FUNNEL = [
  { id: "visit", label: "Visited", value: 4000, color: "#5fb4ff" },
  { id: "signup", label: "Started signup", value: 2480, color: "#8b7cff" },
  { id: "verify", label: "Verified email", value: 1620, color: "#f5c542" },
  { id: "active", label: "Activated", value: 940, color: "#3ecf8e" },
];

const SAMPLE_RANKING = [
  { id: "next", label: "Next.js", value: 92, color: "#3ecf8e" },
  { id: "motion", label: "Motion", value: 84, color: "#8b7cff" },
  { id: "tailwind", label: "Tailwind", value: 78, color: "#5fb4ff" },
  { id: "ts", label: "TypeScript", value: 71, color: "#f5c542" },
];

const SAMPLE_COMMANDS = [
  { id: "theme", label: "Toggle dark / light theme", hint: "T" },
  { id: "sound", label: "Toggle Web Audio feedback", hint: "S" },
  { id: "docs", label: "Browse component docs", hint: "D" },
  { id: "copy", label: "Copy install command", hint: "C" },
];

const SAMPLE_TABS = [
  { id: "overview", label: "Overview", content: "Spring-animated sliding indicator with full keyboard navigation." },
  { id: "tokens", label: "Tokens", content: "Uses --kyn-* CSS variables for dark and light themes." },
  { id: "a11y", label: "A11y", content: "Supports ArrowLeft, ArrowRight, Home, and End keys." },
];

const SAMPLE_DOCK = [
  { id: "home", label: "Home", icon: "H" },
  { id: "search", label: "Search", icon: "S" },
  { id: "files", label: "Files", icon: "F" },
  { id: "music", label: "Audio", icon: "A" },
  { id: "settings", label: "Settings", icon: "G" },
];

export function GalleryCardPreview({ slug }: { slug: string }) {
  const { soundEnabled } = useSound();
  const [otpMsg, setOtpMsg] = React.useState("Type 1234 to test.");
  const [focusMode, setFocusMode] = React.useState(false);
  const [rankingItems, setRankingItems] = React.useState(SAMPLE_RANKING);
  const [toasts, setToasts] = React.useState(INITIAL_TOASTS);
  const [skeletonLoaded, setSkeletonLoaded] = React.useState(false);

  switch (slug) {
    case "hold-button":
      return (
        <Card className="w-full max-w-[360px]">
          <CardHeader>
            <CardTitle>Delete project</CardTitle>
          </CardHeader>
          <CardDescription className="mb-5">
            Hold the button to confirm.
          </CardDescription>
          <HoldButton
            label="Hold to delete"
            holdingLabel="Keep holding..."
            confirmedLabel="Deleted (demo)"
            sound={soundEnabled}
          />
        </Card>
      );

    case "agent-steps":
      return <AgentSteps steps={SAMPLE_STEPS} sound={soundEnabled} />;

    case "activity-bars":
      return <ActivityBars bars={SAMPLE_BARS} sound={soundEnabled} />;

    case "goal-gauge":
      return <GoalGauge value={72} sound={soundEnabled} />;

    case "liquid-switch":
      return (
        <Card className="flex w-full max-w-[360px] items-center justify-between">
          <CardTitle>Focus mode</CardTitle>
          <LiquidSwitch
            checked={focusMode}
            onCheckedChange={setFocusMode}
            ariaLabel="Focus mode"
            sound={soundEnabled}
          />
        </Card>
      );

    case "verification-code":
      return (
        <Card className="w-full max-w-[360px]">
          <CardHeader>
            <CardTitle>Verification code</CardTitle>
          </CardHeader>
          <CardDescription className="mb-4">{otpMsg}</CardDescription>
          <VerificationCode
            expectedCode="1234"
            sound={soundEnabled}
            onComplete={(c) =>
              setOtpMsg(
                c === "1234" ? "Code verified." : "Wrong code, try again."
              )
            }
          />
        </Card>
      );

    case "magnetic-button":
      return <MagneticButton sound={soundEnabled}>Come closer</MagneticButton>;

    case "notification-stack":
      return (
        <NotificationStack items={SAMPLE_NOTIFICATIONS} sound={soundEnabled} />
      );

    case "chat-box":
      return (
        <ChatBox
          defaultMessages={[
            { id: "init", role: "assistant", content: "Hello! How can I help?" },
          ]}
          onSendMessage={async () => {
            await new Promise((r) => setTimeout(r, 900));
            return "This is a sample reply.";
          }}
          sound={soundEnabled}
        />
      );

    case "ai-response":
      return <AIResponse responseText={SAMPLE_AI_TEXT} sound={soundEnabled} />;

    case "button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" sound={soundEnabled}>
            Primary
          </Button>
          <Button variant="secondary" sound={soundEnabled}>
            Secondary
          </Button>
          <Button variant="ghost" sound={soundEnabled}>
            Ghost
          </Button>
          <Button variant="danger" sound={soundEnabled}>
            Danger
          </Button>
        </div>
      );

    case "input":
      return (
        <div className="w-full max-w-[300px]">
          <Input
            label="Project name"
            defaultValue="kyn-ui"
            placeholder="kyn-ui"
            hint="Lowercase letters and hyphens."
            clearable
          />
        </div>
      );

    case "checkbox":
      return (
        <Checkbox
          defaultChecked
          label="Enable tactile sound"
          description="Plays subtle Web Audio feedback."
          sound={soundEnabled}
        />
      );

    case "badge":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="success">Ready</Badge>
          <Badge variant="warning">Beta</Badge>
          <Badge variant="danger">Alert</Badge>
        </div>
      );

    case "card":
      return (
        <Card interactive className="w-full max-w-[320px]">
          <CardHeader>
            <CardTitle>Kyn Card</CardTitle>
            <Badge variant="success">Tokenized</Badge>
          </CardHeader>
          <CardDescription>
            Clean surface container using --kyn-* CSS variables.
          </CardDescription>
        </Card>
      );

    case "ranking-bars":
      return (
        <div className="flex w-full flex-col items-center gap-3">
          <RankingBars
            title="Adoption score"
            items={rankingItems}
            sound={soundEnabled}
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              setRankingItems((prev) =>
                prev.map((item) => ({
                  ...item,
                  value: Math.round(30 + Math.random() * 70),
                }))
              )
            }
          >
            Shuffle scores
          </Button>
        </div>
      );

    case "file-upload":
      return <FileUpload sound={soundEnabled} />;

    case "command-bar":
      return <CommandBar items={SAMPLE_COMMANDS} sound={soundEnabled} />;

    case "spring-tabs":
      return <SpringTabs tabs={SAMPLE_TABS} sound={soundEnabled} />;

    case "quantity-selector":
      return <QuantitySelector defaultValue={3} sound={soundEnabled} />;

    case "dock":
      return <Dock items={SAMPLE_DOCK} sound={soundEnabled} />;

    case "confetti-button":
      return <ConfettiButton sound={soundEnabled}>Celebrate</ConfettiButton>;

    case "image-compare":
      return (
        <ImageCompare
          before={
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#232329] to-[#111115] text-xs font-medium text-white/70">
              Wireframe
            </div>
          }
          after={
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#3ecf8e] to-[#238a5c] text-xs font-semibold text-[#0a0a0a]">
              Final Render
            </div>
          }
        />
      );

    case "action-approval":
      return (
        <ActionApproval
          title="Run database migration"
          description="The agent wants to apply 2 pending migrations."
          command="npx prisma migrate deploy"
          sound={soundEnabled}
        />
      );

    case "context-meter":
      return <ContextMeter used={74000} limit={128000} />;

    case "conversion-funnel":
      return <ConversionFunnel stages={SAMPLE_FUNNEL} sound={soundEnabled} />;

    case "metric-card":
      return (
        <MetricCard
          title="Monthly recurring revenue"
          prefix="$"
          value={48290}
          delta="+18.4%"
          sparkline={[18, 24, 21, 32, 39, 44, 48]}
        />
      );

    case "timeline":
      return <Timeline events={SAMPLE_TIMELINE} sound={soundEnabled} />;

    case "date-range-calendar":
      return <DateRangeCalendar sound={soundEnabled} />;

    case "reorder-list":
      return <ReorderList items={SAMPLE_REORDER} sound={soundEnabled} />;

    case "password-strength":
      return <PasswordStrength />;

    case "slide-to-confirm":
      return <SlideToConfirm sound={soundEnabled} />;

    case "scroll-reveal":
      return (
        <ScrollReveal>
          <Card interactive className="w-full max-w-[300px]">
            <CardHeader>
              <CardTitle>Viewport Reveal</CardTitle>
            </CardHeader>
            <CardDescription>
              Animates in with spring physics when scrolled into view.
            </CardDescription>
          </Card>
        </ScrollReveal>
      );

    case "scramble-text":
      return <ScrambleText text="KYN DESIGN SYSTEM" />;

    case "glow-grid":
      return <GlowGrid items={SAMPLE_GLOW_GRID} />;

    case "code-diff":
      return <CodeDiff lines={SAMPLE_DIFF} sound={soundEnabled} />;

    case "voice-input":
      return <VoiceInput />;

    case "toast-stack":
      return (
        <div className="flex w-full flex-col items-center gap-4">
          <ToastStack
            toasts={toasts}
            onDismiss={(id) =>
              setToasts((prev) => prev.filter((t) => t.id !== id))
            }
            sound={soundEnabled}
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              setToasts((prev) => [
                {
                  id: `t-${Date.now()}`,
                  title: "Saved changes",
                  description: "Drag horizontally to dismiss.",
                  variant: "success",
                },
                ...prev,
              ])
            }
          >
            Add toast
          </Button>
        </div>
      );

    case "spring-modal":
      return (
        <SpringModal
          title="Delete workspace?"
          description="Focus is trapped inside this modal. Press Escape or Tab to test."
          sound={soundEnabled}
        />
      );

    case "bottom-drawer":
      return (
        <BottomDrawer title="Filter options" sound={soundEnabled}>
          <p className="m-0">
            Drag this sheet downward or press Escape to dismiss.
          </p>
        </BottomDrawer>
      );

    case "shared-tooltip":
      return <SharedTooltipGroup items={SAMPLE_TOOLTIPS} sound={soundEnabled} />;

    case "context-menu":
      return <ContextMenu items={SAMPLE_CONTEXT_ITEMS} sound={soundEnabled} />;

    case "accordion":
      return <Accordion items={SAMPLE_ACCORDION} sound={soundEnabled} />;

    case "skeleton-loader":
      return (
        <div className="flex w-full flex-col items-center gap-3">
          <SkeletonLoader loaded={skeletonLoaded}>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#3ecf8e]/20 text-sm font-semibold text-[#3ecf8e]">
                K
              </div>
              <div>
                <p className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                  Kyn UI Ready
                </p>
                <p className="m-0 text-xs text-[var(--kyn-muted)]">
                  Content loaded smoothly.
                </p>
              </div>
            </div>
          </SkeletonLoader>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setSkeletonLoaded((v) => !v)}
          >
            {skeletonLoaded ? "Show skeleton" : "Load content"}
          </Button>
        </div>
      );

    case "step-wizard":
      return <StepWizard steps={SAMPLE_WIZARD} sound={soundEnabled} />;

    case "snap-carousel":
      return <SnapCarousel items={SAMPLE_CAROUSEL} sound={soundEnabled} />;

    case "status-button":
      return <StatusButton sound={soundEnabled} />;

    case "textarea":
      return (
        <div className="w-full max-w-[300px]">
          <Textarea label="Release notes" placeholder="Describe changes..." />
        </div>
      );

    case "select":
      return (
        <div className="w-full max-w-[260px]">
          <Select
            label="Motion preset"
            options={[
              { value: "spring", label: "Spring physics" },
              { value: "snappy", label: "Snappy" },
              { value: "calm", label: "Reduced motion" },
            ]}
          />
        </div>
      );

    case "radio-group":
      return (
        <RadioGroup
          options={[
            { value: "dark", label: "Dark mode", description: "Default high-contrast" },
            { value: "light", label: "Light mode", description: "Clean daylight palette" },
          ]}
        />
      );

    case "avatar":
      return (
        <div className="flex items-center gap-3">
          <Avatar fallback="RD" size="sm" status="online" />
          <Avatar fallback="KY" size="md" status="busy" />
          <Avatar fallback="UI" size="lg" status="offline" />
        </div>
      );

    case "divider":
      return (
        <div className="flex w-full max-w-[280px] flex-col gap-4">
          <Divider />
          <Divider label="OR" />
        </div>
      );

    case "spinner":
      return (
        <div className="flex items-center gap-5">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </div>
      );

    default:
      return null;
  }
}

function PlaygroundShell({
  preview,
  controls,
}: {
  preview: React.ReactNode;
  controls: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="flex min-h-[380px] items-center justify-center rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] p-6 sm:p-10">
        {preview}
      </div>
      <div className="flex flex-col gap-5 rounded-[var(--kyn-radius-xl)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-6">
        {controls}
      </div>
    </div>
  );
}

export function ComponentPlayground({ slug }: { slug: string }) {
  const { soundEnabled } = useSound();
  const [localSound, setLocalSound] = React.useState<boolean | null>(null);
  const effectiveSound = localSound ?? soundEnabled;

  // HoldButton state
  const [holdLabel, setHoldLabel] = React.useState("Hold to delete");
  const [holdDuration, setHoldDuration] = React.useState(1200);

  // GoalGauge state
  const [gaugeValue, setGaugeValue] = React.useState(72);

  // LiquidSwitch state
  const [switchChecked, setSwitchChecked] = React.useState(false);

  // MagneticButton state
  const [magRadius, setMagRadius] = React.useState(170);
  const [magStrength, setMagStrength] = React.useState(40);

  // VerificationCode state
  const [otpLength, setOtpLength] = React.useState(4);
  const [otpExpected, setOtpExpected] = React.useState("1234");
  const [otpStatusMsg, setOtpStatusMsg] = React.useState("Type 1234 to test.");

  // Button state
  const [btnVariant, setBtnVariant] = React.useState<
    "primary" | "secondary" | "ghost" | "danger"
  >("primary");
  const [btnDisabled, setBtnDisabled] = React.useState(false);

  // Input state
  const [inputLabel, setInputLabel] = React.useState("Project name");
  const [inputError, setInputError] = React.useState("");

  // Checkbox state
  const [cbChecked, setCbChecked] = React.useState(true);
  const [cbLabel, setCbLabel] = React.useState("Enable tactile sound");

  // Badge state
  const [badgeVariant, setBadgeVariant] = React.useState<
    "neutral" | "accent" | "success" | "warning" | "danger"
  >("success");
  const [badgeText, setBadgeText] = React.useState("Ready");

  // ContextMeter state
  const [ctxUsed, setCtxUsed] = React.useState(74);

  // VoiceInput state
  const [voiceBars, setVoiceBars] = React.useState(7);
  const [voiceLabel, setVoiceLabel] = React.useState("Start voice input");

  switch (slug) {
    case "hold-button":
      return (
        <PlaygroundShell
          preview={
            <Card className="w-full max-w-[360px]">
              <CardHeader>
                <CardTitle>Delete project</CardTitle>
              </CardHeader>
              <CardDescription className="mb-5">
                Hold the button to confirm.
              </CardDescription>
              <HoldButton
                label={holdLabel}
                duration={holdDuration}
                sound={effectiveSound}
              />
            </Card>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="label"
                value={holdLabel}
                onChange={(e) => setHoldLabel(e.target.value)}
              />
              <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
                <div className="flex justify-between">
                  <span>duration</span>
                  <span className="font-mono text-[var(--kyn-text)]">
                    {holdDuration}ms
                  </span>
                </div>
                <ElasticSlider
                  card={false}
                  showValue={false}
                  showTicks={false}
                  trackHeight={32}
                  min={400}
                  max={3000}
                  step={100}
                  value={holdDuration}
                  onValueChange={setHoldDuration}
                  sound={effectiveSound}
                />
              </div>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "goal-gauge":
      return (
        <PlaygroundShell
          preview={<GoalGauge value={gaugeValue} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
                <div className="flex justify-between">
                  <span>value</span>
                  <span className="font-mono text-[var(--kyn-text)]">
                    {gaugeValue}%
                  </span>
                </div>
                <ElasticSlider
                  card={false}
                  showValue={false}
                  showTicks={false}
                  trackHeight={32}
                  min={0}
                  max={100}
                  value={gaugeValue}
                  onValueChange={setGaugeValue}
                  sound={effectiveSound}
                />
              </div>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "liquid-switch":
      return (
        <PlaygroundShell
          preview={
            <Card className="flex w-full max-w-[360px] items-center justify-between">
              <CardTitle>Focus mode</CardTitle>
              <LiquidSwitch
                checked={switchChecked}
                onCheckedChange={setSwitchChecked}
                sound={effectiveSound}
              />
            </Card>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Checkbox
                label="checked"
                checked={switchChecked}
                onCheckedChange={setSwitchChecked}
                sound={effectiveSound}
              />
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "magnetic-button":
      return (
        <PlaygroundShell
          preview={
            <MagneticButton
              radius={magRadius}
              strength={magStrength / 100}
              sound={effectiveSound}
            >
              Come closer
            </MagneticButton>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
                <div className="flex justify-between">
                  <span>radius</span>
                  <span className="font-mono text-[var(--kyn-text)]">
                    {magRadius}px
                  </span>
                </div>
                <ElasticSlider
                  card={false}
                  showValue={false}
                  showTicks={false}
                  trackHeight={32}
                  min={60}
                  max={280}
                  value={magRadius}
                  onValueChange={setMagRadius}
                  sound={effectiveSound}
                />
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
                <div className="flex justify-between">
                  <span>strength</span>
                  <span className="font-mono text-[var(--kyn-text)]">
                    {(magStrength / 100).toFixed(2)}
                  </span>
                </div>
                <ElasticSlider
                  card={false}
                  showValue={false}
                  showTicks={false}
                  trackHeight={32}
                  min={10}
                  max={80}
                  value={magStrength}
                  onValueChange={setMagStrength}
                  sound={effectiveSound}
                />
              </div>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "verification-code":
      return (
        <PlaygroundShell
          preview={
            <Card className="w-full max-w-[360px]">
              <CardHeader>
                <CardTitle>Verification code</CardTitle>
              </CardHeader>
              <CardDescription className="mb-4">
                {otpStatusMsg}
              </CardDescription>
              <VerificationCode
                length={otpLength}
                expectedCode={otpExpected}
                sound={effectiveSound}
                onComplete={(c) =>
                  setOtpStatusMsg(
                    c === otpExpected
                      ? "Code verified."
                      : "Wrong code, try again."
                  )
                }
              />
            </Card>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="expectedCode"
                value={otpExpected}
                onChange={(e) => setOtpExpected(e.target.value)}
              />
              <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
                <div className="flex justify-between">
                  <span>length</span>
                  <span className="font-mono text-[var(--kyn-text)]">
                    {otpLength}
                  </span>
                </div>
                <ElasticSlider
                  card={false}
                  showValue={false}
                  showTicks={false}
                  trackHeight={32}
                  min={4}
                  max={6}
                  value={otpLength}
                  onValueChange={setOtpLength}
                  sound={effectiveSound}
                />
              </div>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "button":
      return (
        <PlaygroundShell
          preview={
            <Button
              variant={btnVariant}
              disabled={btnDisabled}
              sound={effectiveSound}
            >
              Save changes
            </Button>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <div className="flex flex-wrap gap-2">
                {(["primary", "secondary", "ghost", "danger"] as const).map(
                  (v) => (
                    <Button
                      key={v}
                      size="sm"
                      variant={btnVariant === v ? "primary" : "secondary"}
                      onClick={() => setBtnVariant(v)}
                    >
                      {v}
                    </Button>
                  )
                )}
              </div>
              <Checkbox
                label="disabled"
                checked={btnDisabled}
                onCheckedChange={setBtnDisabled}
              />
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "input":
      return (
        <PlaygroundShell
          preview={
            <div className="w-full max-w-[320px]">
              <Input
                label={inputLabel}
                placeholder="kyn-ui"
                hint="Lowercase letters and hyphens."
                error={inputError || undefined}
              />
            </div>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="label"
                value={inputLabel}
                onChange={(e) => setInputLabel(e.target.value)}
              />
              <Input
                label="error"
                value={inputError}
                placeholder="Optional error message"
                onChange={(e) => setInputError(e.target.value)}
              />
            </>
          }
        />
      );

    case "checkbox":
      return (
        <PlaygroundShell
          preview={
            <Checkbox
              checked={cbChecked}
              onCheckedChange={setCbChecked}
              label={cbLabel}
              description="Plays subtle Web Audio feedback."
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="label"
                value={cbLabel}
                onChange={(e) => setCbLabel(e.target.value)}
              />
              <Checkbox
                label="checked"
                checked={cbChecked}
                onCheckedChange={setCbChecked}
              />
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "badge":
      return (
        <PlaygroundShell
          preview={<Badge variant={badgeVariant}>{badgeText}</Badge>}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="children"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
              />
              <div className="flex flex-wrap gap-2">
                {(
                  ["neutral", "accent", "success", "warning", "danger"] as const
                ).map((v) => (
                  <Button
                    key={v}
                    size="sm"
                    variant={badgeVariant === v ? "primary" : "secondary"}
                    onClick={() => setBadgeVariant(v)}
                  >
                    {v}
                  </Button>
                ))}
              </div>
            </>
          }
        />
      );

    case "context-meter":
      return (
        <PlaygroundShell
          preview={<ContextMeter used={ctxUsed * 1000} limit={128000} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
                <div className="flex justify-between">
                  <span>used</span>
                  <span className="font-mono text-[var(--kyn-text)]">
                    {ctxUsed}k / 128k
                  </span>
                </div>
                <ElasticSlider
                  card={false}
                  showValue={false}
                  showTicks={false}
                  trackHeight={32}
                  min={0}
                  max={128}
                  value={ctxUsed}
                  onValueChange={setCtxUsed}
                  sound={effectiveSound}
                />
              </div>
            </>
          }
        />
      );

    case "voice-input":
      return (
        <PlaygroundShell
          preview={
            <VoiceInput
              label={voiceLabel}
              barCount={voiceBars}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="label"
                value={voiceLabel}
                onChange={(e) => setVoiceLabel(e.target.value)}
              />
              <div className="flex flex-col gap-1.5 text-xs text-[var(--kyn-muted)]">
                <div className="flex justify-between">
                  <span>barCount</span>
                  <span className="font-mono text-[var(--kyn-text)]">
                    {voiceBars}
                  </span>
                </div>
                <ElasticSlider
                  card={false}
                  showValue={false}
                  showTicks={false}
                  trackHeight={32}
                  min={3}
                  max={24}
                  value={voiceBars}
                  onValueChange={setVoiceBars}
                  sound={effectiveSound}
                />
              </div>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    default:
      return (
        <PlaygroundShell
          preview={<GalleryCardPreview slug={slug} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Checkbox
                label="sound (Web Audio)"
                description="Toggles Web Audio feedback on this preview."
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );
  }
}
