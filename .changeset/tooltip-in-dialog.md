---
'@cypress-design/react-tooltip': minor
---

Tooltip: render inside the closest `<dialog>` around the trigger instead of `document.body`, so a tooltip in a modal opened with `showModal()`, such as `@cypress-design/react-modal`, shows above the modal and can be hovered, clicked and focused. Tooltips outside a dialog still render in `document.body`.

Adds a `portalContainer` prop to render the tooltip into another element.
