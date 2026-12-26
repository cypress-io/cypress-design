---
'@cypress-design/react-textbox': minor
---

Add a `suffix` prop for interactive content, such as a clear button or a match count, inside the field border. Buttons in it keep their own clicks and Tab stops and stay out of the input's accessible name, and they're disabled along with the textbox.

The markup changes for every React Textbox, though its look, props and behavior don't: the wrapper is now a `<div>` instead of a `<label>`, `labelLeft` / `labelRight` are `<label for>` elements instead of spans, and the input always has an `id` (yours, or a generated one). Update any test or style that targets the old `<label>` wrapper.
