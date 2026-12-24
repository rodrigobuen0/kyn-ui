"use client";

import * as React from "react";
import { ArrowDown, Bot, ExternalLink, Terminal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  ElasticSlider,
  HolographicCard,
  NotificationStack,
  RingChart,
} from "kyn-ui";
import { CopyButton } from "@/components/copy-button";
import { useLocale } from "@/components/locale-provider";
import { useSound } from "@/components/sound-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

const RING_COLORS = ["#3ecf8e", "#8b7cff", "#5fb4ff", "#f5c542"];
const RING_VALUES = [42, 26, 18, 14];

export function HomeHero({
  componentCount,
  aiPrompt,
}: {
  componentCount: number;
  aiPrompt: string;
}) {
  const { locale } = useLocale();
  const { soundEnabled } = useSound();
  const t = LOCALE_STRINGS[locale];
  const reducedMotion = useReducedMotion();

  const [hasInteracted, setHasInteracted] = React.useState(false);
  const [sliderValue, setSliderValue] = React.useState(68);

  const stopIdle = () => {
    if (!hasInteracted) setHasInteracted(true);
  };

  const accentWords = React.useMemo(
    () => t.heroTitleAccent.split(" "),
    [t.heroTitleAccent]
  );

  const ringSegments = React.useMemo(
    () =>
      RING_VALUES.map((value, i) => ({
        id: `hero-ring-${i}`,
        label: t.ringLabels[i] ?? `Item ${i + 1}`,
        value,
        color: RING_COLORS[i],
      })),
    [t.ringLabels]
  );

  const notifications = React.useMemo(
    () => [
      {
        id: "hn1",
        icon: "M",
        accentColor: "#8b7cff",
        title: t.notifications[0]?.title ?? "New comment",
        description: t.notifications[0]?.description ?? "Ana replied to you",
        time: t.notifications[0]?.time ?? "now",
      },
      {
        id: "hn2",
        icon: "R",
        accentColor: "#3ecf8e",
        title: t.notifications[1]?.title ?? "Project published",
        description: t.notifications[1]?.description ?? "Version 1.0 is live",
        time: t.notifications[1]?.time ?? "5 min",
      },
    ],
    [t.notifications]
  );

  const scrollToGallery = () => {
    document.getElementById("gallery")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  let charOffset = 0;

  return (
    <section className="relative py-4 sm:py-8 lg:py-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
            {/* Left column: copy & actions */}
            <div className="flex min-w-0 flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--kyn-muted)]">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-3 py-1 font-medium text-[var(--kyn-text)]">
                  <img src="/kyn-icon.svg" alt="" className="h-3.5 w-3.5" />
                  <span>
                    {componentCount} {t.componentsBadge}
                  </span>
                </span>
                <span>{t.springPhysics}</span>
                <span>·</span>
                <span>{t.darkAndLight}</span>
                <span>·</span>
                <span>{t.mitLicense}</span>
              </div>

              <div className="flex flex-col gap-4">
                <h1 className="m-0 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--kyn-text)] sm:text-5xl lg:text-[3.5rem]">
                  <span>{t.heroTitleStart}</span>
                  <span className="text-[#8b7cff]">
                    {accentWords.map((word, wIdx) => {
                      const letters = Array.from(word);
                      const wordStart = charOffset;
                      charOffset += letters.length + 1;
                      return (
                        <span
                          key={`${locale}-w-${wIdx}`}
                          className="inline-block whitespace-nowrap"
                        >
                          {letters.map((char, cIdx) => (
                            <motion.span
                              key={`${locale}-${wIdx}-${cIdx}`}
                              className="inline-block"
                              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={
                                reducedMotion
                                  ? { duration: 0 }
                                  : {
                                    type: "spring",
                                    stiffness: 360,
                                    damping: 22,
                                    delay: 0.08 + (wordStart + cIdx) * 0.018,
                                  }
                              }
                            >
                              {char}
                            </motion.span>
                          ))}
                          {wIdx < accentWords.length - 1 ? "\u00A0" : ""}
                        </span>
                      );
                    })}
                  </span>
                </h1>

                <p className="m-0 max-w-lg text-base leading-relaxed text-[var(--kyn-text)]/80">
                  {t.heroSubtitle}
                </p>
              </div>

              {/* Primary CTA + npm command + discreet AI line */}
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToGallery}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8b7cff] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>{t.browseComponents}</span>
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-4 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Terminal className="h-4 w-4 shrink-0 text-[var(--kyn-muted)]" />
                    <code className="truncate font-mono text-xs text-[var(--kyn-text)] sm:text-sm">
                      npm install kyn-ui motion
                    </code>
                  </div>
                  <CopyButton value="npm install kyn-ui motion" />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--kyn-muted)]">
                  <Bot className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.aiReady}:</span>
                  <CopyButton
                    value={aiPrompt}
                    label={t.copyPrompt}
                    className="border-transparent bg-transparent px-1.5 py-0.5 text-[var(--kyn-text)] hover:border-[var(--kyn-border)]"
                  />
                  <span>·</span>
                  <a
                    href="/llms.txt"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--kyn-muted)] no-underline transition-colors hover:text-[var(--kyn-text)]"
                  >
                    <span>llms.txt</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <span>·</span>
                  <a
                    href="https://github.com/rodrigobuen0/kyn-ui"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--kyn-muted)] no-underline transition-colors hover:text-[var(--kyn-text)]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: asymmetrical overlapping composition */}
            <div
              onPointerDownCapture={stopIdle}
              onFocusCapture={stopIdle}
              onMouseEnter={stopIdle}
              className="relative flex min-w-0 flex-col gap-4 lg:block lg:min-h-[450px]"
            >
              {/* 1. RingChart (visible mobile + desktop) */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 24, delay: 0.05 }
                }
                className="lg:absolute lg:left-2 lg:top-0 lg:z-10 lg:w-[255px]"
              >
                <motion.div
                  animate={
                    reducedMotion || hasInteracted
                      ? { y: 0 }
                      : { y: [0, -5] }
                  }
                  transition={
                    reducedMotion || hasInteracted
                      ? { duration: 0.3 }
                      : {
                        duration: 3.6,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }
                  }
                >
                  <RingChart
                    segments={ringSegments}
                    title={t.ringTitle}
                    showModeToggle={false}
                    showLegend={false}
                    sound={soundEnabled}
                    className="shadow-2xl"
                  />
                </motion.div>
              </motion.div>

              {/* 2. HolographicCard (desktop only, tilted & overlapping) */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 24, delay: 0.14 }
                }
                className="hidden lg:block lg:absolute lg:right-0 lg:top-10 lg:z-20 lg:w-[260px] lg:rotate-[2.5deg]"
              >
                <motion.div
                  animate={
                    reducedMotion || hasInteracted
                      ? { y: 0 }
                      : { y: [0, -5] }
                  }
                  transition={
                    reducedMotion || hasInteracted
                      ? { duration: 0.3 }
                      : {
                        duration: 4.1,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                        delay: 0.4,
                      }
                  }
                >
                  <HolographicCard
                    label={t.cardLabel}
                    serial={t.cardSerial}
                    holder={t.cardHolder}
                    className="max-w-none shadow-2xl"
                  />
                </motion.div>
              </motion.div>

              {/* 3. ElasticSlider (visible mobile + desktop, foreground left) */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 24, delay: 0.23 }
                }
                className="lg:absolute lg:left-8 lg:top-[222px] lg:z-30 lg:w-[260px] lg:-rotate-[1.5deg]"
              >
                <motion.div
                  animate={
                    reducedMotion || hasInteracted
                      ? { y: 0 }
                      : { y: [0, -5] }
                  }
                  transition={
                    reducedMotion || hasInteracted
                      ? { duration: 0.3 }
                      : {
                        duration: 3.9,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                        delay: 0.8,
                      }
                  }
                >
                  <ElasticSlider
                    title={t.sliderTitle}
                    value={sliderValue}
                    onValueChange={setSliderValue}
                    sound={soundEnabled}
                    className="shadow-2xl"
                  />
                </motion.div>
              </motion.div>

              {/* 4. NotificationStack (desktop only, foreground right) */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 24, delay: 0.32 }
                }
                className="hidden lg:block lg:absolute lg:right-3 lg:top-[252px] lg:z-40 lg:w-[255px] lg:rotate-[1deg]"
              >
                <motion.div
                  animate={
                    reducedMotion || hasInteracted
                      ? { y: 0 }
                      : { y: [0, -5] }
                  }
                  transition={
                    reducedMotion || hasInteracted
                      ? { duration: 0.3 }
                      : {
                        duration: 4.4,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                        delay: 1.1,
                      }
                  }
                >
                  <NotificationStack items={notifications} sound={soundEnabled} />
                </motion.div>
              </motion.div>
            </div>
      </div>
    </section>
  );
}
