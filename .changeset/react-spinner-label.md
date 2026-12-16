---
'@cypress-design/react-spinner': minor
---

Screen readers now announce the spinner. It renders a visually hidden "Loading" in a `role="status"` element next to the SVG, and the new `label` prop changes that text. The SVG's size and animation are unchanged.

Because the text is real DOM text, it joins the accessible name and text content of whatever contains the spinner. If you render a spinner inside a button, link or other element with its own name, pass `label={null}` so its name doesn't gain "Loading".
