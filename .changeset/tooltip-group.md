---
'@cypress-design/react-tooltip': minor
'@cypress-design/vue-tooltip': minor
---

Tooltip: add `TooltipGroup`. Tooltips inside a group share an open state: only one is open at a time, and once one is open, the next opens without waiting for the open delay. The group takes `delay` (used by tooltips that don't set their own) and `timeoutMs` (how long it keeps skipping the open delay after the last tooltip closes).

Both packages export the `TooltipGroupProps` type.
