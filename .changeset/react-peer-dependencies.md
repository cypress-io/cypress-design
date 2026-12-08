---
'@cypress-design/react-accordion': minor
'@cypress-design/react-alert': minor
'@cypress-design/react-button': minor
'@cypress-design/react-checkbox': minor
'@cypress-design/react-docmenu': minor
'@cypress-design/react-favicon': minor
'@cypress-design/react-icon': minor
'@cypress-design/react-logo': minor
'@cypress-design/react-menu': minor
'@cypress-design/react-modal': minor
'@cypress-design/react-progressbar': minor
'@cypress-design/react-runresults': minor
'@cypress-design/react-select': minor
'@cypress-design/react-spec-results': minor
'@cypress-design/react-spinner': minor
'@cypress-design/react-statusicon': minor
'@cypress-design/react-tabs': minor
'@cypress-design/react-tag': minor
'@cypress-design/react-testresult': minor
'@cypress-design/react-textbox': minor
'@cypress-design/react-tooltip': minor
---

React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.
