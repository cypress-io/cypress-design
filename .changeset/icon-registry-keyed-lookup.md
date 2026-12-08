---
'@cypress-design/icon-registry': minor
---

`compileIcon` now finds icon data with a constant-time lookup in a new build-time `iconSetByName` map (kebab-case name, then size) instead of searching `iconSet` on every call, and no longer bundles lodash-es. `iconSet` and the other exports are unchanged.
