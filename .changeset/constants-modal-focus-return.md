---
'@cypress-design/constants-modal': minor
---

Adds `createFocusReturn`, which records the element focused when a modal opens and returns focus to it on close. `disableBodyScroll` and `freeBodyScroll` now count locks on `<body>`, so the page stays locked until every open modal frees it, even when the modals come from different copies of this version or later, and a free with no lock held does nothing. Copies built before this release keep their own state and still unlock the page when their modal closes.
