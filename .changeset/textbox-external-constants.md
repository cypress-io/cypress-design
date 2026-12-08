---
'@cypress-design/react-textbox': patch
---

`@cypress-design/react-textbox` now imports `@cypress-design/constants-textbox` instead of bundling its own copy, so apps that use both no longer ship the Textbox class constants twice. The ES build drops from 24,948 to 7,504 bytes (4,703 to 2,527 gzipped). The exports and rendered classes are unchanged.
