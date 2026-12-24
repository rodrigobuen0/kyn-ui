"use client";

import * as React from "react";
import {
  AIResponse,
  Accordion,
  ActionApproval,
  ActivityBars,
  AgentSteps,
  AlertBanner,
  AreaChart,
  Avatar,
  AvatarGroup,
  Badge,
  BottomDrawer,
  Breadcrumbs,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  ChatBox,
  Checkbox,
  CodeBlock,
  CodeDiff,
  ColorSwatchPicker,
  Combobox,
  CommandBar,
  ConfettiButton,
  ContextMenu,
  ContextMeter,
  ConversionFunnel,
  CopyField,
  DateRangeCalendar,
  Divider,
  Dock,
  ElasticSlider,
  EmptyState,
  FileUpload,
  FilterChips,
  GlowGrid,
  GoalGauge,
  HoldButton,
  ImageCompare,
  Input,
  KeyValueList,
  LiquidSwitch,
  LiveSearch,
  MagneticButton,
  Marquee,
  MetricCard,
  NotificationStack,
  NumberTicker,
  OrbitMenu,
  Pagination,
  PasswordStrength,
  Popover,
  ProgressBar,
  QuantitySelector,
  RadarChart,
  RadioGroup,
  RankingBars,
  Rating,
  ReorderList,
  ScatterPlot,
  ScrambleText,
  ScrollReveal,
  SegmentedControl,
  Select,
  SharedTooltipGroup,
  SideDrawer,
  SidebarNav,
  SkeletonLoader,
  SlideToConfirm,
  SnapCarousel,
  SortableTable,
  Spinner,
  SplitButton,
  SpotlightCard,
  SpringModal,
  SpringTabs,
  StackedBarChart,
  StatusButton,
  StatusStepper,
  StepWizard,
  TagInput,
  Textarea,
  Timeline,
  ToastStack,
  Treemap,
  VectorField,
  VerificationCode,
  VoiceInput,
} from "kyn-ui";
import { useSound } from "./sound-provider";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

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
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];
  const [otpStatus, setOtpStatus] = React.useState<"idle" | "ok" | "err">("idle");
  const [focusMode, setFocusMode] = React.useState(false);
  const [rankingItems, setRankingItems] = React.useState(SAMPLE_RANKING);
  const [toasts, setToasts] = React.useState(INITIAL_TOASTS);
  const [skeletonLoaded, setSkeletonLoaded] = React.useState(false);
  const [tickerValue, setTickerValue] = React.useState(48290);

  switch (slug) {
    case "hold-button":
      return (
        <Card className="w-full max-w-[360px]">
          <CardHeader>
            <CardTitle>{t.holdTitle}</CardTitle>
          </CardHeader>
          <CardDescription className="mb-5">
            {t.holdSubtitle}
          </CardDescription>
          <HoldButton
            label={t.holdLabel}
            holdingLabel={t.holdHolding}
            confirmedLabel={t.holdConfirmed}
            sound={soundEnabled}
          />
        </Card>
      );

    case "agent-steps":
      return (
        <AgentSteps
          title={t.agentTitle}
          actionLabels={{
            run: t.agentRun,
            running: t.agentRunning,
            repeat: t.agentRepeat,
          }}
          steps={SAMPLE_STEPS.map((s, i) => ({
            ...s,
            label: t.agentSteps[i] ?? s.label,
          }))}
          sound={soundEnabled}
        />
      );

    case "activity-bars":
      return (
        <ActivityBars
          title={t.barsTitle}
          subtitle={t.barsSub}
          bars={SAMPLE_BARS}
          sound={soundEnabled}
        />
      );

    case "goal-gauge":
      return (
        <GoalGauge
          title={t.gaugeTitle}
          replayLabel={t.gaugeReplay}
          value={72}
          sound={soundEnabled}
        />
      );

    case "liquid-switch":
      return (
        <Card className="flex w-full max-w-[360px] items-center justify-between">
          <CardTitle>{t.switchTitle}</CardTitle>
          <LiquidSwitch
            checked={focusMode}
            onCheckedChange={setFocusMode}
            ariaLabel={t.switchTitle}
            sound={soundEnabled}
          />
        </Card>
      );

    case "verification-code":
      return (
        <Card className="w-full max-w-[360px]">
          <CardHeader>
            <CardTitle>{t.otpTitle}</CardTitle>
          </CardHeader>
          <CardDescription className="mb-4">
            {otpStatus === "ok"
              ? t.otpVerified
              : otpStatus === "err"
                ? t.otpWrong
                : t.otpHint}
          </CardDescription>
          <VerificationCode
            expectedCode="1234"
            sound={soundEnabled}
            onComplete={(c) => setOtpStatus(c === "1234" ? "ok" : "err")}
          />
        </Card>
      );

    case "magnetic-button":
      return <MagneticButton sound={soundEnabled}>{t.magnetLabel}</MagneticButton>;

    case "notification-stack":
      return (
        <NotificationStack
          items={SAMPLE_NOTIFICATIONS.map((n, i) => ({
            ...n,
            title: t.notifications[i]?.title ?? n.title,
            description: t.notifications[i]?.description ?? n.description,
            time: t.notifications[i]?.time ?? n.time,
          }))}
          sound={soundEnabled}
        />
      );

    case "chat-box":
      return (
        <ChatBox
          defaultMessages={[
            { id: "init", role: "assistant", content: t.chatWelcome },
          ]}
          onSendMessage={async () => {
            await new Promise((r) => setTimeout(r, 900));
            return t.chatReply;
          }}
          sound={soundEnabled}
        />
      );

    case "ai-response":
      return (
        <AIResponse
          title={t.aiTitle}
          idleText={t.aiIdle}
          thinkingText={t.aiThinking}
          responseText={t.aiText}
          labels={{ generate: t.aiGenerate }}
          sound={soundEnabled}
        />
      );

    case "button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" sound={soundEnabled}>
            {t.buttonLabels[0]}
          </Button>
          <Button variant="secondary" sound={soundEnabled}>
            {t.buttonLabels[1]}
          </Button>
          <Button variant="ghost" sound={soundEnabled}>
            {t.buttonLabels[2]}
          </Button>
          <Button variant="danger" sound={soundEnabled}>
            {t.buttonLabels[3]}
          </Button>
        </div>
      );

    case "input":
      return (
        <div className="w-full max-w-[300px]">
          <Input
            label={t.inputLabel}
            defaultValue="kyn-ui"
            placeholder="kyn-ui"
            hint={t.inputHint}
            clearable
          />
        </div>
      );

    case "checkbox":
      return (
        <Checkbox
          defaultChecked
          label={t.checkboxLabel}
          description={t.checkboxDesc}
          sound={soundEnabled}
        />
      );

    case "badge":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="neutral">{t.badgeLabels[0]}</Badge>
          <Badge variant="accent">{t.badgeLabels[1]}</Badge>
          <Badge variant="success">{t.badgeLabels[2]}</Badge>
          <Badge variant="warning">{t.badgeLabels[3]}</Badge>
          <Badge variant="danger">{t.badgeLabels[4]}</Badge>
        </div>
      );

    case "card":
      return (
        <Card interactive className="w-full max-w-[320px]">
          <CardHeader>
            <CardTitle>{t.cardDemoTitle}</CardTitle>
            <Badge variant="success">{t.cardDemoBadge}</Badge>
          </CardHeader>
          <CardDescription>{t.cardDemoDesc}</CardDescription>
        </Card>
      );

    case "ranking-bars":
      return (
        <div className="flex w-full flex-col items-center gap-3">
          <RankingBars
            title={t.rankTitle}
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
            {t.rankShuffle}
          </Button>
        </div>
      );

    case "file-upload":
      return (
        <FileUpload
          label={t.uploadLabel}
          hint={t.uploadHint}
          sound={soundEnabled}
        />
      );

    case "command-bar":
      return (
        <CommandBar
          triggerLabel={t.commandTrigger}
          placeholder={t.commandPlaceholder}
          selectedLabel={t.commandSelected}
          items={SAMPLE_COMMANDS.map((cmd, i) => ({
            ...cmd,
            label: t.commands[i] ?? cmd.label,
          }))}
          sound={soundEnabled}
        />
      );

    case "spring-tabs":
      return (
        <SpringTabs
          tabs={SAMPLE_TABS.map((tb, i) => ({
            ...tb,
            label: t.tabsLabels[i] ?? tb.label,
            content: t.tabContents[i] ?? tb.content,
          }))}
          sound={soundEnabled}
        />
      );

    case "quantity-selector":
      return <QuantitySelector defaultValue={3} sound={soundEnabled} />;

    case "dock":
      return (
        <Dock
          items={SAMPLE_DOCK.map((d, i) => ({
            ...d,
            label: t.dockLabels[i] ?? d.label,
          }))}
          sound={soundEnabled}
        />
      );

    case "confetti-button":
      return <ConfettiButton sound={soundEnabled}>{t.confettiLabel}</ConfettiButton>;

    case "image-compare":
      return (
        <ImageCompare
          beforeLabel={t.compareBefore}
          afterLabel={t.compareAfter}
          before={
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#232329] to-[#111115] text-xs font-medium text-white/70">
              {t.compareBeforeBox}
            </div>
          }
          after={
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#3ecf8e] to-[#238a5c] text-xs font-semibold text-[#0a0a0a]">
              {t.compareAfterBox}
            </div>
          }
        />
      );

    case "action-approval":
      return (
        <ActionApproval
          eyebrow={t.approvalEyebrow}
          title={t.approvalTitle}
          description={t.approvalDesc}
          command="npx prisma migrate deploy"
          labels={{ approve: t.approvalApprove, reject: t.approvalReject }}
          sound={soundEnabled}
        />
      );

    case "context-meter":
      return (
        <ContextMeter
          title={t.ctxTitle}
          remainingLabel={t.ctxRemaining}
          used={74000}
          limit={128000}
        />
      );

    case "conversion-funnel":
      return (
        <ConversionFunnel
          title={t.funnelTitle}
          labels={{
            overall: t.funnelOverall,
            lost: t.funnelLost,
            retained: t.funnelRetained,
          }}
          stages={SAMPLE_FUNNEL.map((s, i) => ({
            ...s,
            label: t.funnelStages[i] ?? s.label,
          }))}
          sound={soundEnabled}
        />
      );

    case "metric-card":
      return (
        <MetricCard
          title={t.metricTitle}
          prefix="$"
          value={48290}
          delta="+18.4%"
          sparkline={[18, 24, 21, 32, 39, 44, 48]}
        />
      );

    case "timeline":
      return (
        <Timeline
          title={t.timelineTitle}
          events={SAMPLE_TIMELINE.map((ev, i) => ({
            ...ev,
            title: t.timelineItems[i]?.title ?? ev.title,
            summary: t.timelineItems[i]?.summary ?? ev.summary,
            details: t.timelineItems[i]?.details ?? ev.details,
          }))}
          sound={soundEnabled}
        />
      );

    case "date-range-calendar":
      return (
        <DateRangeCalendar
          locale={locale}
          weekdays={t.calendarWeekdays}
          labels={{ start: t.calendarStart, end: t.calendarEnd }}
          sound={soundEnabled}
        />
      );

    case "reorder-list":
      return (
        <ReorderList
          title={t.reorderTitle}
          items={SAMPLE_REORDER.map((item, i) => ({
            ...item,
            label: t.reorderItems[i] ?? item.label,
          }))}
          sound={soundEnabled}
        />
      );

    case "password-strength":
      return (
        <PasswordStrength
          title={t.pwTitle}
          placeholder={t.pwPlaceholder}
          labels={{
            show: t.pwShow,
            hide: t.pwHide,
            empty: t.pwEmpty,
            weak: t.pwWeak,
            fair: t.pwFair,
            good: t.pwGood,
            strong: t.pwStrong,
            minLength: t.pwMinLen,
            uppercase: t.pwUpper,
            number: t.pwNum,
            symbol: t.pwSym,
          }}
        />
      );

    case "slide-to-confirm":
      return (
        <SlideToConfirm
          label={t.slideLabel}
          confirmedLabel={t.slideConfirmed}
          sound={soundEnabled}
        />
      );

    case "scroll-reveal":
      return (
        <ScrollReveal>
          <Card interactive className="w-full max-w-[300px]">
            <CardHeader>
              <CardTitle>{t.revealTitle}</CardTitle>
            </CardHeader>
            <CardDescription>{t.revealDesc}</CardDescription>
          </Card>
        </ScrollReveal>
      );

    case "scramble-text":
      return <ScrambleText text={t.scramblePhrase} />;

    case "glow-grid":
      return (
        <GlowGrid
          items={SAMPLE_GLOW_GRID.map((g, i) => ({
            ...g,
            title: t.glowItems[i]?.title ?? g.title,
            description: t.glowItems[i]?.description ?? g.description,
          }))}
        />
      );

    case "vector-field":
      return (
        <VectorField className="flex h-[210px] w-full items-end rounded-[18px] border border-[var(--kyn-border)] bg-[var(--kyn-bg)] p-5">
          <span className="text-xs font-medium text-[var(--kyn-text)]">
            Vector Field
          </span>
        </VectorField>
      );

    case "tag-input":
      return <TagInput sound={soundEnabled} />;

    case "split-button":
      return <SplitButton sound={soundEnabled} />;

    case "code-block":
      return (
        <CodeBlock
          copyLabel={t.copyLabel}
          copiedLabel={t.copiedLabel}
          sound={soundEnabled}
        />
      );

    case "number-ticker":
      return (
        <div className="flex flex-col items-center gap-3">
          <NumberTicker
            value={tickerValue}
            prefix="$"
            className="text-4xl font-semibold"
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              setTickerValue(Math.round(12000 + Math.random() * 88000))
            }
          >
            Randomize
          </Button>
        </div>
      );

    case "popover":
      return <Popover sound={soundEnabled} />;

    case "orbit-menu":
      return <OrbitMenu sound={soundEnabled} />;

    case "marquee":
      return <Marquee />;

    case "combobox":
      return <Combobox sound={soundEnabled} />;

    case "spotlight-card":
      return <SpotlightCard />;

    case "segmented-control":
      return <SegmentedControl sound={soundEnabled} />;

    case "copy-field":
      return (
        <CopyField
          copyLabel={t.copyLabel}
          copiedLabel={t.copiedLabel}
          sound={soundEnabled}
        />
      );

    case "avatar-group":
      return <AvatarGroup sound={soundEnabled} />;

    case "progress-bar":
      return <ProgressBar />;

    case "breadcrumbs":
      return <Breadcrumbs />;

    case "pagination":
      return <Pagination totalPages={6} sound={soundEnabled} />;

    case "sortable-table":
      return <SortableTable sound={soundEnabled} />;

    case "rating":
      return <Rating sound={soundEnabled} />;

    case "color-swatch-picker":
      return <ColorSwatchPicker sound={soundEnabled} />;

    case "area-chart":
      return <AreaChart sound={soundEnabled} />;

    case "stacked-bar-chart":
      return <StackedBarChart sound={soundEnabled} />;

    case "radar-chart":
      return <RadarChart sound={soundEnabled} />;

    case "scatter-plot":
      return <ScatterPlot sound={soundEnabled} />;

    case "treemap":
      return <Treemap sound={soundEnabled} />;

    case "alert-banner":
      return <AlertBanner sound={soundEnabled} />;

    case "empty-state":
      return <EmptyState sound={soundEnabled} />;

    case "filter-chips":
      return <FilterChips sound={soundEnabled} />;

    case "sidebar-nav":
      return <SidebarNav sound={soundEnabled} />;

    case "key-value-list":
      return <KeyValueList sound={soundEnabled} />;

    case "status-stepper":
      return <StatusStepper sound={soundEnabled} />;

    case "side-drawer":
      return <SideDrawer sound={soundEnabled} />;

    case "live-search":
      return <LiveSearch sound={soundEnabled} />;

    case "code-diff":
      return (
        <CodeDiff
          lines={SAMPLE_DIFF}
          labels={{ accept: t.diffAccept, reject: t.diffReject }}
          sound={soundEnabled}
        />
      );

    case "image-compare":
      return (
        <ImageCompare
          className="max-w-[400px]"
          beforeLabel={t.compareBefore}
          afterLabel={t.compareAfter}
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

    case "voice-input":
      return <VoiceInput label={t.voiceIdle} listeningLabel={t.voiceListening} />;

    case "toast-stack":
      return (
        <div className="flex w-full flex-col items-center gap-4">
          <ToastStack
            toasts={toasts.map((item) => {
              const idx = INITIAL_TOASTS.findIndex((x) => x.id === item.id);
              if (idx >= 0 && t.initialToasts[idx]) {
                return {
                  ...item,
                  title: t.initialToasts[idx].title,
                  description: t.initialToasts[idx].description,
                };
              }
              return item;
            })}
            emptyText={t.toastEmpty}
            onDismiss={(id) =>
              setToasts((prev) => prev.filter((item) => item.id !== id))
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
                  title: t.toastNewTitle,
                  description: t.toastNewDesc,
                  variant: "success",
                },
                ...prev,
              ])
            }
          >
            {t.toastAddBtn}
          </Button>
        </div>
      );

    case "spring-modal":
      return (
        <SpringModal
          triggerLabel={t.modalTrigger}
          title={t.modalTitle}
          description={t.modalDesc}
          closeLabel={t.modalClose}
          sound={soundEnabled}
        />
      );

    case "bottom-drawer":
      return (
        <BottomDrawer
          triggerLabel={t.drawerTrigger}
          title={t.drawerTitle}
          sound={soundEnabled}
        >
          <p className="m-0">{t.drawerBody}</p>
        </BottomDrawer>
      );

    case "shared-tooltip":
      return (
        <SharedTooltipGroup
          items={SAMPLE_TOOLTIPS.map((item, i) => ({
            ...item,
            label: t.tooltips[i]?.label ?? item.label,
            tooltip: t.tooltips[i]?.tooltip ?? item.tooltip,
          }))}
          sound={soundEnabled}
        />
      );

    case "context-menu":
      return (
        <ContextMenu
          prompt={t.contextPrompt}
          items={SAMPLE_CONTEXT_ITEMS.map((item, i) => ({
            ...item,
            label: t.contextItems[i] ?? item.label,
          }))}
          sound={soundEnabled}
        />
      );

    case "accordion":
      return (
        <Accordion
          items={SAMPLE_ACCORDION.map((a, i) => ({
            ...a,
            title: t.accordionItems[i]?.title ?? a.title,
            content: t.accordionItems[i]?.content ?? a.content,
          }))}
          sound={soundEnabled}
        />
      );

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
                  {t.skeletonReadyTitle}
                </p>
                <p className="m-0 text-xs text-[var(--kyn-muted)]">
                  {t.skeletonReadyDesc}
                </p>
              </div>
            </div>
          </SkeletonLoader>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setSkeletonLoaded((v) => !v)}
          >
            {skeletonLoaded ? t.skeletonResetBtn : t.skeletonLoadBtn}
          </Button>
        </div>
      );

    case "step-wizard":
      return (
        <StepWizard
          steps={SAMPLE_WIZARD.map((w, i) => ({
            ...w,
            title: t.wizardSteps[i]?.title ?? w.title,
            content: t.wizardSteps[i]?.content ?? w.content,
          }))}
          labels={{ back: t.wizardBack, next: t.wizardNext, finish: t.wizardFinish }}
          sound={soundEnabled}
        />
      );

    case "snap-carousel":
      return (
        <SnapCarousel
          items={SAMPLE_CAROUSEL.map((c, i) => ({
            ...c,
            title: t.carouselItems[i]?.title ?? c.title,
            subtitle: t.carouselItems[i]?.subtitle ?? c.subtitle,
          }))}
          sound={soundEnabled}
        />
      );

    case "status-button":
      return (
        <StatusButton
          labels={{
            idle: t.statusIdle,
            loading: t.statusLoading,
            success: t.statusSuccess,
            error: t.statusError,
          }}
          sound={soundEnabled}
        />
      );

    case "textarea":
      return (
        <div className="w-full max-w-[300px]">
          <Textarea label={t.textareaLabel} placeholder={t.textareaPlaceholder} />
        </div>
      );

    case "select":
      return (
        <div className="w-full max-w-[260px]">
          <Select
            label={t.selectLabel}
            options={[
              { value: "spring", label: t.selectOptions[0] },
              { value: "snappy", label: t.selectOptions[1] },
              { value: "calm", label: t.selectOptions[2] },
            ]}
          />
        </div>
      );

    case "radio-group":
      return (
        <RadioGroup
          options={[
            { value: "dark", label: t.radioOptions[0].label, description: t.radioOptions[0].description },
            { value: "light", label: t.radioOptions[1].label, description: t.radioOptions[1].description },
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
          <Divider label={t.dividerLabel} />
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
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];
  const [localSound, setLocalSound] = React.useState<boolean | null>(null);
  const effectiveSound = localSound ?? soundEnabled;

  // Funnel, Calendar, Command, Toast, Status, Upload, Slide, Drawer state
  const [funnelTitle, setFunnelTitle] = React.useState(t.funnelTitle);
  const [funnelOverall, setFunnelOverall] = React.useState(t.funnelOverall);
  const [funnelLost, setFunnelLost] = React.useState(t.funnelLost);
  const [calLocale, setCalLocale] = React.useState<string>(locale);
  const [calStart, setCalStart] = React.useState(t.calendarStart);
  const [calEnd, setCalEnd] = React.useState(t.calendarEnd);
  const [cmdTrigger, setCmdTrigger] = React.useState(t.commandTrigger);
  const [cmdPlaceholder, setCmdPlaceholder] = React.useState(t.commandPlaceholder);
  const [toastEmpty, setToastEmpty] = React.useState(t.toastEmpty);
  const [toastItems, setToastItems] = React.useState(INITIAL_TOASTS);
  const [statusIdle, setStatusIdle] = React.useState(t.statusIdle);
  const [statusSuccess, setStatusSuccess] = React.useState(t.statusSuccess);
  const [uploadLabel, setUploadLabel] = React.useState(t.uploadLabel);
  const [slideLabel, setSlideLabel] = React.useState(t.slideLabel);
  const [slideConfirmed, setSlideConfirmed] = React.useState(t.slideConfirmed);
  const [drawerTrigger, setDrawerTrigger] = React.useState(t.drawerTrigger);
  const [drawerTitle, setDrawerTitle] = React.useState(t.drawerTitle);

  // HoldButton state
  const [holdLabel, setHoldLabel] = React.useState("Hold to delete");
  const [holdDuration, setHoldDuration] = React.useState(1200);

  // GoalGauge state
  const [gaugeValue, setGaugeValue] = React.useState(72);
  const [gaugeTitle, setGaugeTitle] = React.useState("Monthly goal");
  const [gaugeReplay, setGaugeReplay] = React.useState(true);

  // LiquidSwitch state
  const [switchChecked, setSwitchChecked] = React.useState(false);
  const [switchLabel, setSwitchLabel] = React.useState("Focus mode");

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

  // ImageCompare state
  const [beforeLabel, setBeforeLabel] = React.useState("Before");
  const [afterLabel, setAfterLabel] = React.useState("After");
  const [showCompareLabels, setShowCompareLabels] = React.useState(true);

  // ActionApproval state
  const [approvalEyebrow, setApprovalEyebrow] = React.useState("Agent permission");
  const [approvalTitle, setApprovalTitle] = React.useState("Run database migration");
  const [approvalDesc, setApprovalDesc] = React.useState(
    "The agent wants to apply 2 pending migrations."
  );
  const [approvalCommand, setApprovalCommand] = React.useState(
    "npx prisma migrate deploy"
  );
  const [approvalApprove, setApprovalApprove] = React.useState("Approve");
  const [approvalReject, setApprovalReject] = React.useState("Reject");

  // CodeDiff state
  const [diffFilename, setDiffFilename] = React.useState("src/theme.ts");
  const [diffAccept, setDiffAccept] = React.useState("Accept");
  const [diffReject, setDiffReject] = React.useState("Reject");

  // AIResponse state
  const [aiTitle, setAiTitle] = React.useState("AI Response");
  const [aiGenerate, setAiGenerate] = React.useState("Generate response");

  // StepWizard state
  const [wizardBack, setWizardBack] = React.useState("Back");
  const [wizardNext, setWizardNext] = React.useState("Next");
  const [wizardFinish, setWizardFinish] = React.useState("Finish");

  // PasswordStrength state
  const [pwTitle, setPwTitle] = React.useState("Create password");
  const [pwPlaceholder, setPwPlaceholder] = React.useState("Type a password...");
  const [pwShow, setPwShow] = React.useState("Show");
  const [pwHide, setPwHide] = React.useState("Hide");
  const [pwEmpty, setPwEmpty] = React.useState("Enter password");
  const [pwWeak, setPwWeak] = React.useState("Weak");
  const [pwStrong, setPwStrong] = React.useState("Strong");
  const [pwMinLen, setPwMinLen] = React.useState("At least 8 characters");
  const [pwUpper, setPwUpper] = React.useState("One uppercase letter");
  const [pwNum, setPwNum] = React.useState("One number");
  const [pwSym, setPwSym] = React.useState("One symbol");

  // Extra 27 component playground states
  const [agentTitle, setAgentTitle] = React.useState("Agent");
  const [agentRun, setAgentRun] = React.useState("Run");
  const [agentRepeat, setAgentRepeat] = React.useState("Repeat");
  const [barsTitle, setBarsTitle] = React.useState("Activity");
  const [barsSub, setBarsSub] = React.useState("Week");
  const [barsUnit, setBarsUnit] = React.useState("min");
  const [notifExpanded, setNotifExpanded] = React.useState(false);
  const [chatTitle, setChatTitle] = React.useState("Chat");
  const [chatPlaceholder, setChatPlaceholder] = React.useState("Ask something");
  const [cardTitle, setCardTitle] = React.useState("Kyn Card");
  const [cardDesc, setCardDesc] = React.useState(
    "Clean surface container using --kyn-* CSS variables."
  );
  const [cardInteractive, setCardInteractive] = React.useState(true);
  const [rankTitle, setRankTitle] = React.useState("Adoption score");
  const [rankItems, setRankItems] = React.useState(SAMPLE_RANKING);
  const [tabValue, setTabValue] = React.useState("overview");
  const [qtyValue, setQtyValue] = React.useState(3);
  const [dockMaxSize, setDockMaxSize] = React.useState(68);
  const [confettiLabel, setConfettiLabel] = React.useState("Celebrate");
  const [confettiCount, setConfettiCount] = React.useState(24);
  const [metricTitle, setMetricTitle] = React.useState("Monthly recurring revenue");
  const [metricPrefix, setMetricPrefix] = React.useState("$");
  const [metricDelta, setMetricDelta] = React.useState("+18.4%");
  const [timelineTitle, setTimelineTitle] = React.useState("Timeline");
  const [reorderTitle, setReorderTitle] = React.useState("Priority queue");
  const [revealOffset, setRevealOffset] = React.useState(20);
  const [revealKey, setRevealKey] = React.useState(0);
  const [revealTitle, setRevealTitle] = React.useState("Viewport Reveal");
  const [revealDesc, setRevealDesc] = React.useState(
    "Animates in with spring physics when scrolled into view."
  );
  const [scrambleStr, setScrambleStr] = React.useState("KYN DESIGN SYSTEM");
  const [glowColor, setGlowColor] = React.useState("#3ecf8e");
  const [ctxPrompt, setCtxPrompt] = React.useState("Right-click or long-press here");
  const [accMultiple, setAccMultiple] = React.useState(false);
  const [skelLoaded, setSkelLoaded] = React.useState(false);
  const [taLabel, setTaLabel] = React.useState("Release notes");
  const [taError, setTaError] = React.useState("");
  const [selLabel, setSelLabel] = React.useState("Motion preset");
  const [selVal, setSelVal] = React.useState("spring");
  const [radioVal, setRadioVal] = React.useState("dark");
  const [avFallback, setAvFallback] = React.useState("RD");
  const [avStatus, setAvStatus] = React.useState<"online" | "busy" | "offline">("online");
  const [divLabel, setDivLabel] = React.useState("OR");
  const [spinSize, setSpinSize] = React.useState<"sm" | "md" | "lg">("md");
  const [uploadHint, setUploadHint] = React.useState(t.uploadHint);
  const [notifTitle, setNotifTitle] = React.useState("New comment");
  const [scrambleSpeed, setScrambleSpeed] = React.useState(32);
  const [scrambleHover, setScrambleHover] = React.useState(true);
  const [carouselTitle, setCarouselTitle] = React.useState("Spring Physics");
  const [accFirstTitle, setAccFirstTitle] = React.useState("How does Kyn UI work?");
  const [radioFirstLabel, setRadioFirstLabel] = React.useState("Dark mode");
  const [spinLabel, setSpinLabel] = React.useState("Loading");

  React.useEffect(() => {
    const s = LOCALE_STRINGS[locale];
    setFunnelTitle(s.funnelTitle);
    setFunnelOverall(s.funnelOverall);
    setFunnelLost(s.funnelLost);
    setCalLocale(locale);
    setCalStart(s.calendarStart);
    setCalEnd(s.calendarEnd);
    setCmdTrigger(s.commandTrigger);
    setCmdPlaceholder(s.commandPlaceholder);
    setToastEmpty(s.toastEmpty);
    setStatusIdle(s.statusIdle);
    setStatusSuccess(s.statusSuccess);
    setUploadLabel(s.uploadLabel);
    setSlideLabel(s.slideLabel);
    setSlideConfirmed(s.slideConfirmed);
    setDrawerTrigger(s.drawerTrigger);
    setDrawerTitle(s.drawerTitle);
    setBeforeLabel(s.compareBefore);
    setAfterLabel(s.compareAfter);
    setApprovalEyebrow(s.approvalEyebrow);
    setApprovalTitle(s.approvalTitle);
    setApprovalDesc(s.approvalDesc);
    setApprovalApprove(s.approvalApprove);
    setApprovalReject(s.approvalReject);
    setDiffAccept(s.diffAccept);
    setDiffReject(s.diffReject);
    setAiTitle(s.aiTitle);
    setAiGenerate(s.aiGenerate);
    setWizardBack(s.wizardBack);
    setWizardNext(s.wizardNext);
    setWizardFinish(s.wizardFinish);
    setPwTitle(s.pwTitle);
    setPwPlaceholder(s.pwPlaceholder);
    setPwShow(s.pwShow);
    setPwHide(s.pwHide);
    setPwEmpty(s.pwEmpty);
    setPwWeak(s.pwWeak);
    setPwStrong(s.pwStrong);
    setPwMinLen(s.pwMinLen);
    setPwUpper(s.pwUpper);
    setPwNum(s.pwNum);
    setPwSym(s.pwSym);
    setModalTrigger(s.modalTrigger);
    setModalClose(s.modalClose);
    setCtxTitle(s.ctxTitle);
    setCtxRemaining(s.ctxRemaining);
    setVoiceLabel(s.voiceIdle);
  }, [locale]);

  // SpringModal state
  const [modalTrigger, setModalTrigger] = React.useState("Open modal");
  const [modalClose, setModalClose] = React.useState("Done");

  // ContextMeter text state
  const [ctxTitle, setCtxTitle] = React.useState("Context window");
  const [ctxRemaining, setCtxRemaining] = React.useState("remaining");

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
          preview={<GoalGauge title={gaugeTitle} value={gaugeValue} showReplay={gaugeReplay} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input label="title" value={gaugeTitle} onChange={(e) => setGaugeTitle(e.target.value)} />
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
              <Checkbox label="showReplay" checked={gaugeReplay} onCheckedChange={setGaugeReplay} />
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
              <CardTitle>{switchLabel}</CardTitle>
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
              <Input label="label" value={switchLabel} onChange={(e) => setSwitchLabel(e.target.value)} />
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
          preview={
            <ContextMeter
              title={ctxTitle}
              remainingLabel={ctxRemaining}
              used={ctxUsed * 1000}
              limit={128000}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="title"
                value={ctxTitle}
                onChange={(e) => setCtxTitle(e.target.value)}
              />
              <Input
                label="remainingLabel"
                value={ctxRemaining}
                onChange={(e) => setCtxRemaining(e.target.value)}
              />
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

    case "action-approval":
      return (
        <PlaygroundShell
          preview={
            <ActionApproval
              eyebrow={approvalEyebrow}
              title={approvalTitle}
              description={approvalDesc}
              command={approvalCommand}
              labels={{ approve: approvalApprove, reject: approvalReject }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="eyebrow"
                value={approvalEyebrow}
                onChange={(e) => setApprovalEyebrow(e.target.value)}
              />
              <Input
                label="title"
                value={approvalTitle}
                onChange={(e) => setApprovalTitle(e.target.value)}
              />
              <Input
                label="description"
                value={approvalDesc}
                onChange={(e) => setApprovalDesc(e.target.value)}
              />
              <Input
                label="command"
                value={approvalCommand}
                onChange={(e) => setApprovalCommand(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="labels.approve"
                  value={approvalApprove}
                  onChange={(e) => setApprovalApprove(e.target.value)}
                />
                <Input
                  label="labels.reject"
                  value={approvalReject}
                  onChange={(e) => setApprovalReject(e.target.value)}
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

    case "code-diff":
      return (
        <PlaygroundShell
          preview={
            <CodeDiff
              filename={diffFilename}
              lines={SAMPLE_DIFF}
              labels={{ accept: diffAccept, reject: diffReject }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="filename"
                value={diffFilename}
                onChange={(e) => setDiffFilename(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="labels.accept"
                  value={diffAccept}
                  onChange={(e) => setDiffAccept(e.target.value)}
                />
                <Input
                  label="labels.reject"
                  value={diffReject}
                  onChange={(e) => setDiffReject(e.target.value)}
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

    case "ai-response":
      return (
        <PlaygroundShell
          preview={
            <AIResponse
              title={aiTitle}
              responseText={SAMPLE_AI_TEXT}
              labels={{ generate: aiGenerate }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="title"
                value={aiTitle}
                onChange={(e) => setAiTitle(e.target.value)}
              />
              <Input
                label="labels.generate"
                value={aiGenerate}
                onChange={(e) => setAiGenerate(e.target.value)}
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

    case "step-wizard":
      return (
        <PlaygroundShell
          preview={
            <StepWizard
              steps={SAMPLE_WIZARD}
              labels={{
                back: wizardBack,
                next: wizardNext,
                finish: wizardFinish,
              }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <div className="grid grid-cols-3 gap-2">
                <Input
                  label="back"
                  value={wizardBack}
                  onChange={(e) => setWizardBack(e.target.value)}
                />
                <Input
                  label="next"
                  value={wizardNext}
                  onChange={(e) => setWizardNext(e.target.value)}
                />
                <Input
                  label="finish"
                  value={wizardFinish}
                  onChange={(e) => setWizardFinish(e.target.value)}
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

    case "password-strength":
      return (
        <PlaygroundShell
          preview={
            <PasswordStrength
              title={pwTitle}
              placeholder={pwPlaceholder}
              labels={{
                show: pwShow,
                hide: pwHide,
                empty: pwEmpty,
                weak: pwWeak,
                strong: pwStrong,
                minLength: pwMinLen,
                uppercase: pwUpper,
                number: pwNum,
                symbol: pwSym,
              }}
            />
          }
          controls={
            <>
              <div className="flex items-center justify-between">
                <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                  Props Controls
                </h2>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setPwTitle("Criar senha");
                    setPwPlaceholder("Digite uma senha...");
                    setPwShow("Mostrar");
                    setPwHide("Ocultar");
                    setPwEmpty("Digite uma senha");
                    setPwWeak("Fraca");
                    setPwStrong("Forte");
                    setPwMinLen("Pelo menos 8 caracteres");
                    setPwUpper("Uma letra maiúscula");
                    setPwNum("Um número");
                    setPwSym("Um símbolo");
                  }}
                >
                  PT-BR
                </Button>
              </div>
              <Input
                label="title"
                value={pwTitle}
                onChange={(e) => setPwTitle(e.target.value)}
              />
              <Input
                label="placeholder"
                value={pwPlaceholder}
                onChange={(e) => setPwPlaceholder(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="labels.show"
                  value={pwShow}
                  onChange={(e) => setPwShow(e.target.value)}
                />
                <Input
                  label="labels.hide"
                  value={pwHide}
                  onChange={(e) => setPwHide(e.target.value)}
                />
                <Input
                  label="labels.empty"
                  value={pwEmpty}
                  onChange={(e) => setPwEmpty(e.target.value)}
                />
                <Input
                  label="labels.strong"
                  value={pwStrong}
                  onChange={(e) => setPwStrong(e.target.value)}
                />
              </div>
              <Input
                label="labels.minLength"
                value={pwMinLen}
                onChange={(e) => setPwMinLen(e.target.value)}
              />
              <Input
                label="labels.uppercase"
                value={pwUpper}
                onChange={(e) => setPwUpper(e.target.value)}
              />
            </>
          }
        />
      );

    case "spring-modal":
      return (
        <PlaygroundShell
          preview={
            <SpringModal
              triggerLabel={modalTrigger}
              title="Delete workspace?"
              description="Focus is trapped inside this modal. Press Escape or Tab to test."
              closeLabel={modalClose}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="triggerLabel"
                value={modalTrigger}
                onChange={(e) => setModalTrigger(e.target.value)}
              />
              <Input
                label="closeLabel"
                value={modalClose}
                onChange={(e) => setModalClose(e.target.value)}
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

    case "image-compare":
      return (
        <PlaygroundShell
          preview={
            <ImageCompare
              className="max-w-[400px]"
              beforeLabel={beforeLabel}
              afterLabel={afterLabel}
              showLabels={showCompareLabels}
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
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="beforeLabel"
                value={beforeLabel}
                onChange={(e) => setBeforeLabel(e.target.value)}
              />
              <Input
                label="afterLabel"
                value={afterLabel}
                onChange={(e) => setAfterLabel(e.target.value)}
              />
              <Checkbox
                label="showLabels"
                checked={showCompareLabels}
                onCheckedChange={setShowCompareLabels}
              />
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

    case "image-compare":
      return (
        <PlaygroundShell
          preview={
            <ImageCompare
              className="max-w-[400px]"
              beforeLabel={beforeLabel}
              afterLabel={afterLabel}
              showLabels={showCompareLabels}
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
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="beforeLabel"
                value={beforeLabel}
                onChange={(e) => setBeforeLabel(e.target.value)}
              />
              <Input
                label="afterLabel"
                value={afterLabel}
                onChange={(e) => setAfterLabel(e.target.value)}
              />
              <Checkbox
                label="showLabels"
                checked={showCompareLabels}
                onCheckedChange={setShowCompareLabels}
              />
            </>
          }
        />
      );

    case "conversion-funnel":
      return (
        <PlaygroundShell
          preview={
            <ConversionFunnel
              title={funnelTitle}
              labels={{
                overall: funnelOverall,
                lost: funnelLost,
                retained: t.funnelRetained,
              }}
              stages={SAMPLE_FUNNEL}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="title"
                value={funnelTitle}
                onChange={(e) => setFunnelTitle(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="labels.overall"
                  value={funnelOverall}
                  onChange={(e) => setFunnelOverall(e.target.value)}
                />
                <Input
                  label="labels.lost"
                  value={funnelLost}
                  onChange={(e) => setFunnelLost(e.target.value)}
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

    case "date-range-calendar":
      return (
        <PlaygroundShell
          preview={
            <DateRangeCalendar
              locale={calLocale}
              weekdays={t.calendarWeekdays}
              labels={{ start: calStart, end: calEnd }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="locale"
                value={calLocale}
                onChange={(e) => setCalLocale(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="labels.start"
                  value={calStart}
                  onChange={(e) => setCalStart(e.target.value)}
                />
                <Input
                  label="labels.end"
                  value={calEnd}
                  onChange={(e) => setCalEnd(e.target.value)}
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

    case "command-bar":
      return (
        <PlaygroundShell
          preview={
            <CommandBar
              triggerLabel={cmdTrigger}
              placeholder={cmdPlaceholder}
              selectedLabel={t.commandSelected}
              items={SAMPLE_COMMANDS}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="triggerLabel"
                value={cmdTrigger}
                onChange={(e) => setCmdTrigger(e.target.value)}
              />
              <Input
                label="placeholder"
                value={cmdPlaceholder}
                onChange={(e) => setCmdPlaceholder(e.target.value)}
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

    case "toast-stack":
      return (
        <PlaygroundShell
          preview={
            <div className="flex w-full flex-col items-center gap-4">
              <ToastStack
                toasts={toastItems}
                emptyText={toastEmpty}
                onDismiss={(id) =>
                  setToastItems((prev) => prev.filter((item) => item.id !== id))
                }
                sound={effectiveSound}
              />
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setToastItems((prev) => [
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
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="emptyText"
                value={toastEmpty}
                onChange={(e) => setToastEmpty(e.target.value)}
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

    case "status-button":
      return (
        <PlaygroundShell
          preview={
            <StatusButton
              labels={{
                idle: statusIdle,
                loading: t.statusLoading,
                success: statusSuccess,
                error: t.statusError,
              }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="labels.idle"
                value={statusIdle}
                onChange={(e) => setStatusIdle(e.target.value)}
              />
              <Input
                label="labels.success"
                value={statusSuccess}
                onChange={(e) => setStatusSuccess(e.target.value)}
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

    case "file-upload":
      return (
        <PlaygroundShell
          preview={
            <FileUpload
              label={uploadLabel}
              hint={uploadHint}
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
                value={uploadLabel}
                onChange={(e) => setUploadLabel(e.target.value)}
              />
              <Input
                label="hint"
                value={uploadHint}
                onChange={(e) => setUploadHint(e.target.value)}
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

    case "slide-to-confirm":
      return (
        <PlaygroundShell
          preview={
            <SlideToConfirm
              label={slideLabel}
              confirmedLabel={slideConfirmed}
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
                value={slideLabel}
                onChange={(e) => setSlideLabel(e.target.value)}
              />
              <Input
                label="confirmedLabel"
                value={slideConfirmed}
                onChange={(e) => setSlideConfirmed(e.target.value)}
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

    case "bottom-drawer":
      return (
        <PlaygroundShell
          preview={
            <BottomDrawer
              triggerLabel={drawerTrigger}
              title={drawerTitle}
              sound={effectiveSound}
            >
              <p className="m-0">
                Drag this sheet downward or press Escape to dismiss.
              </p>
            </BottomDrawer>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input
                label="triggerLabel"
                value={drawerTrigger}
                onChange={(e) => setDrawerTrigger(e.target.value)}
              />
              <Input
                label="title"
                value={drawerTitle}
                onChange={(e) => setDrawerTitle(e.target.value)}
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

    case "agent-steps":
      return (
        <PlaygroundShell
          preview={
            <AgentSteps
              title={agentTitle}
              steps={SAMPLE_STEPS}
              actionLabels={{ run: agentRun, running: "...", repeat: agentRepeat }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={agentTitle} onChange={(e) => setAgentTitle(e.target.value)} />
              <div className="grid grid-cols-2 gap-2">
                <Input label="actionLabels.run" value={agentRun} onChange={(e) => setAgentRun(e.target.value)} />
                <Input label="actionLabels.repeat" value={agentRepeat} onChange={(e) => setAgentRepeat(e.target.value)} />
              </div>
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "activity-bars":
      return (
        <PlaygroundShell
          preview={<ActivityBars title={barsTitle} subtitle={barsSub} unit={barsUnit} bars={SAMPLE_BARS} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={barsTitle} onChange={(e) => setBarsTitle(e.target.value)} />
              <div className="grid grid-cols-2 gap-2">
                <Input label="subtitle" value={barsSub} onChange={(e) => setBarsSub(e.target.value)} />
                <Input label="unit" value={barsUnit} onChange={(e) => setBarsUnit(e.target.value)} />
              </div>
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "notification-stack":
      return (
        <PlaygroundShell
          preview={
            <NotificationStack
              items={SAMPLE_NOTIFICATIONS.map((n, idx) =>
                idx === 0 ? { ...n, title: notifTitle } : n
              )}
              expanded={notifExpanded}
              onExpandedChange={setNotifExpanded}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                Props Controls
              </h2>
              <Input label="first item title" value={notifTitle} onChange={(e) => setNotifTitle(e.target.value)} />
              <Checkbox label="expanded" checked={notifExpanded} onCheckedChange={setNotifExpanded} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "chat-box":
      return (
        <PlaygroundShell
          preview={
            <ChatBox
              title={chatTitle}
              placeholder={chatPlaceholder}
              defaultMessages={[{ id: "init", role: "assistant", content: "Hello! How can I help?" }]}
              onSendMessage={async () => {
                await new Promise((r) => setTimeout(r, 700));
                return "This is a sample reply.";
              }}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={chatTitle} onChange={(e) => setChatTitle(e.target.value)} />
              <Input label="placeholder" value={chatPlaceholder} onChange={(e) => setChatPlaceholder(e.target.value)} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "card":
      return (
        <PlaygroundShell
          preview={
            <Card interactive={cardInteractive} className="w-full max-w-[320px]">
              <CardHeader><CardTitle>{cardTitle}</CardTitle><Badge variant="success">Tokenized</Badge></CardHeader>
              <CardDescription>{cardDesc}</CardDescription>
            </Card>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={cardTitle} onChange={(e) => setCardTitle(e.target.value)} />
              <Input label="description" value={cardDesc} onChange={(e) => setCardDesc(e.target.value)} />
              <Checkbox label="interactive" checked={cardInteractive} onCheckedChange={setCardInteractive} />
            </>
          }
        />
      );

    case "ranking-bars":
      return (
        <PlaygroundShell
          preview={<RankingBars title={rankTitle} items={rankItems} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={rankTitle} onChange={(e) => setRankTitle(e.target.value)} />
              <Button size="sm" variant="secondary" onClick={() => setRankItems((prev) => prev.map((i) => ({ ...i, value: Math.round(30 + Math.random() * 70) })))}>
                Shuffle scores
              </Button>
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "spring-tabs":
      return (
        <PlaygroundShell
          preview={<SpringTabs value={tabValue} onValueChange={setTabValue} tabs={SAMPLE_TABS} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_TABS.map((tb) => (
                  <Button key={tb.id} size="sm" variant={tabValue === tb.id ? "primary" : "secondary"} onClick={() => setTabValue(tb.id)}>
                    {tb.label}
                  </Button>
                ))}
              </div>
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "quantity-selector":
      return (
        <PlaygroundShell
          preview={<QuantitySelector value={qtyValue} onValueChange={setQtyValue} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <div className="flex justify-between text-xs text-[var(--kyn-muted)]"><span>value</span><span className="font-mono text-[var(--kyn-text)]">{qtyValue}</span></div>
              <ElasticSlider card={false} showValue={false} showTicks={false} trackHeight={32} min={0} max={99} value={qtyValue} onValueChange={setQtyValue} sound={effectiveSound} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "dock":
      return (
        <PlaygroundShell
          preview={<Dock items={SAMPLE_DOCK} maxSize={dockMaxSize} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <div className="flex justify-between text-xs text-[var(--kyn-muted)]"><span>maxSize</span><span className="font-mono text-[var(--kyn-text)]">{dockMaxSize}px</span></div>
              <ElasticSlider card={false} showValue={false} showTicks={false} trackHeight={32} min={48} max={92} value={dockMaxSize} onValueChange={setDockMaxSize} sound={effectiveSound} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "confetti-button":
      return (
        <PlaygroundShell
          preview={<ConfettiButton particleCount={confettiCount} sound={effectiveSound}>{confettiLabel}</ConfettiButton>}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="children" value={confettiLabel} onChange={(e) => setConfettiLabel(e.target.value)} />
              <div className="flex justify-between text-xs text-[var(--kyn-muted)]"><span>particleCount</span><span className="font-mono text-[var(--kyn-text)]">{confettiCount}</span></div>
              <ElasticSlider card={false} showValue={false} showTicks={false} trackHeight={32} min={8} max={60} value={confettiCount} onValueChange={setConfettiCount} sound={effectiveSound} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "metric-card":
      return (
        <PlaygroundShell
          preview={<MetricCard title={metricTitle} prefix={metricPrefix} value={48290} delta={metricDelta} sparkline={[18, 24, 21, 32, 39, 44, 48]} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={metricTitle} onChange={(e) => setMetricTitle(e.target.value)} />
              <div className="grid grid-cols-2 gap-2">
                <Input label="prefix" value={metricPrefix} onChange={(e) => setMetricPrefix(e.target.value)} />
                <Input label="delta" value={metricDelta} onChange={(e) => setMetricDelta(e.target.value)} />
              </div>
            </>
          }
        />
      );

    case "timeline":
      return (
        <PlaygroundShell
          preview={<Timeline title={timelineTitle} events={SAMPLE_TIMELINE} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={timelineTitle} onChange={(e) => setTimelineTitle(e.target.value)} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "reorder-list":
      return (
        <PlaygroundShell
          preview={<ReorderList title={reorderTitle} items={SAMPLE_REORDER} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="title" value={reorderTitle} onChange={(e) => setReorderTitle(e.target.value)} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "scroll-reveal":
      return (
        <PlaygroundShell
          preview={
            <ScrollReveal key={`${revealOffset}-${revealKey}`} offsetY={revealOffset}>
              <Card interactive className="w-full max-w-[300px]">
                <CardHeader><CardTitle>{revealTitle}</CardTitle></CardHeader>
                <CardDescription>{revealDesc}</CardDescription>
              </Card>
            </ScrollReveal>
          }
          controls={
            <>
              <div className="flex items-center justify-between">
                <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
                <Button size="sm" variant="secondary" onClick={() => setRevealKey((k) => k + 1)}>
                  Replay
                </Button>
              </div>
              <Input label="title (children)" value={revealTitle} onChange={(e) => setRevealTitle(e.target.value)} />
              <Input label="description (children)" value={revealDesc} onChange={(e) => setRevealDesc(e.target.value)} />
              <div className="flex justify-between text-xs text-[var(--kyn-muted)]"><span>offsetY</span><span className="font-mono text-[var(--kyn-text)]">{revealOffset}px</span></div>
              <ElasticSlider card={false} showValue={false} showTicks={false} trackHeight={32} min={0} max={60} value={revealOffset} onValueChange={setRevealOffset} sound={effectiveSound} />
            </>
          }
        />
      );

    case "scramble-text":
      return (
        <PlaygroundShell
          preview={<ScrambleText text={scrambleStr} speed={scrambleSpeed} triggerOnHover={scrambleHover} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="text" value={scrambleStr} onChange={(e) => setScrambleStr(e.target.value)} />
              <div className="flex justify-between text-xs text-[var(--kyn-muted)]"><span>speed</span><span className="font-mono text-[var(--kyn-text)]">{scrambleSpeed}ms</span></div>
              <ElasticSlider card={false} showValue={false} showTicks={false} trackHeight={32} min={15} max={80} value={scrambleSpeed} onValueChange={setScrambleSpeed} sound={effectiveSound} />
              <Checkbox label="triggerOnHover" checked={scrambleHover} onCheckedChange={setScrambleHover} />
            </>
          }
        />
      );

    case "glow-grid":
      return (
        <PlaygroundShell
          preview={<GlowGrid items={SAMPLE_GLOW_GRID} glowColor={glowColor} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <div className="flex flex-wrap gap-2">
                {["#3ecf8e", "#8b7cff", "#f5c542", "#ff6b4a", "#5fb4ff"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setGlowColor(c)}
                    style={{ backgroundColor: c }}
                    aria-label={`Set glow ${c}`}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 ${glowColor === c ? "scale-110 border-[var(--kyn-text)]" : "border-transparent"}`}
                  />
                ))}
              </div>
            </>
          }
        />
      );

    case "shared-tooltip":
      return (
        <PlaygroundShell
          preview={<SharedTooltipGroup items={SAMPLE_TOOLTIPS} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "context-menu":
      return (
        <PlaygroundShell
          preview={<ContextMenu prompt={ctxPrompt} items={SAMPLE_CONTEXT_ITEMS} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="prompt" value={ctxPrompt} onChange={(e) => setCtxPrompt(e.target.value)} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "accordion":
      return (
        <PlaygroundShell
          preview={
            <Accordion
              items={SAMPLE_ACCORDION.map((item, idx) =>
                idx === 0 ? { ...item, title: accFirstTitle } : item
              )}
              multiple={accMultiple}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="first item title" value={accFirstTitle} onChange={(e) => setAccFirstTitle(e.target.value)} />
              <Checkbox label="multiple" checked={accMultiple} onCheckedChange={setAccMultiple} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "skeleton-loader":
      return (
        <PlaygroundShell
          preview={
            <SkeletonLoader loaded={skelLoaded}>
              <div className="flex items-center gap-3">
                <Avatar fallback="KY" status="online" />
                <div>
                  <p className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Kyn UI Ready</p>
                  <p className="m-0 text-xs text-[var(--kyn-muted)]">Content loaded smoothly.</p>
                </div>
              </div>
            </SkeletonLoader>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox label="loaded" checked={skelLoaded} onCheckedChange={setSkelLoaded} />
            </>
          }
        />
      );

    case "snap-carousel":
      return (
        <PlaygroundShell
          preview={
            <SnapCarousel
              items={SAMPLE_CAROUSEL.map((s, idx) =>
                idx === 0 ? { ...s, title: carouselTitle } : s
              )}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="slide 1 title" value={carouselTitle} onChange={(e) => setCarouselTitle(e.target.value)} />
              <Checkbox label="sound (Web Audio)" checked={effectiveSound} onCheckedChange={setLocalSound} />
            </>
          }
        />
      );

    case "textarea":
      return (
        <PlaygroundShell
          preview={<div className="w-full max-w-[320px]"><Textarea label={taLabel} placeholder="Describe changes..." error={taError || undefined} /></div>}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="label" value={taLabel} onChange={(e) => setTaLabel(e.target.value)} />
              <Input label="error" value={taError} placeholder="Optional error message" onChange={(e) => setTaError(e.target.value)} />
            </>
          }
        />
      );

    case "select":
      return (
        <PlaygroundShell
          preview={
            <div className="w-full max-w-[260px]">
              <Select
                label={selLabel}
                value={selVal}
                onValueChange={setSelVal}
                options={[
                  { value: "spring", label: "Spring physics" },
                  { value: "snappy", label: "Snappy" },
                  { value: "calm", label: "Reduced motion" },
                ]}
              />
            </div>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="label" value={selLabel} onChange={(e) => setSelLabel(e.target.value)} />
            </>
          }
        />
      );

    case "radio-group":
      return (
        <PlaygroundShell
          preview={
            <RadioGroup
              value={radioVal}
              onValueChange={setRadioVal}
              options={[
                { value: "dark", label: radioFirstLabel, description: "Default high-contrast" },
                { value: "light", label: "Light mode", description: "Clean daylight palette" },
              ]}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="first option label" value={radioFirstLabel} onChange={(e) => setRadioFirstLabel(e.target.value)} />
              <div className="flex gap-2">
                {(["dark", "light"] as const).map((v) => (
                  <Button key={v} size="sm" variant={radioVal === v ? "primary" : "secondary"} onClick={() => setRadioVal(v)}>{v}</Button>
                ))}
              </div>
            </>
          }
        />
      );

    case "avatar":
      return (
        <PlaygroundShell
          preview={<Avatar fallback={avFallback || "KY"} size="lg" status={avStatus} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="fallback" value={avFallback} onChange={(e) => setAvFallback(e.target.value)} />
              <div className="flex gap-2">
                {(["online", "busy", "offline"] as const).map((st) => (
                  <Button key={st} size="sm" variant={avStatus === st ? "primary" : "secondary"} onClick={() => setAvStatus(st)}>{st}</Button>
                ))}
              </div>
            </>
          }
        />
      );

    case "divider":
      return (
        <PlaygroundShell
          preview={<div className="w-full max-w-[280px]"><Divider label={divLabel || undefined} /></div>}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="label" value={divLabel} placeholder="Optional label" onChange={(e) => setDivLabel(e.target.value)} />
            </>
          }
        />
      );

    case "spinner":
      return (
        <PlaygroundShell
          preview={<Spinner size={spinSize} label={spinLabel} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Input label="label (aria-label)" value={spinLabel} onChange={(e) => setSpinLabel(e.target.value)} />
              <div className="flex gap-2">
                {(["sm", "md", "lg"] as const).map((sz) => (
                  <Button key={sz} size="sm" variant={spinSize === sz ? "primary" : "secondary"} onClick={() => setSpinSize(sz)}>{sz}</Button>
                ))}
              </div>
            </>
          }
        />
      );

    case "vector-field":
      return (
        <PlaygroundShell
          preview={
            <VectorField className="flex h-[300px] w-full items-end rounded-[18px] border border-[var(--kyn-border)] bg-[var(--kyn-bg)] p-6">
              <div>
                <p className="m-0 text-lg font-semibold text-[var(--kyn-text)]">
                  Vector Field
                </p>
                <p className="m-0 mt-1 text-xs text-[var(--kyn-muted)]">
                  Move the cursor to orient nearby dashes.
                </p>
              </div>
            </VectorField>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <p className="m-0 text-xs text-[var(--kyn-muted)]">
                Lightweight 2D Canvas field of micro-dashes with spring-damped pointer orientation, reduced-motion support, and automatic dark/light theming.
              </p>
            </>
          }
        />
      );

    case "tag-input":
      return (
        <PlaygroundShell
          preview={<TagInput label="Keywords" sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "split-button":
      return (
        <PlaygroundShell
          preview={<SplitButton sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "code-block":
      return (
        <PlaygroundShell
          preview={
            <CodeBlock
              showLineNumbers
              copyLabel={t.copyLabel}
              copiedLabel={t.copiedLabel}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "number-ticker":
      return (
        <PlaygroundShell
          preview={
            <div className="flex flex-col items-center gap-4">
              <NumberTicker
                value={gaugeValue * 1000}
                prefix="$"
                className="text-4xl font-semibold"
              />
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setGaugeValue(Math.round(15 + Math.random() * 85))
                }
              >
                Randomize
              </Button>
            </div>
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <p className="m-0 text-xs text-[var(--kyn-muted)]">
                Click Randomize to see spring-interpolated counting.
              </p>
            </>
          }
        />
      );

    case "popover":
      return (
        <PlaygroundShell
          preview={<Popover sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "orbit-menu":
      return (
        <PlaygroundShell
          preview={<OrbitMenu sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "marquee":
      return (
        <PlaygroundShell
          preview={<Marquee />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <p className="m-0 text-xs text-[var(--kyn-muted)]">
                Hover or focus the strip to pause scrolling smoothly.
              </p>
            </>
          }
        />
      );

    case "combobox":
      return (
        <PlaygroundShell
          preview={<Combobox label="Framework" sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "spotlight-card":
      return (
        <PlaygroundShell
          preview={<SpotlightCard />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <p className="m-0 text-xs text-[var(--kyn-muted)]">
                Move your pointer over the card to track the radial spotlight.
              </p>
            </>
          }
        />
      );

    case "segmented-control":
      return (
        <PlaygroundShell
          preview={<SegmentedControl sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "copy-field":
      return (
        <PlaygroundShell
          preview={
            <CopyField
              label="Share URL"
              copyLabel={t.copyLabel}
              copiedLabel={t.copiedLabel}
              sound={effectiveSound}
            />
          }
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "avatar-group":
      return (
        <PlaygroundShell
          preview={<AvatarGroup sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "progress-bar":
      return (
        <PlaygroundShell
          preview={<ProgressBar value={gaugeValue} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setGaugeValue(Math.round(15 + Math.random() * 85))
                }
              >
                Randomize
              </Button>
            </>
          }
        />
      );

    case "breadcrumbs":
      return (
        <PlaygroundShell
          preview={<Breadcrumbs />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <p className="m-0 text-xs text-[var(--kyn-muted)]">
                Accessible Breadcrumb trail with aria-current on the active page.
              </p>
            </>
          }
        />
      );

    case "pagination":
      return (
        <PlaygroundShell
          preview={<Pagination totalPages={8} sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "sortable-table":
      return (
        <PlaygroundShell
          preview={<SortableTable sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "rating":
      return (
        <PlaygroundShell
          preview={<Rating sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "color-swatch-picker":
      return (
        <PlaygroundShell
          preview={<ColorSwatchPicker sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "area-chart":
      return (
        <PlaygroundShell
          preview={<AreaChart sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "stacked-bar-chart":
      return (
        <PlaygroundShell
          preview={<StackedBarChart sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "radar-chart":
      return (
        <PlaygroundShell
          preview={<RadarChart sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "scatter-plot":
      return (
        <PlaygroundShell
          preview={<ScatterPlot sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "treemap":
      return (
        <PlaygroundShell
          preview={<Treemap sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "alert-banner":
      return (
        <PlaygroundShell
          preview={<AlertBanner sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "empty-state":
      return (
        <PlaygroundShell
          preview={<EmptyState sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "filter-chips":
      return (
        <PlaygroundShell
          preview={<FilterChips sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "sidebar-nav":
      return (
        <PlaygroundShell
          preview={<SidebarNav sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "key-value-list":
      return (
        <PlaygroundShell
          preview={<KeyValueList sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "status-stepper":
      return (
        <PlaygroundShell
          preview={<StatusStepper sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "side-drawer":
      return (
        <PlaygroundShell
          preview={<SideDrawer sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
              <Checkbox
                label="sound (Web Audio)"
                checked={effectiveSound}
                onCheckedChange={setLocalSound}
              />
            </>
          }
        />
      );

    case "live-search":
      return (
        <PlaygroundShell
          preview={<LiveSearch sound={effectiveSound} />}
          controls={
            <>
              <h2 className="m-0 text-sm font-semibold text-[var(--kyn-text)]">Props Controls</h2>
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
