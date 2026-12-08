---
'@cypress-design/css': minor
---

`TailwindConfig()` now scans only the `@cypress-design/react-*` and `@cypress-design/constants-*` packages (`dist/*.umd.js`) instead of every sibling `@cypress-design` package. Consumer Tailwind builds read about 58% fewer bytes and emit less CSS, and every class a React component renders is still generated.

The preset no longer scans `icon-registry`, the deprecated `vue-*` packages, or tooling packages. If you still use a `vue-*` package, add `'./node_modules/@cypress-design/vue-*/dist/*.@(js|css)'` to the files you pass to `TailwindConfig()`.
