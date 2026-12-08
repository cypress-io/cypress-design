---
'@cypress-design/react-runresults': patch
---

`RunResults` no longer runs `tailwind-merge` on every render. The default pill classes are merged once per theme and status, and a `pillClassName` or `runStatus.pillClassName` is merged only when it changes. The rendered classes are unchanged, and your classes still override the defaults.
