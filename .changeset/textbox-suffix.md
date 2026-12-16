---
'@cypress-design/react-textbox': minor
---

Add a `suffix` prop for interactive content (clear buttons, match counts) inside the field border. It renders outside the input's label, so buttons keep their own clicks and Tab stops and stay out of the input's accessible name, while clicking empty field space still focuses the input. Textboxes without a `suffix` render the same markup as before.
