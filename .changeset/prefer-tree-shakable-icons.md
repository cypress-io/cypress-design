---
'@cypress-design/eslint-plugin': minor
---

Add the `prefer-tree-shakable-icons` rule, on as a warning in the `recommended` config. It reports imports of the generic `Icon` (the default export or the named `Icon`) from `@cypress-design/react-icon`, which bundles every icon. When an element passes a string-literal `name`, the message names the per-icon component to use, and an editor suggestion swaps it in. Rendering one icon through the generic `Icon` bundles to 100,330 B gzipped, against 4,981 B for `IconChevronDownSmall` (esbuild, minified, React external).
