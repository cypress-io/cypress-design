---
'@cypress-design/react-button': minor
'@cypress-design/constants-button': minor
---

Add `loading` and `asChild` to the React Button. `loading` blocks the button with `aria-disabled` (so a keyboard user keeps focus), sets `aria-busy`, and shows a spinning loading icon in place of the leading icon without changing the button's width. `constants-button` adds the `aria-disabled:` versions of each variant's disabled styles. `asChild` gives the button's classes, props, and ref to its only child, so a router link such as React Router's `Link` looks and behaves like a Button.
