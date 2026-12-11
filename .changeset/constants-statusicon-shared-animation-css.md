---
'@cypress-design/constants-statusicon': patch
---

The running and failing icon markup no longer carries its own `<style>`. If you render this markup yourself, call `ensureIconAnimationStyles()` from `@cypress-design/icon-registry` so the icons keep animating.
