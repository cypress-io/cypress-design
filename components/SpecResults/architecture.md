---
name: components/SpecResults/architecture
description: "How SpecResults is built — where the logic lives (buildSpecResultsView), design decisions, gotchas, and the Vue status. Fetch alongside instructions.md when changing SpecResults's implementation; skip when only using it."
---

# SpecResults — Architecture

Why the component is built the way it is. The source is the reference for
_how_; `instructions.md` is the usage contract.

## Where the logic lives

`buildSpecResultsView()` in `constants/src/index.ts` derives everything the
render needs (pills, tick-bar groups, completeness flags). It is kept out of the
React file so it can be unit-tested on its own. `SpecResults.tsx` is a render layer over that result. The
constants package is private and bundled into the React dist (same packaging
as `RunResults`), so consumers install one package.

## Decisions

- **Takes plain per-status counts, not Cloud's GraphQL instance list.** Keeps
  the component itself free of any data-model dependency; the caller does the
  status mapping (see `instructions.md`, "Status mapping").
- **Two pills combine two real statuses** (`skipped` = `NOTESTS` + `CANCELLED`;
  the remaining pill = `RUNNING` + `UNCLAIMED`) and both always carry a
  breakdown tooltip, even for a single cause: "3 skipped specs" or "5 specs
  remaining" never says which real status a spec has, unlike "18 passed".
- **Auto Cancellation rows use the lightning bolt** (`IconShapeLightningBolt`),
  this system's existing "time saved" icon (see `Textbox`), because Smart
  Orchestration stopped the run early. Manual cancellation gets the plain
  skipped icon since nothing was saved by automation.
- **`cancelledReason` is a run-level flag**, not per-spec: every cancelled spec
  in one run shares the same cause, so it rides alongside the count.
- **The scheduled-to-complete tooltip names the real setting** ("Run
  Completion Delay") but deliberately does not copy the General settings page's
  description verbatim: that text says "seconds", while the pill shows the
  human duration the caller passes in `scheduledToComplete` (e.g. "2m"), so the
  tooltip would contradict the pill. The
  tooltip is `interactive` so its "Update setting" link is clickable; the link
  repeats the pill's own href so the destination is explicit rather than
  relying on the reader knowing the pill is a link.
- **`description` is a bare `ReactNode` slot** because Cloud's
  `RunDetailsBanner` and this strip had become two stacked panels explaining the
  same run. The slot lets the caller put run-level context (crash output, who
  cancelled, "no tests") inside this card; the component has no opinion about
  its content. `onCancel` / `onArchive` follow the same pattern: bare callbacks,
  no knowledge of mutations or eligibility rules.
- **`isComplete` can be overridden by the caller.** A timed-out run still has
  specs the recorder never claimed, indistinguishable from a live queue by
  counts alone, so the caller passes what it knows from run status.
- **Pill links are plain `<a>` elements with hrefs relative to a run tab URL**
  (`specs?specStatus=…`, `../../settings/general`) -- SpecResults has no
  router dependency of its own. Pass `renderLink` (same pattern `RunResults`
  uses) to navigate client-side instead; see `instructions.md` ("Custom link
  renderer") for a worked example and the react-router-dom v6 relative-path
  gotcha. The count-pill hrefs (`specs?…`) resolve from any
  `.../runs/:id/<tab>` URL; `../../settings/general` reaches the project's
  settings only from `/projects/:id/runs/:id/<tab>`. This holds for any link
  renderer.

## Gotchas

- **Status-icon colors in the dark tooltip rows are overridden per call site**
  (`!icon-light-*` / `!icon-dark-*`), not by changing the shared icon's default,
  which is tuned for a white background. `icon-light`/`icon-dark` name which of
  the icon's two colorable layers a shape belongs to, not a page theme. Editing
  the raw `stroke` attribute in the SVG does nothing: consumer class rules beat
  presentation attributes, so confirm color changes with `getComputedStyle`.
- **Running-tick shimmer is a registered stylesheet, not a utility class**,
  because `@cypress-design/css` has no `shimmer` keyframe (it owns `cardHover`
  only), and Tailwind can't generate a gradient plus `@keyframes` pair
  portably across consumers' configs. `ensureShimmerStyle` in
  `constants/src/index.ts` comes from ProgressBar's `createShimmerStyle`, so
  both components share one band: a compositor-only `transform` on the tick's
  `::after`, registered once per Document or ShadowRoot, off under
  `prefers-reduced-motion: reduce`. See ProgressBar's `architecture.md`
  ("Shimmer") for the geometry and registration rules. `SpecResults.tsx` calls
  it from a ref callback on the running tick, never during render. The rule
  uses a raw hex for the tick color, not the indigo token.
- **Sizes are literal `[Npx]` values, not Tailwind's rem scale**, because
  `cypress-services` still ships `bootstrap-sass`'s `html { font-size: 10px }`
  and every rem utility renders there at 62.5% (tracked as PD-32 in that repo).
  Consumers with a 16px root render identically either way. Keep the px values.
- **Dividers use `[border-top-style:solid]` / `[border-bottom-style:solid]`.**
  `cypress-services` sets `corePlugins.preflight: false` in its Tailwind
  config, so `border-t` alone (width only) renders no line there. The named
  `border-solid` utility was tried and reverted: that consumer already uses it,
  and regenerating it changed an unrelated `Button`'s border
  ([PD-42](https://cypress-io.atlassian.net/browse/PD-42)). A consumer with
  normal preflight doesn't need this.

## Framework support

React only. `constants/` is framework-agnostic, and the docs page renders the
React demo (`docs/src/demos/SpecResults.astro`).
