---
'@cypress-design/icon-registry': patch
---

Mounting or unmounting an animated status icon no longer restyles the whole page. The icon markup no longer carries its own `<style>`: its CSS is in the new `iconAnimationCss` export. If you render the raw registry markup yourself, call `ensureIconAnimationStyles()` once per document or shadow root so the icons keep animating, or pass `{ inlineAnimationStyles: true }` to `compileIcon` for a standalone SVG file or an `<img>` data URL.
