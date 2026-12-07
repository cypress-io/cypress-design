---
'@cypress-design/react-tooltip': minor
---

Tooltip: add `delay` (milliseconds before opening and closing on hover; a number sets both, or pass `{ open, close }`) and `hideArrow`. Keyboard focus still opens the tooltip immediately. Exports the `TooltipDelay` type.

A tooltip disabled while open no longer reappears when it is enabled again.
