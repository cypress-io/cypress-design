---
'@cypress-design/react-spinner': minor
---

Screen readers now announce the spinner. It renders a visually hidden "Loading" in a `role="status"` element next to the SVG, and the new `label` prop changes that text. Pass `label={null}` for a spinner inside a control that already has its own accessible name, such as a loading button. The SVG's size and animation are unchanged.
