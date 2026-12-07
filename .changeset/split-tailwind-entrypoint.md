---
'@cypress-design/css': major
---

Browser bundlers like Vite can now import `@cypress-design/css` without stubbing `process.env` or `tty`.

`TailwindConfig` and `TailwindIconExtractor` run only in Node, so they moved to a new `@cypress-design/css/tailwind` entry point. The main entry and `@cypress-design/css/dist/colors` no longer bundle Tailwind's logger (picocolors), which read `tty` and `process.env` on import.

If you use `TailwindConfig` or `TailwindIconExtractor`, update the import:

```diff
- const { TailwindConfig } = require('@cypress-design/css')
+ const { TailwindConfig } = require('@cypress-design/css/tailwind')
```
