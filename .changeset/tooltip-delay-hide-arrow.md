---
'@cypress-design/react-tooltip': minor
'@cypress-design/vue-tooltip': minor
---

Tooltip: add `delay` (milliseconds before opening and closing on hover; a number sets both, or pass `{ open, close }`) and `hideArrow`. Keyboard focus still opens the tooltip immediately. Both packages export the `TooltipDelay` type.

In Vue, moving the pointer between elements inside the trigger no longer briefly closes and reopens the tooltip, and an `interactive` tooltip honors the close delay when the pointer leaves it.

In Vue, an `interactive` tooltip can now be reached: it waits 100ms before closing when the pointer leaves the trigger, so the pointer can cross the gap to it. In React, a tooltip disabled while open no longer reappears when it is enabled again.
