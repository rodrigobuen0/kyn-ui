# Contributing to Kyn UI

Thank you for your interest in contributing to Kyn UI!

## Component Standards

Every component in `src/components/<name>/` must follow these rules:

1. **Self-contained folder**: Keep the component and any small local helpers inside its own folder with minimal external dependencies (`react`, `motion`).
2. **Typed props & defaults**: Export clear TypeScript interfaces with sensible default values. Never hardcode domain data inside the component logic—accept data via props.
3. **Multi-input & responsive**: Support mouse, touch (`PointerEvent`), and keyboard navigation (`Tab`, `Enter`, `Space`, arrow keys), and adapt cleanly to small viewports.
4. **Reduced motion**: Respect `prefers-reduced-motion` using `useReducedMotion()` from `motion/react` and CSS media queries.
5. **Optional sound**: Provide a `sound?: boolean` prop defaulting to `false`, using Web Audio API with graceful fallback.
6. **CSS variables**: Use `--kyn-*` CSS variables for colors, radii, and animation speeds so dark and light themes work seamlessly.

## Workflow

1. Create or update the component in `src/components/<slug>/` and export it from `src/index.ts`.
2. Register its metadata and props documentation in `lib/registry.ts`.
3. Verify in the browser across dark/light themes, keyboard navigation, mobile viewport, and reduced motion.
4. Open a pull request describing the component and any design decisions.
