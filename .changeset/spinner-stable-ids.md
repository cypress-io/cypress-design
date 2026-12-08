---
'@cypress-design/react-spinner': patch
---

`Spinner` keeps the same mask ID across re-renders, and server-rendered markup now hydrates without an ID mismatch. The ID comes from `React.useId` (React 18 or later), with its colons stripped so `url(#…)` references and `#id` selectors work.
