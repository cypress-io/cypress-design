---
'@cypress-design/react-accordion': minor
---

Add a `lazy` prop to Accordion. With `lazy`, the body isn't rendered until the accordion first opens, and it stays mounted after it closes, so a closed section with expensive content costs nothing until someone opens it. Without `lazy`, the body still renders while the accordion is closed, as before.
