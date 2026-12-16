---
'@cypress-design/react-statusicon': patch
---

Mounting or unmounting a running or failing status icon no longer restyles the whole page. The icons share one stylesheet per document or shadow root, added the first time an animated icon renders.
