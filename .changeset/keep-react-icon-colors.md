---
'@cypress-design/react-accordion': patch
'@cypress-design/react-docmenu': patch
'@cypress-design/react-menu': patch
'@cypress-design/react-modal': patch
'@cypress-design/react-runresults': patch
'@cypress-design/react-spec-results': patch
'@cypress-design/react-table': patch
'@cypress-design/react-testresult': patch
---

This component’s icons now get their colors in your Tailwind build. The published package lists the classes Tailwind should generate, and that list was missing its icon colors, so an icon could keep its default color unless your own code happened to use the same one.
