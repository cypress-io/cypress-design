---
'@cypress-design/react-spinner': minor
---

Screen readers now announce the spinner. It renders a visually hidden "Loading" in a `role="status"` element next to the SVG, and the new `label` prop changes that text. The SVG's size and animation are unchanged.

The spinner now renders two sibling elements instead of one: the SVG, then the hidden status `<span>`. The span is absolutely positioned and takes no space, but it counts as a child, so selectors such as `:last-child` or `:only-child` and tests that count children can stop matching the SVG. Target the `svg` instead. With `label={null}` the spinner renders the SVG alone, as before.

Because the label is real DOM text, it joins the accessible name and text content of whatever contains the spinner. If you render a spinner inside a button, link or other element with its own name, pass `label={null}` so its name doesn't gain "Loading".
