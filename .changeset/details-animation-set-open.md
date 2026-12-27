---
'@cypress-design/details-animation': minor
---

Add `setOpen(open)`, which opens or closes the element without animating and stops any animation under way. Closing within a frame of opening now sticks, where the opening animation used to start anyway and leave the element open.

Also fixes:

- Reopening an element no longer clears a selected radio button inside it, and measures an open exclusive `<details name>` inside it at its open height.
- Reopening in the last frame of a closing no longer leaves the element closed for a moment, and clicking twice more while it closes leaves it closed.
- Where `Element.animate` is missing, as in jsdom, a click opens or closes the element without animating instead of throwing.
