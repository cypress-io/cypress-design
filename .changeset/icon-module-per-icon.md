---
'@cypress-design/react-icon': minor
'@cypress-design/icon-registry': minor
---

Importing a few named icons now bundles only those icons, even when your bundler doesn't minify. Each React icon is its own ESM module, and `@cypress-design/icon-registry` keeps its icon data (`iconsMetadata`, `iconSet` and the `cy*` bodies) in a separate module from the helpers named icons use. Only the generic `Icon` brings in the whole set. With webpack `optimization.sideEffects` and no minimizer, a bundle with three named icons drops from about 1 MB to about 33 KB.

Every existing import keeps working. You can also import one icon or the generic `Icon` by path, `@cypress-design/react-icon/icons/IconObjectBook` and `@cypress-design/react-icon/Icon`. These paths are ESM only.
