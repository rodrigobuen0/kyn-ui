import { notFound } from "next/navigation";
import {
  COMPONENTS,
  getComponentBySlug,
  getComponentSource,
} from "@/lib/registry";
import { ComponentDetailView } from "@/components/component-detail-view";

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

  return (
    <ComponentDetailView component={component} sourceCode={sourceCode} />
  );
}
