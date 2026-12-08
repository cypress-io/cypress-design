---
'@cypress-design/react-textbox': patch
---

`@cypress-design/react-textbox` now imports `@cypress-design/constants-textbox` instead of bundling its own copy. Apps that also import `@cypress-design/constants-textbox` directly no longer ship the class constants twice, which saves about 10 KB of minified JavaScript. Apps that only use the Textbox component see no size change. The exports and rendered classes are unchanged.
