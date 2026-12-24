# @cypress-design/react-favicon

## 1.1.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

## 1.1.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

## 1.0.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

- Updated dependencies [[`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41)]:
  - @cypress-design/favicon@1.0.1

## 1.0.0

### Major Changes

- [#723](https://github.com/cypress-io/cypress-design/pull/723) [`b840a79`](https://github.com/cypress-io/cypress-design/commit/b840a79f31f4cf13376443bc4cc3eb55e4017086) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add `@cypress-design/vue-favicon` and `@cypress-design/react-favicon`: components that render the
  favicon head tags from `FAVICON_LINKS`.

  Server-rendered, so Astro inlines plain `<link>` elements with no client JavaScript. Both take an
  optional `links` prop for sites that ship a subset of the surfaces.

  Use the build matching the framework the consuming site registers with Astro. This is not
  cosmetic: Astro finds a renderer by asking each registered one in turn, and `@astrojs/react`'s check
  throws on a compiled Vue SFC rather than returning false — so a Vue component on a React-first site
  crashes every page. cypress.io registers Vue only; the design system docs register React first.

  Head layers that cannot render a component — Docusaurus plugins, EJS templates — use
  `faviconHeadTags()` or `faviconLinksHtml()` from `@cypress-design/favicon`.

  Each component package is the only install a site needs: it depends on `@cypress-design/favicon`,
  re-exports `FAVICON_LINKS`, and ships its own `cypress-favicon` command — package managers only link
  commands from direct dependencies, so the base package's command would otherwise be missing.

### Patch Changes

- Updated dependencies [[`b840a79`](https://github.com/cypress-io/cypress-design/commit/b840a79f31f4cf13376443bc4cc3eb55e4017086)]:
  - @cypress-design/favicon@1.0.0
