# @cypress-design/react-table

## 1.1.0

### Minor Changes

- [#855](https://github.com/cypress-io/cypress-design/pull/855) [`543ffd8`](https://github.com/cypress-io/cypress-design/commit/543ffd8b4188c5612f091a1871cc6f5191a03e8d) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - `react-table` now declares `react` as a peer dependency, like the other React packages. Your app provides the one copy of React the table uses, and Yarn Plug'n'Play no longer warns about an unmet React peer. The peer range is `^18.0.0 || ^19.0.0`.

### Patch Changes

- Updated dependencies [[`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a)]:
  - @cypress-design/react-icon@3.8.0

## 1.0.0

### Major Changes

- [#840](https://github.com/cypress-io/cypress-design/pull/840) [`1ce8338`](https://github.com/cypress-io/cypress-design/commit/1ce83384912fa2968fca595c8e9178d879a15b54) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add the Table component: a data table built from a column config, with header and cell icons, sort buttons, per-column and per-cell alignment, optional truncation, clickable rows, and an optional sticky header.

### Patch Changes

- Updated dependencies [[`51d9508`](https://github.com/cypress-io/cypress-design/commit/51d950866d3dd95c5c43708100cf97d3aa000087)]:
  - @cypress-design/react-icon@3.7.0
