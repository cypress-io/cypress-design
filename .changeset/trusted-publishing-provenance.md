---
'@cypress-design/color-constants': patch
'@cypress-design/constants-accordion': major
'@cypress-design/constants-alert': patch
'@cypress-design/constants-button': patch
'@cypress-design/constants-checkbox': patch
'@cypress-design/constants-docmenu': patch
'@cypress-design/constants-modal': minor
'@cypress-design/constants-spinner': patch
'@cypress-design/constants-statusicon': patch
'@cypress-design/constants-tabs': patch
'@cypress-design/constants-tag': patch
'@cypress-design/constants-testresult': patch
'@cypress-design/constants-textbox': patch
'@cypress-design/css': patch
'@cypress-design/details-animation': patch
'@cypress-design/eslint-plugin': patch
'@cypress-design/favicon': patch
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
'@cypress-design/vue-alert': patch
'@cypress-design/vue-button': patch
'@cypress-design/vue-checkbox': patch
'@cypress-design/vue-docmenu': patch
'@cypress-design/vue-favicon': patch
'@cypress-design/vue-logo': patch
'@cypress-design/vue-menu': patch
'@cypress-design/vue-modal': patch
'@cypress-design/vue-progressbar': patch
'@cypress-design/vue-runresults': patch
'@cypress-design/vue-select': patch
'@cypress-design/vue-spinner': patch
'@cypress-design/vue-statusicon': patch
'@cypress-design/vue-tabs': patch
'@cypress-design/vue-tag': patch
'@cypress-design/vue-testresult': patch
'@cypress-design/vue-textbox': patch
'@cypress-design/vue-tooltip': patch
---

Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

`@cypress-design/constants-accordion` no longer exports the `AccordionProps` type. In React, import it from `@cypress-design/react-accordion` instead. `@cypress-design/constants-modal` adds `ClassModalSizes`, the `ModalSize` type and `ClassFooter` for the modal sizes and footer.
