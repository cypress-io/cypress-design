---
'@cypress-design/react-accordion': patch
---

Clicking a React Accordion's header now animates it open and closed. Its click handler used to stop the click before the animation could see it, so the body snapped open and shut. Changing the `open` prop still switches without animating.

Header clicks now bubble like any other click, so analytics, click-outside handlers, and an `onClick` on the Accordion all see them. If you worked around the missing animation with your own `DetailsAnimation` or toggle, in `onClickSummary` or another click listener, remove it so a click doesn't toggle twice.
