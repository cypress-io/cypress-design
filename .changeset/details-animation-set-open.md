---
'@cypress-design/details-animation': minor
---

Add `setOpen(open)`, which opens or closes the element without animating and stops any animation under way. Closing within a frame of opening now sticks, where the opening animation used to start anyway and leave the element open.
