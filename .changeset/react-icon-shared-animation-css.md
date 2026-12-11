---
'@cypress-design/react-icon': patch
---

Mounting or unmounting an animated icon, such as `status-running-outline`, no longer restyles the whole page. The icons share one stylesheet per document or shadow root, added the first time an animated icon renders. They still animate without `@cypress-design/css`, and still stop under `prefers-reduced-motion`.
