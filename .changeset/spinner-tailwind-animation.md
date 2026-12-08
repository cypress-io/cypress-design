---
'@cypress-design/react-spinner': minor
---

`Spinner` no longer adds a `<style>` element to the page when you import it. Its ring animation now comes from the `animate-spinner-dash` Tailwind class, so your Tailwind build generates it along with the rest of the design system’s styles. The bundle is about 400 bytes smaller gzipped.

Update `@cypress-design/css` to the version that adds `animate-spinner-dash` at the same time. With an older preset, the spinner still renders but its ring doesn’t animate.
