---
'@cypress-design/react-tooltip': minor
---

Tooltip: add `Tooltip.Group`. Tooltips inside a group share an open state: only one is open at a time, and once one is open, the next opens without waiting for the open delay. The group takes `delay` (used by tooltips that don't set their own) and `timeoutMs` (how long it keeps skipping the open delay after the last tooltip closes).

Exports the `TooltipGroupProps` type. The group is a property of the default export rather than a named export, so CommonJS `require('@cypress-design/react-tooltip')` still returns the component.
