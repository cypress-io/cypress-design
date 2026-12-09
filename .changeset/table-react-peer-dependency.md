---
'@cypress-design/react-table': minor
---

`react-table` now declares `react` as a peer dependency, like the other React packages. Your app provides the one copy of React the table uses, and Yarn Plug'n'Play no longer warns about an unmet React peer. The peer range is `^18.0.0 || ^19.0.0`.
