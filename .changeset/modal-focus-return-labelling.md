---
'@cypress-design/react-modal': minor
---

Modal is easier to use with a keyboard and a screen reader:

- Closing the modal returns focus to the element that opened it, including an SVG icon button.
- The dialog is named after its title through `aria-labelledby`, and `title` accepts any `ReactNode`.
- A new `aria-label` prop names a modal without a title, and overrides the title as the dialog's name when both are set. An `aria-label` of only spaces is ignored.
- `autoFocus` now works inside the modal.
- A closed modal no longer scrolls the page when its parent re-renders or unmounts it.
- Opening one modal from another keeps the page scroll locked until the last one closes.
- A modal rendered inside another no longer closes its parent when you click inside it or press Escape.
- A modal opened from inside another returns focus inside that modal when the button that opened it is gone.
- With `closeOnEscape={false}`, a repeated Escape no longer closes the modal after the focused element inside it is removed, such as a Save button replaced by a spinner.
