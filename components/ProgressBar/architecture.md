---
name: components/ProgressBar/architecture
description: 'How ProgressBar is built — file layout, the shared view builder, clamping, constants keying, class merging, and the injected shimmer style. Fetch alongside instructions.md when changing ProgressBar; skip when only using it.'
---

# ProgressBar — architecture

For usage, see [instructions.md](https://design.cypress.io/agents/components/ProgressBar/instructions.md).

## File layout

```text
components/ProgressBar/
├── instructions.md        # Consumer-facing usage doc
├── architecture.md        # This file
├── assertions.ts          # Shared Cypress assertions (React + Vue)
├── a11y-assertions.ts     # Shared accessibility assertions
├── constants/src/index.ts # Classes, types, defaults, buildProgressBarView
├── constants/src/shimmer.ts # Shimmer CSS and per-root registration, shared with SpecResults
├── react/ProgressBar.tsx
└── vue/ProgressBar.vue
```

## One view builder, two thin renderers

All logic lives in `buildProgressBarView` in the constants package: defaults, clamping, which fills render, their widths and class lists, and the ARIA values. The React and Vue files only call it, merge each class list with `tailwind-merge`, and render. A behavior change belongs in the builder so both frameworks get it; neither component file should grow its own conditionals.

A single `value` is treated as a one-item segment list, so single and stacked bars share one code path.

## Clamping

Segments are clamped cumulatively: each one takes at most what's left of `max`, so the fills never overflow, and anything past `max` is dropped. Non-finite and negative values count as `0`. Fills with a clamped amount of `0` don't render, so they leave no stray gap. `aria-valuenow` is the clamped total.

## Constants keying

- `CssSizeClasses`, keyed by `'6' | '8' | '12'`: the track height, as literal `[Npx]` values, for the cypress-services root font-size reason described in SpecResults' architecture.md.
- `CssTrackClasses`, keyed by theme: the track background.
- `CssFillColorClasses`, nested by theme and then color: the fill background. `ProgressBarColor` is derived from its light keys, so adding a preset means adding it to both themes.

All Tailwind classes live in constants, not the component files, which keeps them out of the ESLint arbitrary-value rule that covers `react/` and `vue/`.

## Class merging and overrides

Each fill's class list is ordered static → preset color → last-fill rounding → shimmer → caller's class, and merged with `twMerge`, so a caller's `bg-*` replaces the preset instead of fighting it in the cascade. The track does the same with `className` (React) or `class` (Vue). The Vue component sets `inheritAttrs: false` and binds the attributes itself for this reason: Vue's own fallthrough would append `class` without merging. It runs `class` through `normalizeClass` first, since twMerge drops object and array syntax, and reads `$attrs` in the template rather than in a computed: attrs aren't reactive, but the template re-renders whenever they change, including attributes added after mount.

Only the last visible fill gets `rounded-r-full`. The track's `rounded-full` plus `overflow-hidden` rounds the start, so the joins between segments stay square.

## Shimmer

The active shimmer is a gradient band plus a `@keyframes` rule. `@cypress-design/css` has no keyframe for it, so `constants/src/shimmer.ts` builds the CSS, and `ensureActiveStyle` registers it. SpecResults' running tick imports the same `createShimmerStyle` with its own class, keyframe name, and tick color. The constants package is private and bundled into each React dist, so this adds no install-time dependency between the two, and each bundle registers its own copy.

- **Compositor-only.** The band lives on the fill's `::after`, not in the fill's background: the fill gets `position: relative; overflow: hidden`, and only the pseudo-element's `transform` animates. Animating `background-position` repaints the fill every frame; a transform runs on the compositor, with no Paint or style recalc on the main thread.
- **Geometry.** The pseudo-element starts 160px left of the fill and ends at its right edge, with the 160px band drawn at its right end. Translating it from `calc(-100% + 160px)` to `160px` moves the band from just off the left edge to just off the right at any fill width, the same path the old background animation took. Spanning only the fill's width would clip the band on fills narrower than 160px.
- **One long iteration.** While the document listens for `animationiteration`, which React DOM always does, Blink recalculates style at every iteration boundary. The keyframes fold 75 cycles of 1.6s into one 2-minute iteration, each cycle with its own `ease-in-out`, snapping back in its last 0.1ms while the band is off the fill.
- **Registered once per root.** The React fill calls `ensureActiveStyle(node)` from a module-level ref callback when an active fill mounts. Refs attach in the same commit phase as layout effects, before paint, and the node tells it which Document or ShadowRoot to style. A module-level `WeakSet` tracks styled roots; the style is never removed. Each document gets one constructed `CSSStyleSheet` (a sheet can only be adopted in the document that built it), pushed onto the root's `adoptedStyleSheets` so sheets other code adopted stay put. Where constructable stylesheets or the mutable array aren't supported, it appends one `<style id="cy-progress-bar-active-style">` to the document's head or the shadow root. The Vue component calls `ensureActiveStyle()` with no node, which styles the current document.
- **Reduced motion.** `@media (prefers-reduced-motion: reduce)` hides the pseudo-element. Media rules apply live, so the shimmer stops when the setting changes while a bar is mounted. Percy freezes animations globally (`.percy.yml`).
- **Color.** The fill's own background stays untouched, so the band layers over any fill color, including custom ones.

Fill widths are inline `style` widths, since they're computed at runtime; that's the one inline style in the component.
