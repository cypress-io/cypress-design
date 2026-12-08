---
'@cypress-design/icon-registry': patch
'@cypress-design/react-icon': patch
'@cypress-design/constants-statusicon': patch
'@cypress-design/react-statusicon': patch
---

The `running` and `failing` status icons now animate with a CSS transform instead of SMIL `<animate>`, so the browser runs the animation off the main thread rather than restyling and repainting the page every frame. The animation stops under `prefers-reduced-motion: reduce`. The CSS travels inside each icon's SVG, so pages that don't load the design system's CSS get it too. The icons look and spin the same, and their color props work as before.
