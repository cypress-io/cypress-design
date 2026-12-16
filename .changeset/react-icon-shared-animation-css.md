---
'@cypress-design/react-icon': minor
---

Mounting or unmounting an animated icon, such as `status-running-outline`, no longer restyles the whole page. The icons share one stylesheet per document or shadow root, added the first time an animated icon renders. They still animate without `@cypress-design/css`, and still stop under `prefers-reduced-motion`.

With server rendering, the icons start moving once React hydrates the page. To animate them from the first paint, add the newly exported `iconAnimationCss` to your page's styles.
