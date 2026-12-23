import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const registrySource = fs.readFileSync(
  path.join(root, "lib", "registry.ts"),
  "utf8"
);

// Extract the COMPONENTS array literal safely by evaluating the TS data block
const startMarker = "export const COMPONENTS: ComponentMeta[] = ";
const endMarker = "\nexport function getComponentBySlug";
const startIdx = registrySource.indexOf(startMarker);
const endIdx = registrySource.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1) {
  throw new Error("Could not locate COMPONENTS array in lib/registry.ts");
}

const arrayLiteral = registrySource
  .slice(startIdx + startMarker.length, endIdx)
  .trim()
  .replace(/;\s*$/, "");

const components = new Function(`return (${arrayLiteral})`)();

const lines = [
  "# Kyn UI",
  "",
  "> Open-source React + TypeScript + Motion UI component library.",
  "> Dark mode by default (`:root`), light mode via `.light` on `<html>`, reduced-motion aware (`useReducedMotion()`), and optional Web Audio feedback (`sound={false}` by default).",
  "",
  "## Installation & Setup",
  "",
  "```bash",
  "npm install kyn-ui motion",
  "```",
  "",
  "Import the compiled stylesheet once in your root layout or entry file (includes `--kyn-*` CSS variables and compiled component utility classes, without Tailwind preflight or global resets):",
  "",
  "```tsx",
  'import "kyn-ui/styles.css";',
  "```",
  "",
  "## Theme & Design Tokens",
  "",
  "- Dark theme is active by default on `:root`.",
  "- Add class `light` to `document.documentElement` (`<html>`) for light mode.",
  "- Customize tokens by overriding CSS variables: `--kyn-bg`, `--kyn-surface`, `--kyn-card`, `--kyn-card-elevated`, `--kyn-border`, `--kyn-border-strong`, `--kyn-text`, `--kyn-muted`, `--kyn-accent`, `--kyn-accent-fg`, `--kyn-control-bg`, `--kyn-radius-sm/md/lg/xl/pill`, `--kyn-speed-fast/base/slow`, `--kyn-shadow-card`.",
  "",
  "## Global Conventions",
  "",
  "- Every interactive component supports mouse, touch (`PointerEvent`), and keyboard navigation.",
  "- Every animated component respects `prefers-reduced-motion`.",
  "- Pass `sound={true}` to opt into subtle Web Audio API feedback (disabled by default).",
  "",
  `## Components (${components.length})`,
  "",
];

for (const comp of components) {
  lines.push(`### ${comp.name} (\`${comp.slug}\`)`);
  lines.push("");
  lines.push(`- **Category**: ${comp.category === "primitive" ? "Core Primitive" : "Interactive"}`);
  lines.push(`- **What it does**: ${comp.description}`);
  lines.push("");
  lines.push("**Props**:");
  for (const p of comp.props) {
    lines.push(
      `- \`${p.name}\` (\`${p.type}\`, default: \`${p.defaultValue}\`): ${p.description}`
    );
  }
  lines.push("");
  lines.push("**Example**:");
  lines.push("```tsx");
  lines.push(comp.usageCode.trim());
  lines.push("```");
  lines.push("");
}

fs.writeFileSync(
  path.join(root, "public", "llms.txt"),
  lines.join("\n"),
  "utf8"
);

console.log(`Generated public/llms.txt for ${components.length} components.`);
