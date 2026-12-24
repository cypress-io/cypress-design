# @cypress-design/react-select

## 1.2.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

- Updated dependencies [[`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55), [`dc724d6`](https://github.com/cypress-io/cypress-design/commit/dc724d623f9c22f26b760a05ab47c6d2b5b33a54)]:
  - @cypress-design/react-button@1.16.1
  - @cypress-design/react-checkbox@2.1.1
  - @cypress-design/react-tabs@1.4.1
  - @cypress-design/react-tag@1.3.1
  - @cypress-design/react-textbox@1.2.1
  - @cypress-design/react-icon@3.8.1

## 1.2.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

### Patch Changes

- Updated dependencies [[`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a)]:
  - @cypress-design/react-button@1.16.0
  - @cypress-design/react-checkbox@2.1.0
  - @cypress-design/react-icon@3.8.0
  - @cypress-design/react-tabs@1.4.0
  - @cypress-design/react-tag@1.3.0
  - @cypress-design/react-textbox@1.2.0

## 1.1.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

- Updated dependencies [[`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41)]:
  - @cypress-design/react-button@1.15.1
  - @cypress-design/react-checkbox@2.0.1
  - @cypress-design/react-tabs@1.3.2
  - @cypress-design/react-tag@1.2.1
  - @cypress-design/react-textbox@1.1.1

## 1.1.0

### Minor Changes

- [#725](https://github.com/cypress-io/cypress-design/pull/725) [`cd2a75b`](https://github.com/cypress-io/cypress-design/commit/cd2a75b8086a45d807f3543975e54fca392e0594) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add `searchAutoFocus` to `SelectOptionList` (default `true`). Vue now focuses the search input in code when the popover opens; it relied on the HTML `autofocus` attribute, which browsers ignore after page load, so the search box never got focus. Set it to `false` when rendering the list inline on a page so the search Textbox doesn't take focus and scroll the page on load.

  After a selection closes the popover, focus returns to the trigger (as Escape already did). With `searchable`, focus was in the search input, which goes away when the popover closes, so keyboard focus used to drop to the page.

## 1.0.2

### Patch Changes

- Updated dependencies [[`218898a`](https://github.com/cypress-io/cypress-design/commit/218898a2137faf409b7bed8190ffae646264e26f), [`7807cfd`](https://github.com/cypress-io/cypress-design/commit/7807cfdba9d330f24f3b4912a9ad41cedf2193cb)]:
  - @cypress-design/react-checkbox@2.0.0
  - @cypress-design/react-textbox@1.0.2

## 1.0.1

### Patch Changes

- [#712](https://github.com/cypress-io/cypress-design/pull/712) [`432414f`](https://github.com/cypress-io/cypress-design/commit/432414fb53eaf646c098b818cced1207df5dbd7f) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Fix UMD build interop so default-imported sibling `@cypress-design/react-*` components resolve via `.default` (Rollup `interop: 'auto'`), removing the need for consumer-side ESM aliases.

## 1.0.0

### Major Changes

- [#697](https://github.com/cypress-io/cypress-design/pull/697) [`a67692f`](https://github.com/cypress-io/cypress-design/commit/a67692fff10236374e2e10ae68384abeb14048f1) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add the Select component: a single-select dropdown with a Button trigger (swappable via the `#trigger` slot / render prop) and a popover panel that supports headline / divider / default / checkbox / user / button / custom rows, optional header (title, back button, iconLeft / tag / iconRight, tabs, search) and footer (label + action or arbitrary content), theme-aware light/dark styling, size `32` / `40`, configurable width / minWidth / maxWidth / height / maxHeight, and left/right alignment. Selection is controlled or uncontrolled; open state is controlled or uncontrolled. Keyboard navigation walks selectable rows and in-list `button` rows via `aria-activedescendant`, with Enter/Space to commit, Escape/Tab to dismiss. Case-insensitive search filters items by label and collapses orphaned headline groups. `type: 'button'` rows fire their own `onClick` without changing the value.

  The `constants-select` package is bundled into the React and Vue packages — consumers install a single package.
