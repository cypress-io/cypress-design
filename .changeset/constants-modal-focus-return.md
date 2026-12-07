---
'@cypress-design/constants-modal': minor
---

Adds `createFocusReturn`, which records the element focused when a modal opens and returns focus to it on close. `disableBodyScroll` and `freeBodyScroll` now count locks, so the page stays locked until every open modal frees it, and a free with no lock held does nothing.
