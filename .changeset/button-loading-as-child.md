---
'@cypress-design/react-button': minor
'@cypress-design/constants-button': minor
---

Add `loading` and `asChild` to the React Button. `loading` blocks the button with `aria-disabled` (so a keyboard user keeps focus), sets `aria-busy`, and centers a spinning loading icon over the content without changing the button's width. The button keeps its variant's colors while loading, so the icon meets the 3:1 contrast minimum. `constants-button` adds the `aria-disabled:` versions of each variant's disabled styles, for disabled `asChild` children. `asChild` gives the button's classes, props, and ref to its only child, so a router link such as React Router's `Link` looks and behaves like a Button.
