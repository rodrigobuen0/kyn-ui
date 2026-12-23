import { notFound } from "next/navigation";
import { Code2, Sliders, Terminal } from "lucide-react";
import {
  COMPONENTS,
  getComponentBySlug,
  getComponentSource,
} from "@/lib/registry";
import { CopyButton } from "@/components/copy-button";
import { BackToGalleryButton } from "@/components/back-to-gallery-button";
import { RingChartPlayground } from "@/components/ring-chart-playground";
import { ElasticSliderPlayground } from "@/components/elastic-slider-playground";
import { HolographicCardPlayground } from "@/components/holographic-card-playground";
import { ActivityHeatmapPlayground } from "@/components/activity-heatmap-playground";
import { LineChartPlayground } from "@/components/line-chart-playground";
import { ComponentPlayground } from "@/components/all-playgrounds";

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ slug: c.slug }));
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    notFound();
  }

  const sourceCode = getComponentSource(component.sourcePath);

  const renderPlayground = () => {
    if (component.slug === "ring-chart") return <RingChartPlayground />;
    if (component.slug === "elastic-slider") return <ElasticSliderPlayground />;
    if (component.slug === "holographic-card") {
      return <HolographicCardPlayground />;
    }
    if (component.slug === "activity-heatmap") {
      return <ActivityHeatmapPlayground />;
    }
    if (component.slug === "line-chart") {
      return <LineChartPlayground />;
    }
    return <ComponentPlayground slug={component.slug} />;
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <BackToGalleryButton />

        <div className="flex flex-col gap-2">
          <h1 className="m-0 text-3xl font-semibold tracking-tight text-[var(--kyn-text)]">
            {component.name}
          </h1>
          <p className="m-0 max-w-2xl text-base leading-relaxed text-[var(--kyn-muted)]">
            {component.description}
          </p>
        </div>
      </div>

      {/* Interactive Demo + Props Controls */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--kyn-muted)]">
          <Sliders className="h-3.5 w-3.5" />
          <span>Interactive Demo</span>
        </div>
        {renderPlayground()}
      </section>

      {/* Install Command */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--kyn-muted)]">
          <Terminal className="h-3.5 w-3.5" />
          <span>Installation</span>
        </div>
        <div className="flex items-center justify-between gap-4 rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-4 py-3">
          <code className="overflow-x-auto font-mono text-sm text-[var(--kyn-text)]">
            {component.installCommand}
          </code>
          <CopyButton value={component.installCommand} />
        </div>
      </section>

      {/* Usage Snippet (short, easy to copy) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--kyn-muted)]">
            <Code2 className="h-3.5 w-3.5" />
            <span>Usage</span>
          </div>
          <CopyButton value={component.usageCode} label="Copy usage" />
        </div>
        <div className="overflow-auto rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5">
          <pre className="m-0 font-mono text-xs leading-relaxed text-[var(--kyn-text)]">
            <code>{component.usageCode}</code>
          </pre>
        </div>

        <details className="rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-4 py-3">
          <summary className="cursor-pointer text-xs font-medium text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]">
            View component source ({component.sourcePath})
          </summary>
          <div className="mt-3 flex justify-end">
            <CopyButton value={sourceCode} label="Copy source" />
          </div>
          <div className="mt-2 max-h-[380px] overflow-auto rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-4">
            <pre className="m-0 font-mono text-xs leading-relaxed text-[var(--kyn-text)]">
              <code>{sourceCode}</code>
            </pre>
          </div>
        </details>
      </section>

      {/* Props Reference */}
      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-xs font-medium uppercase tracking-wider text-[var(--kyn-muted)]">
          Props
        </h2>
        <div className="overflow-x-auto rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--kyn-border)] text-xs text-[var(--kyn-muted)]">
                <th className="px-4 py-3 font-medium">Prop</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Default</th>
                <th className="px-4 py-3 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {component.props.map((prop) => (
                <tr
                  key={prop.name}
                  className="border-b border-[var(--kyn-border)] last:border-b-0"
                >
                  <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--kyn-text)]">
                    {prop.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--kyn-muted)]">
                    {prop.type}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--kyn-muted)]">
                    {prop.defaultValue}
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-[var(--kyn-muted)]">
                    {prop.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
