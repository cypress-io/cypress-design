---
'@cypress-design/react-modal': minor
'@cypress-design/vue-modal': minor
---

Modal returns focus to the element that opened it when it closes, and names the dialog after its title with `aria-labelledby`. React's `title` accepts any `ReactNode`, and Vue adds a `title` slot for rich titles. React takes an `aria-label` prop to name a modal without a title, and in both frameworks an explicit `aria-label` overrides the title as the dialog's name. React's `autoFocus` now works inside the modal. A closed modal no longer scrolls the page when its parent re-renders or unmounts it. `@cypress-design/react-modal` now needs React 18 or later (for `useId`), and declares it as a peer dependency.
