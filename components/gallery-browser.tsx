"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button, Input, SpringTabs } from "kyn-ui";
import type { ComponentMeta } from "@/lib/registry";
import { RingChartGalleryPreview } from "./ring-chart-playground";
import { ElasticSliderGalleryPreview } from "./elastic-slider-playground";
import { HolographicCardGalleryPreview } from "./holographic-card-playground";
import { ActivityHeatmapGalleryPreview } from "./activity-heatmap-playground";
import { LineChartGalleryPreview } from "./line-chart-playground";
import { GalleryCardPreview } from "./all-playgrounds";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";
import { getComponentDescription } from "@/lib/i18n-descriptions";

export function GalleryBrowser({
  components,
}: {
  components: ComponentMeta[];
}) {
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = React.useState("");
  const [tab, setTab] = React.useState("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return components.filter((c) => {
      if (tab === "interactive" && c.category !== "interactive") return false;
      if (tab === "primitive" && c.category !== "primitive") return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q)
      );
    });
  }, [components, query, tab]);

  const interactiveItems = filtered.filter((c) => c.category === "interactive");
  const primitiveItems = filtered.filter((c) => c.category === "primitive");

  const renderPreview = (slug: string) => {
    if (slug === "ring-chart") return <RingChartGalleryPreview />;
    if (slug === "elastic-slider") return <ElasticSliderGalleryPreview />;
    if (slug === "holographic-card") return <HolographicCardGalleryPreview />;
    if (slug === "activity-heatmap") return <ActivityHeatmapGalleryPreview />;
    if (slug === "line-chart") return <LineChartGalleryPreview />;
    return <GalleryCardPreview slug={slug} />;
  };

  const interactiveCount = components.filter(
    (c) => c.category === "interactive"
  ).length;
  const primitiveCount = components.filter(
    (c) => c.category === "primitive"
  ).length;

  const renderCard = (
    comp: ComponentMeta,
    compact = false,
    index = 0
  ) => (
    <motion.div
      key={comp.slug}
      initial={reducedMotion ? false : { opacity: 0, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 240,
              damping: 18,
              mass: 0.9,
              delay: (index % (compact ? 3 : 2)) * 0.06,
            }
      }
      className="group flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-[24px] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] p-4 transition-colors hover:border-[var(--kyn-border-strong)] sm:p-6"
    >
      <div
        className={`flex w-full min-w-0 items-center justify-center overflow-hidden ${
          compact ? "min-h-[160px]" : "min-h-[280px]"
        }`}
      >
        {renderPreview(comp.slug)}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--kyn-border)] pt-4">
        <div className="min-w-0">
          <h3 className="m-0 truncate text-sm font-semibold text-[var(--kyn-text)]">
            {comp.name}
          </h3>
          <p className="m-0 mt-0.5 truncate text-xs text-[var(--kyn-muted)]">
            {getComponentDescription(comp.slug, locale, comp.description)}
          </p>
        </div>

        <Link
          href={`/components/${comp.slug}`}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--kyn-text)] no-underline transition-colors group-hover:border-[var(--kyn-border-strong)] group-hover:bg-[var(--kyn-accent)] group-hover:text-[var(--kyn-accent-fg)]"
        >
          <span>{t.inspect}</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </motion.div>
  );

  return (
    <div id="gallery" className="flex flex-col gap-10 scroll-mt-24">
      <div className="flex flex-col gap-4 border-b border-[var(--kyn-border)] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-full overflow-x-auto sm:max-w-[360px]">
          <SpringTabs
            value={tab}
            onValueChange={setTab}
            tabs={[
              { id: "all", label: `${t.allTab} (${components.length})` },
              { id: "interactive", label: `${t.interactiveTab} (${interactiveCount})` },
              { id: "primitive", label: `${t.primitivesTab} (${primitiveCount})` },
            ]}
          />
        </div>

        <div className="w-full sm:max-w-[260px]">
          <Input
            type="search"
            name="component-search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery("")}
            clearable
            placeholder={t.searchPlaceholder}
            aria-label="Search components"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[24px] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] py-16 text-center">
          <p className="m-0 text-sm text-[var(--kyn-muted)]">
            {t.noMatchPrefix} &ldquo;{query}&rdquo;.
          </p>
          <Button size="sm" variant="secondary" onClick={() => setQuery("")}>
            {t.clearSearch}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-12">
          {interactiveItems.length > 0 && (
            <section className="flex flex-col gap-5">
              <h2 className="m-0 text-xs font-medium uppercase tracking-wider text-[var(--kyn-muted)]">
                {t.interactiveSection} ({interactiveItems.length})
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {interactiveItems.map((comp, i) => renderCard(comp, false, i))}
              </div>
            </section>
          )}

          {primitiveItems.length > 0 && (
            <section className="flex flex-col gap-5">
              <h2 className="m-0 text-xs font-medium uppercase tracking-wider text-[var(--kyn-muted)]">
                {t.primitivesSection} ({primitiveItems.length})
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {primitiveItems.map((comp, i) => renderCard(comp, true, i))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
