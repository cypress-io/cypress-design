---
'@cypress-design/react-progressbar': patch
'@cypress-design/react-spec-results': patch
---

The shimmer on an active `ProgressBar` and on the running segment of `SpecResults` now runs on the compositor, so it no longer repaints the page on every frame. It looks the same: same band, color, speed, and easing. In a Chrome trace of a page with 20 of each, 3 seconds of shimmer went from 362 paints and 181 style recalculations to none.

- The shimmer now works inside shadow roots. Each Document or ShadowRoot gets its style once, as a shared constructed stylesheet (or a single `<style>` where those aren't supported), and it stays when components unmount.
- `SpecResults` no longer adds its style while rendering, and its shimmer now stops for users with `prefers-reduced-motion: reduce`, as `ProgressBar`'s already did. Both stop right away if the setting changes while they're on screen.
