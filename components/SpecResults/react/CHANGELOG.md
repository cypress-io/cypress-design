# @cypress-design/react-spec-results

## 1.1.2

### Patch Changes

- [#869](https://github.com/cypress-io/cypress-design/pull/869) [`dcb8542`](https://github.com/cypress-io/cypress-design/commit/dcb854204d3040db10273532c71dccc6f6b96ecf) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - This component’s icons now get their colors in your Tailwind build. The published package lists the classes Tailwind should generate, and that list was missing its icon colors, so an icon could keep its default color unless your own code happened to use the same one.

## 1.1.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

- Updated dependencies [[`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55)]:
  - @cypress-design/react-button@1.16.1
  - @cypress-design/react-statusicon@1.2.1
  - @cypress-design/react-tooltip@2.3.1
  - @cypress-design/react-icon@3.8.1

## 1.1.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

### Patch Changes

- Updated dependencies [[`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a)]:
  - @cypress-design/react-button@1.16.0
  - @cypress-design/react-icon@3.8.0
  - @cypress-design/react-statusicon@1.2.0
  - @cypress-design/react-tooltip@2.3.0

## 1.0.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

- Updated dependencies [[`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41)]:
  - @cypress-design/react-button@1.15.1
  - @cypress-design/react-statusicon@1.1.1
  - @cypress-design/react-tooltip@2.2.2

## 1.0.0

### Major Changes

- [#719](https://github.com/cypress-io/cypress-design/pull/719) [`f9ee6ab`](https://github.com/cypress-io/cypress-design/commit/f9ee6abd21606fc192bc48a231f055deec94451a) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Adding SpecResults component — a run's per-status spec breakdown (failed/errored/passed/skipped/remaining) as filterable pills plus a proportional progress bar. React only for now; Vue is a planned fast-follow.

### Patch Changes

- Updated dependencies [[`f9ee6ab`](https://github.com/cypress-io/cypress-design/commit/f9ee6abd21606fc192bc48a231f055deec94451a)]:
  - @cypress-design/react-statusicon@1.0.5
  - @cypress-design/react-icon@3.3.1
