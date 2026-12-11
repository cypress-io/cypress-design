import { createShimmerStyle } from '@cypress-design/constants-progressbar'

// Statuses this component accepts, in the fixed order pills and ticks both
// render in. UNCLAIMED has no pill of its own — it only ever appears folded
// into the RUNNING pill's "remaining" count and in the tick bar.
export type StripStatus =
  | 'FAILED'
  | 'ERRORED'
  | 'PASSED'
  | 'SKIPPED'
  | 'RUNNING'
  | 'UNCLAIMED'

export const STATUS_ORDER: StripStatus[] = [
  'FAILED',
  'ERRORED',
  'PASSED',
  'SKIPPED',
  'RUNNING',
  'UNCLAIMED',
]

export const PILL_STATUS_ORDER = STATUS_ORDER.filter(
  (status) => status !== 'UNCLAIMED',
)

// The public prop shape. Plain per-status totals -- the caller folds Cloud's
// RunInstanceStatusEnum onto these seven keys (TIMEDOUT -> errored,
// UNCLAIMED -> queued); this component knows nothing about that enum.
// `skipped` and `cancelled` are separate inputs (NOTESTS and CANCELLED
// respectively) but render as one combined "skipped" pill -- the component
// does that summing, not the caller. The pill's link still filters the Specs
// tab on both real statuses (STATUS_FILTER_VALUES.SKIPPED below).
export interface SpecResultCounts {
  failed?: number
  errored?: number
  passed?: number
  skipped?: number
  cancelled?: number
  running?: number
  queued?: number
  /** Whether `cancelled` specs were stopped by Smart Orchestration
   * (Auto Cancellation) or a person clicking Cancel Run (Manual
   * Cancellation) -- a run-level fact, not per-spec, so one value covers
   * every `cancelled` spec in this result set. Defaults to 'auto' (this
   * component's original, only-ever-auto behavior) when omitted. */
  cancelledReason?: 'auto' | 'manual'
}

// The single-key, 1:1 statuses. `skipped`/`cancelled` both feed SKIPPED and
// are summed separately in buildSpecResultsView, not looked up here.
const COUNT_KEY: Record<
  Exclude<keyof SpecResultCounts, 'skipped' | 'cancelled' | 'cancelledReason'>,
  StripStatus
> = {
  failed: 'FAILED',
  errored: 'ERRORED',
  passed: 'PASSED',
  running: 'RUNNING',
  queued: 'UNCLAIMED',
}

export type HoverColor = 'red' | 'orange' | 'jade' | 'gray' | 'indigo'

// @cypress-design/react-statusicon's `status` prop is `keyof typeof statuses`
// on a runtime object, with no separately exported type to import -- these
// are exactly its "outline" icon names for our six statuses.
export type OutlineStatusIconName =
  | 'failed'
  | 'errored'
  | 'passed'
  | 'skipped'
  | 'running'
  | 'unclaimed'

interface StatusMeta {
  icon: OutlineStatusIconName
  label: string
  hover: HoverColor
  /** Tailwind background class for this status's tick-bar segment. `null` gets special-cased (RUNNING animates, UNCLAIMED is empty track). */
  tickClass: string | null
}

export const STATUS_META: Record<StripStatus, StatusMeta> = {
  FAILED: {
    icon: 'failed',
    label: 'failed',
    hover: 'red',
    tickClass: 'bg-red-400',
  },
  ERRORED: {
    icon: 'errored',
    label: 'errored',
    hover: 'orange',
    tickClass: 'bg-orange-400',
  },
  PASSED: {
    icon: 'passed',
    label: 'passed',
    hover: 'jade',
    tickClass: 'bg-jade-400',
  },
  SKIPPED: {
    icon: 'skipped',
    label: 'skipped',
    hover: 'gray',
    tickClass: 'bg-gray-500',
  },
  RUNNING: {
    icon: 'running',
    label: 'running',
    hover: 'indigo',
    tickClass: null,
  },
  UNCLAIMED: {
    icon: 'unclaimed',
    label: 'queued',
    hover: 'gray',
    tickClass: null,
  },
}

// The real RunInstanceStatusEnum values a status's Specs-tab filter link
// expands to (e.g. ERRORED also matches a timed-out spec).
export const STATUS_FILTER_VALUES: Record<StripStatus, string[]> = {
  FAILED: ['FAILED'],
  ERRORED: ['ERRORED', 'TIMEDOUT'],
  PASSED: ['PASSED'],
  SKIPPED: ['NOTESTS', 'CANCELLED'],
  RUNNING: ['RUNNING'],
  UNCLAIMED: ['UNCLAIMED'],
}

// Every spacing/sizing value below is a literal `[Npx]` arbitrary value, not
// Tailwind's named rem-based scale (`h-6`, `text-base`, `gap-2`, ...) -- see
// the "Known issue" note in architecture.md for why. `rounded`/`rounded-b`/
// `rounded-tl-none`/`rounded-tr-none` are the one exception: this design
// system's own theme hardcodes `borderRadius.DEFAULT`/`.md` to a literal 4px
// (not a rem value), so the bare `rounded` utilities are already immune and
// don't need converting.
//
// The stacking breakpoint is a container query (`@container` on `strip`,
// `@[576px]:` on `row`/`pills`) rather than a viewport `sm:` media query, so
// the strip stacks based on its own rendered width -- correct even when it's
// embedded somewhere narrower than the viewport (a sidebar, a split pane).
// `@[576px]:` is an arbitrary-value container variant, not the
// `@tailwindcss/container-queries` plugin's named `@sm:` -- that plugin's
// default `containers.sm` is `24rem`, which would hit the exact rem/px bug
// above at the one consumer that needs px in the first place.
export const CssClasses = {
  // min-h-[56px] is unconditional, not @[576px]:-gated -- a container query
  // can only be consumed by a container's descendants, never by the element
  // that establishes @container itself (confirmed via getComputedStyle: the
  // gated version computed min-height: 0px at every width, silently never
  // matching). A plain floor works at every width anyway: it only has any
  // effect on the single-line desktop layout where natural content height
  // is under 56px -- the stacked/narrow layout's natural height already
  // exceeds it, so the floor is a no-op there, not a regression.
  strip:
    'relative flex flex-col justify-center gap-[12px] border border-solid border-gray-100 rounded bg-white min-h-[56px] @container',
  // Split out from `strip` so the react component can pick one or the other
  // based on whether `description` is present, rather than layering a
  // second padding utility on top and hoping it wins the cascade.
  stripPadding: 'pl-[16px] pr-[16px] pt-[12px] pb-[16px]',
  stripPaddingWithDescription: 'p-[24px]',
  row: 'flex flex-col items-start gap-[8px] @[576px]:flex-row @[576px]:flex-wrap @[576px]:items-center @[576px]:justify-between',
  // -ml-[6px] cancels every pill's own px-[6px] on the container itself,
  // not just the first pill -- a per-pill index===0 check only fixes row
  // one; stacked (<576px) and wrapped (>=576px, >1 row) layouts both put
  // more than one pill at the left edge, and each needs the same offset.
  pills:
    'flex flex-col items-start gap-[8px] @[576px]:flex-row @[576px]:flex-wrap @[576px]:items-center -ml-[6px]',
  // `align-middle` matters only when Tooltip wraps a pill in its own plain
  // block div -- without it, the default `vertical-align: baseline` reserves
  // descender space below the inline-flex pill, inflating that wrapper div
  // ~3px taller than an un-tooltipped sibling pill and shifting the pill up.
  // Base layout/visual styles shared by every pill, interactive or not.
  pill: 'group inline-flex align-middle h-[24px] items-center gap-[6px] px-[6px] rounded text-[16px] leading-[24px] font-normal no-underline text-gray-700',
  // Hover/focus treatment for real, clickable pills only -- the
  // non-interactive "0 specs found" span (no href, nothing to click) gets
  // just `pill` above so it never shows a hover background or focus ring
  // for an action that doesn't exist.
  pillInteractive:
    'transition-colors duration-150 hover:bg-gray-50 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 focus-visible:outline-offset-0',
  count: 'text-gray-900 font-semibold',
  bar: 'absolute -inset-x-px -bottom-px flex h-[4px] gap-px overflow-hidden rounded-b bg-gray-100/50',
  tick: 'box-border rounded transition-all duration-500 ease-in-out',
  tickFirst: 'rounded-tl-none',
  tickLast: 'rounded-tr-none',
  // Overrides applied via Tooltip's `popperClassName` -- `[&>div]` is the
  // tooltip's outer color block, `[&>div>div]` its padded inner content
  // container. `!` is required because the shared Tooltip sets these same
  // properties on the same elements. text-[14px]/leading-[20px] matches
  // RunResults' own tooltip convention (the shared Tooltip's bare default is
  // 16px/24px, sized for a single short label, not multi-row content). The
  // shared Tooltip's own p-[8px] reads cramped once a tooltip has more than
  // one line in it (title + body + link), so this bumps it to p-[12px].
  tooltipPopper:
    '[&>div]:!text-gray-300 [&>div>div]:!min-w-0 [&>div>div]:!text-left [&>div>div]:!p-[12px] [&>div>div]:!text-[14px] [&>div>div]:!leading-[20px]',
  tooltipRows: 'flex flex-col gap-[6px]',
  tooltipRow: 'flex items-center gap-[6px]',
  tooltipRowCount: 'text-white font-semibold',
  tooltipText: 'flex flex-col gap-[6px] max-w-[220px]',
  tooltipTitle: 'text-white font-semibold',
  // Underlined so it doesn't just look like the rest of the sentence -- the
  // point is to make "you can click this" obvious without relying on the
  // reader already knowing the pill underneath the tooltip is itself a link.
  tooltipLink:
    'text-indigo-300 underline hover:text-indigo-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-0',
  // The running icon's track defaults to gray-100 (`icon-light-gray-100`,
  // set via STATUS_META's color config, not this file) -- tuned for
  // nothing in particular, and too faint on both surfaces it actually
  // appears on. Overridden per surface instead of changing the shared
  // icon's own default, since "faint enough to read as a track, not a
  // second stroke" depends on what's behind it.
  runningTrackOnLight: '!icon-light-gray-200',
  runningTrackOnDark: '!icon-light-gray-700',
  // The queued/unclaimed icon has no separate light/dark layer (a single
  // `icon-dark`-classed ring, unlike running's two-layer track+arc) and
  // defaults to gray-100 -- meant to read as faint against white, but
  // that's the opposite of subtle against this tooltip's own dark
  // background, where near-white reads as the brightest thing in the row.
  // Same gray-700 as running's dark-tooltip override, different selector
  // suffix (`icon-dark`, not `icon-light`) since it's a different layer.
  queuedTrackOnDark: '!icon-dark-gray-700',
} as const

// Text/number hover classes per status -- on hover the neutral gray steps
// aside for the status's own hue (label at -500, count a shade darker at
// -600) so the hover reads as "go to this status" rather than a generic
// link hover.
export const HOVER_TEXT_CLASS: Record<HoverColor, string> = {
  red: 'hover:text-red-500',
  orange: 'hover:text-orange-500',
  jade: 'hover:text-jade-500',
  gray: 'hover:text-gray-800',
  indigo: 'hover:text-indigo-500',
}

export const HOVER_COUNT_CLASS: Record<HoverColor, string> = {
  red: 'group-hover:text-red-600',
  orange: 'group-hover:text-orange-600',
  jade: 'group-hover:text-jade-600',
  gray: 'group-hover:text-gray-900',
  indigo: 'group-hover:text-indigo-600',
}

export interface TickGroup {
  status: StripStatus
  count: number
}

// A pill's combined count can fold together two real statuses (skipped =
// NOTESTS + CANCELLED; remaining = RUNNING + UNCLAIMED). A `breakdown`
// tooltip breaks that back out, one row per contributing status -- only
// present when both sides are actually nonzero, since a single-cause total
// is already fully explained by the pill's own text. The scheduled-to-
// complete pill has no numeric split to explain, just a `text` tooltip
// clarifying what the state means (the pill itself is already the link to
// go change it, so this never duplicates that as its own link).
export interface TooltipRow {
  /** 'lightning-bolt' is the DS's own "time saved" icon (Textbox, etc.) --
   * Auto Cancellation stopped a run early, so it borrows that same meaning
   * rather than reusing the plain skipped/ban icon a second time in one row. */
  icon: OutlineStatusIconName | 'lightning-bolt'
  countText: string
  label: string
}

export type PillTooltip =
  | { kind: 'breakdown'; rows: TooltipRow[] }
  // `linkLabel` reuses the pill's own `href` (the tooltip never needs a
  // second URL) -- it exists so the component can render an explicit,
  // clickable call to action inside the tooltip itself, rather than relying
  // on the reader already knowing the pill underneath is the real link.
  | { kind: 'text'; title: string; text: string; linkLabel: string }

export interface Pill {
  status: StripStatus
  /** Omitted for a non-interactive pill (e.g. "0 specs found") -- there's no Specs-tab content to link to. */
  href?: string
  hover: HoverColor
  icon: OutlineStatusIconName
  /** Pre-rendered pieces so the component just needs to interpolate: `<b>{countText}</b> {rest}`. */
  countText: string
  rest: string
  tooltip?: PillTooltip
}

// "1 failed spec" vs "18 passed specs".
const withSuffix = (count: number): string =>
  ' ' + (count === 1 ? 'spec' : 'specs')

const specNoun = (count: number): string => (count === 1 ? 'spec' : 'specs')

// Both breakdown tooltips (remaining: running/queued; skipped: no-tests/
// cancelled) build up to two conditional rows and drop whichever cause is
// zero -- shared here instead of each hand-rolling the same filter.
const compactRows = (rows: (TooltipRow | null)[]): TooltipRow[] =>
  rows.filter((row): row is TooltipRow => row !== null)

// Relative to a run tab's own URL (.../runs/:id/<tab>) -- "specs" (not
// "../specs") is what actually lands on .../runs/:id/specs. A leading "../"
// resolves one level too far up and drops the run id entirely.
const buildFilterUrl = (statuses: StripStatus[]): string =>
  `specs?specStatus=${encodeURIComponent(
    JSON.stringify(statuses.flatMap((s) => STATUS_FILTER_VALUES[s])),
  )}`

/**
 * Derives everything the component needs to render -- the pill list (in
 * fixed order, empty statuses dropped), the tick-bar groups (contiguous runs
 * of the same status collapsed into one flush block), and whether the run is
 * "indeterminate" (no counts known yet at all).
 */
export function buildSpecResultsView(
  results: SpecResultCounts,
  options: { scheduledToComplete?: string; isComplete?: boolean } = {},
) {
  const counts: Partial<Record<StripStatus, number>> = {}
  ;(Object.keys(COUNT_KEY) as (keyof typeof COUNT_KEY)[]).forEach((key) => {
    const n = results[key]
    if (n) counts[COUNT_KEY[key]] = n
  })
  const skippedTotal = (results.skipped ?? 0) + (results.cancelled ?? 0)
  if (skippedTotal) counts.SKIPPED = skippedTotal

  const total = Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0)
  // All-zero counts normally means "no counts known yet" (a run that just
  // started) -- but a caller who already knows the run is complete (e.g.
  // NOTESTS with zero specs claimed) is telling us zero is the real,
  // final count, not a placeholder. Respect that instead of showing an
  // animated "Testing in progress" pill for a run that will never start.
  const indeterminate = total === 0 && !options.isComplete
  const remaining = (counts.RUNNING ?? 0) + (counts.UNCLAIMED ?? 0)
  // Nothing left running or queued -- but that alone doesn't mean the run
  // is complete: it's also the trigger for the scheduled-to-complete branch
  // below, which fires precisely when nothing remains yet the run is still
  // held open by the completion delay.
  const allSpecsFinished = !indeterminate && remaining === 0
  // A run held open by the completion delay has nothing left running or
  // queued, but it isn't complete -- it's still live, just waiting on the
  // delay window to close.
  const isComplete = allSpecsFinished && !options.scheduledToComplete

  const pills: Pill[] = []

  if (indeterminate) {
    pills.push({
      status: 'RUNNING',
      href: buildFilterUrl(['RUNNING', 'UNCLAIMED']),
      hover: 'indigo',
      icon: STATUS_META.RUNNING.icon,
      countText: '',
      rest: 'Testing in progress',
    })
  } else if (total === 0) {
    // Genuinely complete with zero specs (e.g. specPattern matched nothing)
    // -- not a link, since there's no Specs tab content to filter to.
    // Borrows the errored status's icon/color so it reads as worth
    // attention rather than a neutral empty state.
    pills.push({
      status: 'ERRORED',
      hover: 'orange',
      icon: STATUS_META.ERRORED.icon,
      countText: '0',
      rest: 'specs found',
    })
  } else {
    PILL_STATUS_ORDER.forEach((status) => {
      const meta = STATUS_META[status]
      // The remaining pill sums running + queued, so it must key off
      // `remaining` rather than `counts.RUNNING` -- a run with specs queued
      // but none claimed yet (counts.RUNNING is 0) still needs this pill.
      if (status === 'RUNNING') {
        if (!remaining) return
        const runningCount = counts.RUNNING ?? 0
        const queuedCount = counts.UNCLAIMED ?? 0
        // The animated running icon claims something is actually in
        // flight -- only true if runningCount is nonzero. Two cases where
        // it isn't: (1) a caller-confirmed-complete run (e.g. TIMEDOUT)
        // can still carry a nonzero remaining count that's specs the
        // recorder never claimed, not specs in progress; (2) a run that's
        // only queued so far, nothing claimed yet. Either way the static
        // queued icon is the honest one.
        pills.push({
          status,
          href: buildFilterUrl(['RUNNING', 'UNCLAIMED']),
          hover: meta.hover,
          icon:
            options.isComplete || !runningCount
              ? STATUS_META.UNCLAIMED.icon
              : meta.icon,
          countText: String(remaining),
          rest: `${remaining === 1 ? 'spec' : 'specs'} remaining`,
          // Always renders, same reasoning as SKIPPED below -- "2 specs
          // remaining" doesn't say whether they're running or still queued,
          // so even a single-cause total still gets a tooltip naming it.
          tooltip: {
            kind: 'breakdown',
            rows: compactRows([
              runningCount
                ? {
                    icon: STATUS_META.RUNNING.icon,
                    countText: String(runningCount),
                    label: `${specNoun(runningCount)} running`,
                  }
                : null,
              queuedCount
                ? {
                    icon: STATUS_META.UNCLAIMED.icon,
                    countText: String(queuedCount),
                    label: `${specNoun(queuedCount)} queued`,
                  }
                : null,
            ]),
          },
        })
        return
      }
      const count = counts[status]
      if (!count) return
      pills.push({
        status,
        href: buildFilterUrl([status]),
        hover: meta.hover,
        icon: meta.icon,
        countText: String(count),
        rest: `${meta.label}${withSuffix(count)}`,
        tooltip:
          status === 'SKIPPED'
            ? {
                kind: 'breakdown',
                // Unlike the remaining pill, this always renders -- a
                // "skipped" spec is never self-explanatory the way "18
                // passed" is, so even a single-cause total still gets a
                // tooltip naming which real status it came from.
                rows: compactRows([
                  results.skipped
                    ? {
                        icon: STATUS_META.SKIPPED.icon,
                        countText: String(results.skipped),
                        label: `${specNoun(results.skipped)} skipped with no tests`,
                      }
                    : null,
                  results.cancelled
                    ? results.cancelledReason === 'manual'
                      ? {
                          icon: STATUS_META.SKIPPED.icon,
                          countText: String(results.cancelled),
                          label: `${specNoun(results.cancelled)} skipped via Manual Cancellation`,
                        }
                      : {
                          icon: 'lightning-bolt',
                          countText: String(results.cancelled),
                          label: `${specNoun(results.cancelled)} skipped via Auto Cancellation`,
                        }
                    : null,
                ]),
              }
            : undefined,
      })
    })
  }

  // A run whose groups are all done but held open by the project's
  // completion delay: swap the remaining pill's spec count for a countdown,
  // linking to the settings page that controls the delay.
  if (options.scheduledToComplete && allSpecsFinished && !options.isComplete) {
    // 'soon' (the delay is unknown, or has already elapsed) is already a
    // plain-language answer, not a countdown value -- "soon remaining"
    // reads as two answers stacked on top of each other. Read it as one
    // phrase instead, with nothing bolded as if it were a real number.
    const isSoon = options.scheduledToComplete === 'soon'
    pills.push({
      status: 'RUNNING',
      href: '../../settings/general',
      hover: 'indigo',
      icon: STATUS_META.RUNNING.icon,
      countText: isSoon ? '' : options.scheduledToComplete,
      rest: isSoon ? 'Completing soon' : 'remaining',
      tooltip: {
        kind: 'text',
        // Deliberately NOT a verbatim copy of the General settings page's
        // own description ("The number of seconds...") -- that wording
        // reads fine next to a plain numeric input, but the pill above
        // shows a rounded, human duration ("2m", not "120s"), so a tooltip
        // that still says "seconds" reads as contradicting what's right
        // above it.
        title: 'Run Completion Delay',
        text: 'The amount of time a run waits for new groups to join before transitioning to completed.',
        linkLabel: 'Update setting',
      },
    })
  }

  // `counts` has at most one entry per status (it's a Partial<Record<...>>,
  // never an array with duplicates), so each status is already its own
  // contiguous run -- no need to walk every individual spec to collapse
  // runs that can't occur. A direct map is O(distinct statuses), not
  // O(total specs).
  const groups: TickGroup[] = (Object.keys(counts) as StripStatus[])
    .sort((a, b) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b))
    .map((status) => ({ status, count: counts[status] ?? 0 }))
  if (indeterminate) groups.push({ status: 'RUNNING', count: 1 })
  // Complete with zero specs found: fill the whole bar as errored, matching
  // the "0 specs found" pill -- this reads as a problem worth attention,
  // not a neutral empty run.
  if (!indeterminate && total === 0) {
    groups.push({ status: 'ERRORED', count: 1 })
  }
  // Scheduled-to-complete: a small running block at the end of the bar (~1/24
  // of the width, at least one spec's worth) so the run still reads as live.
  if (
    options.scheduledToComplete &&
    allSpecsFinished &&
    !indeterminate &&
    !options.isComplete
  ) {
    groups.push({
      status: 'RUNNING',
      count: Math.max(1, Math.round(total / 24)),
    })
  }

  return { pills, groups, indeterminate, isComplete, remaining, total }
}

// Tailwind's JIT can't synthesize a `linear-gradient(...)` + `@keyframes` pair
// from arbitrary utility values in a way that's portable across every
// consumer's Tailwind config, so the running tick's shimmer is a small style
// registered once per Document or ShadowRoot rather than a class -- see
// architecture.md ("Running tick shimmer").
export const RUNNING_TICK_CLASS = 'cy-spec-results-running-tick'

/** Registers the running-tick shimmer in the Document or ShadowRoot holding `node`. */
export const ensureShimmerStyle: (node?: Node) => void =
  /* @__PURE__ */ createShimmerStyle({
    className: RUNNING_TICK_CLASS,
    animationName: 'cy-spec-results-shimmer-band',
    styleId: 'cy-spec-results-shimmer-style',
    hostCss: 'background-color: #6470F3;',
  })
