---
'@cypress-design/react-accordion': patch
'@cypress-design/react-alert': patch
'@cypress-design/react-button': patch
'@cypress-design/react-checkbox': patch
'@cypress-design/react-docmenu': patch
'@cypress-design/react-favicon': patch
'@cypress-design/react-logo': patch
'@cypress-design/react-menu': patch
'@cypress-design/react-modal': patch
'@cypress-design/react-progressbar': patch
'@cypress-design/react-runresults': patch
'@cypress-design/react-select': patch
'@cypress-design/react-spec-results': patch
'@cypress-design/react-spinner': patch
'@cypress-design/react-statusicon': patch
'@cypress-design/react-tabs': patch
'@cypress-design/react-tag': patch
'@cypress-design/react-testresult': patch
'@cypress-design/react-textbox': patch
'@cypress-design/react-tooltip': patch
'@cypress-design/icon-registry': patch
---

Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

`@cypress-design/react-spinner` still adds its animation styles to the page when you render `Spinner`. Those styles only target `Spinner`'s own markup, so leaving them out when `Spinner` isn't used changes nothing on the page.
