---
'@cypress-design/react-modal': minor
---

Modal returns focus to the element that opened it when it closes, and names the dialog after its title with `aria-labelledby`. `title` accepts any `ReactNode`. A new `aria-label` prop names a modal without a title, and overrides the title as the dialog's name when both are set. `autoFocus` now works inside the modal. A closed modal no longer scrolls the page when its parent re-renders or unmounts it. The package now needs React 18 or later (for `useId`), and declares it as a peer dependency.
