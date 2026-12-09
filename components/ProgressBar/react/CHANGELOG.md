# @cypress-design/react-progressbar

## 1.1.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

## 1.0.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.0.0

### Major Changes

- [#805](https://github.com/cypress-io/cypress-design/pull/805) [`a0ce554`](https://github.com/cypress-io/cypress-design/commit/a0ce55452c495271d73f6bc35611bdf570f65f3a) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding ProgressBar component — a fully rounded bar showing one value or stacked segments against a max, in 6, 8, and 12px heights, with preset or custom colors, light and dark themes, and an animated active state.
