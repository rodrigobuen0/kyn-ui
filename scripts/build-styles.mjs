import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";

const inputCss = `
@layer theme, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
@source "./src/components";

:root {
  --kyn-bg: #0a0a0a;
  --kyn-surface: #141416;
  --kyn-card: #1c1c1f;
  --kyn-card-elevated: #232327;
  --kyn-border: rgba(255, 255, 255, 0.08);
  --kyn-border-strong: rgba(255, 255, 255, 0.16);
  --kyn-text: #fafafa;
  --kyn-muted: #8c8c94;
  --kyn-accent: #fafafa;
  --kyn-accent-fg: #111113;
  --kyn-control-bg: #151518;

  --kyn-radius-sm: 10px;
  --kyn-radius-md: 16px;
  --kyn-radius-lg: 20px;
  --kyn-radius-xl: 28px;
  --kyn-radius-pill: 9999px;

  --kyn-speed-fast: 160ms;
  --kyn-speed-base: 300ms;
  --kyn-speed-slow: 500ms;
  --kyn-ease-spring: cubic-bezier(0.3, 1.5, 0.5, 1);

  --kyn-shadow-card: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 20px 40px rgba(0, 0, 0, 0.4);
}

:root.light {
  --kyn-bg: #f2f2f4;
  --kyn-surface: #e7e7eb;
  --kyn-card: #ffffff;
  --kyn-card-elevated: #f8f8fa;
  --kyn-border: rgba(20, 20, 22, 0.08);
  --kyn-border-strong: rgba(20, 20, 22, 0.16);
  --kyn-text: #141416;
  --kyn-muted: #5f5f66;
  --kyn-accent: #141416;
  --kyn-accent-fg: #ffffff;
  --kyn-control-bg: #ececf0;

  --kyn-shadow-card: 0 1px 2px rgba(0, 0, 0, 0.04), 0 16px 35px rgba(0, 0, 0, 0.08);
}
`;

const result = await postcss([tailwindcss()]).process(inputCss, {
  from: path.join(process.cwd(), "kyn-styles.css"),
});

fs.mkdirSync(path.join(process.cwd(), "dist"), { recursive: true });
fs.writeFileSync(path.join(process.cwd(), "dist", "styles.css"), result.css, "utf8");
fs.copyFileSync(
  path.join(process.cwd(), "src", "styles.d.ts"),
  path.join(process.cwd(), "dist", "styles.d.ts")
);

console.log(`Built dist/styles.css (${(result.css.length / 1024).toFixed(1)} kB)`);
