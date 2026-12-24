---
'@cypress-design/css': patch
---

`TailwindIconExtractor` now finds an icon color that follows an `{expression}` on the same line, such as `<IconObjectBook size={size} strokeColor="indigo-500" />` or an icon inside `<li key={id}>`. Tailwind didn't generate the class for that color before, so the icon could keep its default color instead.
