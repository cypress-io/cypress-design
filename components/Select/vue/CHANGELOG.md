# @cypress-design/vue-select

## 1.2.2

### Patch Changes

- [#833](https://github.com/cypress-io/cypress-design/pull/833) [`f10b15a`](https://github.com/cypress-io/cypress-design/commit/f10b15a94545a1d4a8684ac9df77434364552c0c) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Deprecate the Vue packages. This is their final release: they get no further updates, and the Cypress Design System continues with React only. Each README and package description points to the matching `@cypress-design/react-*` package.

- Updated dependencies [[`f10b15a`](https://github.com/cypress-io/cypress-design/commit/f10b15a94545a1d4a8684ac9df77434364552c0c)]:
  - @cypress-design/vue-button@1.13.2
  - @cypress-design/vue-checkbox@1.2.2
  - @cypress-design/vue-icon@3.6.1
  - @cypress-design/vue-tabs@1.2.6
  - @cypress-design/vue-tag@1.1.2
  - @cypress-design/vue-textbox@1.0.3

## 1.2.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

- Updated dependencies [[`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41)]:
  - @cypress-design/vue-button@1.13.1
  - @cypress-design/vue-checkbox@1.2.1
  - @cypress-design/vue-tabs@1.2.5
  - @cypress-design/vue-tag@1.1.1
  - @cypress-design/vue-textbox@1.0.2

## 1.2.0

### Minor Changes

- [#725](https://github.com/cypress-io/cypress-design/pull/725) [`cd2a75b`](https://github.com/cypress-io/cypress-design/commit/cd2a75b8086a45d807f3543975e54fca392e0594) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add `searchAutoFocus` to `SelectOptionList` (default `true`). Vue now focuses the search input in code when the popover opens; it relied on the HTML `autofocus` attribute, which browsers ignore after page load, so the search box never got focus. Set it to `false` when rendering the list inline on a page so the search Textbox doesn't take focus and scroll the page on load.

  After a selection closes the popover, focus returns to the trigger (as Escape already did). With `searchable`, focus was in the search input, which goes away when the popover closes, so keyboard focus used to drop to the page.

## 1.1.0

### Minor Changes

- [#733](https://github.com/cypress-io/cypress-design/pull/733) [`5e916fb`](https://github.com/cypress-io/cypress-design/commit/5e916fbe2b83d1503ed80820a85a8705bdcaeef1) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Depend on `@cypress-design/vue-icon` and `@cypress-design/react-icon` 3.x. These packages were last published against icon 1.x, so installs stayed on 1.x and missed the 3.x fixes, including tree-shakable named icon imports. None of the icons these components use were renamed or removed in 2.0 or 3.0, so there are no API changes. `@cypress-design/vue-modal` now also lists `@cypress-design/vue-icon` as a dependency instead of a devDependency, since its build imports it at runtime.

### Patch Changes

- Updated dependencies [[`5e916fb`](https://github.com/cypress-io/cypress-design/commit/5e916fbe2b83d1503ed80820a85a8705bdcaeef1)]:
  - @cypress-design/vue-checkbox@1.1.0

## 1.0.0

### Major Changes

- [#697](https://github.com/cypress-io/cypress-design/pull/697) [`a67692f`](https://github.com/cypress-io/cypress-design/commit/a67692fff10236374e2e10ae68384abeb14048f1) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add the Select component: a single-select dropdown with a Button trigger (swappable via the `#trigger` slot / render prop) and a popover panel that supports headline / divider / default / checkbox / user / button / custom rows, optional header (title, back button, iconLeft / tag / iconRight, tabs, search) and footer (label + action or arbitrary content), theme-aware light/dark styling, size `32` / `40`, configurable width / minWidth / maxWidth / height / maxHeight, and left/right alignment. Selection is controlled or uncontrolled; open state is controlled or uncontrolled. Keyboard navigation walks selectable rows and in-list `button` rows via `aria-activedescendant`, with Enter/Space to commit, Escape/Tab to dismiss. Case-insensitive search filters items by label and collapses orphaned headline groups. `type: 'button'` rows fire their own `onClick` without changing the value.

  The `constants-select` package is bundled into the React and Vue packages — consumers install a single package.
