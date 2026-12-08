---
'@cypress-design/constants-accordion': patch
'@cypress-design/constants-alert': patch
'@cypress-design/constants-button': patch
'@cypress-design/constants-checkbox': patch
'@cypress-design/constants-docmenu': patch
'@cypress-design/constants-modal': patch
'@cypress-design/constants-spinner': patch
'@cypress-design/constants-statusicon': patch
'@cypress-design/constants-tabs': patch
'@cypress-design/constants-tag': patch
'@cypress-design/constants-testresult': patch
'@cypress-design/constants-textbox': patch
'@cypress-design/details-animation': patch
'@cypress-design/eslint-plugin': patch
---

Installs are smaller: the package now ships only its built output and docs, plus `src/` for the constants packages so declaration maps still open the source. Build configs, tests, and turbo logs are no longer published. Imports and types work as before.
