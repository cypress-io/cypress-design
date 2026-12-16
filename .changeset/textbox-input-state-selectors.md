---
'@cypress-design/constants-textbox': patch
---

Scope the textbox's disabled and placeholder state styles to its input (`has-[input:disabled]`, `has-[input:placeholder-shown]`), so a disabled button or an input inside the React `suffix` doesn't make the whole field look disabled or empty.
