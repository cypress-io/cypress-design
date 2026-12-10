---
'@cypress-design/icon-registry': minor
---

`compileIcon` now finds icon data with a constant-time lookup in a build-time map keyed by kebab-case name, then size, instead of searching `iconSet` on every call, and no longer bundles lodash-es. The map is exported as `iconSetByName`, with its new `IconSetByName` type. `iconSet` and the other exports are unchanged.
