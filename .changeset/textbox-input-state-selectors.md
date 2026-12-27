---
'@cypress-design/constants-textbox': patch
---

Scope the textbox's disabled and placeholder state styles to its own input, so disabled or empty controls inside the React `suffix` slot (buttons, checkboxes, other inputs) don't make the whole field look disabled or empty.
