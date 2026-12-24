# @cypress-design/react-docmenu

## 1.3.2

### Patch Changes

- [#869](https://github.com/cypress-io/cypress-design/pull/869) [`dcb8542`](https://github.com/cypress-io/cypress-design/commit/dcb854204d3040db10273532c71dccc6f6b96ecf) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - This component’s icons now get their colors in your Tailwind build. The published package lists the classes Tailwind should generate, and that list was missing its icon colors, so an icon could keep its default color unless your own code happened to use the same one.

## 1.3.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

- Updated dependencies []:
  - @cypress-design/react-icon@3.8.1

## 1.3.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

### Patch Changes

- Updated dependencies [[`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a)]:
  - @cypress-design/react-icon@3.8.0

## 1.2.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.2.0

### Minor Changes

- [#758](https://github.com/cypress-io/cypress-design/pull/758) [`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Export each component’s props type: `AccordionProps`, `AlertProps`, `ButtonProps`, `DocMenuProps` (plus `NavItem`), `ModalProps`, `StatusIconProps`, `TabsProps`, `TagProps`, `TestResultProps`, `TextboxProps` and `TooltipProps`. Each one is derived from the component (`ComponentProps<typeof Tag>`), so it covers everything the component accepts, including the HTML or SVG attributes it passes through. Use it to type a wrapper that forwards its props.

  `Button`, `Icon`, `StatusIcon` and `Textbox` are now also exported by name (`import { Button } from '@cypress-design/react-button'`). Each of these packages already had other named exports, so what `require()` returns is unchanged. The other packages stay default-only at runtime, so their CommonJS `require()` still returns the component.

### Patch Changes

- Updated dependencies [[`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3)]:
  - @cypress-design/react-icon@3.4.0

## 1.1.1

### Patch Changes

- [#730](https://github.com/cypress-io/cypress-design/pull/730) [`218898a`](https://github.com/cypress-io/cypress-design/commit/218898a2137faf409b7bed8190ffae646264e26f) Thanks [@emilmilanov](https://github.com/emilmilanov)! - DocMenu: a collapsible group header renders as a `<button>` and no longer carries the group's `href`, which isn't valid on a button.

  React DocMenu no longer scrolls the page to the active item when it first mounts, only when the active item changes, matching Vue.

## 1.1.0

### Minor Changes

- [#733](https://github.com/cypress-io/cypress-design/pull/733) [`5e916fb`](https://github.com/cypress-io/cypress-design/commit/5e916fbe2b83d1503ed80820a85a8705bdcaeef1) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Depend on `@cypress-design/vue-icon` and `@cypress-design/react-icon` 3.x. These packages were last published against icon 1.x, so installs stayed on 1.x and missed the 3.x fixes, including tree-shakable named icon imports. None of the icons these components use were renamed or removed in 2.0 or 3.0, so there are no API changes. `@cypress-design/vue-modal` now also lists `@cypress-design/vue-icon` as a dependency instead of a devDependency, since its build imports it at runtime.

## 1.0.2

### Patch Changes

- [#454](https://github.com/cypress-io/cypress-design/pull/454) [`48a3f6c`](https://github.com/cypress-io/cypress-design/commit/48a3f6cc5957844de2a5164137a8cedc31abe673) Thanks [@elevatebart](https://github.com/elevatebart)! - make sure the constant packages roll up in the react components for tailwind class detection

## 1.0.1

### Patch Changes

- [#450](https://github.com/cypress-io/cypress-design/pull/450) [`927097f`](https://github.com/cypress-io/cypress-design/commit/927097f409235ac78c98b281c4d9b2ec70dfe01d) Thanks [@elevatebart](https://github.com/elevatebart)! - optim: do not package dependencies

- Updated dependencies [[`927097f`](https://github.com/cypress-io/cypress-design/commit/927097f409235ac78c98b281c4d9b2ec70dfe01d), [`927097f`](https://github.com/cypress-io/cypress-design/commit/927097f409235ac78c98b281c4d9b2ec70dfe01d)]:
  - @cypress-design/react-icon@1.1.0

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

### Patch Changes

- Updated dependencies [[`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87)]:
  - @cypress-design/constants-docmenu@1.0.0
  - @cypress-design/react-icon@1.0.0

## 0.7.1

### Patch Changes

- [`ad32042`](https://github.com/cypress-io/cypress-design/commit/ad3204289730de696c9728b1343e06ce68382561) Thanks [@elevatebart](https://github.com/elevatebart)! - only skip scrolling if both dimension are in view

## 0.7.0

### Minor Changes

- [#388](https://github.com/cypress-io/cypress-design/pull/388) [`7839c67`](https://github.com/cypress-io/cypress-design/commit/7839c670d8a83f8339db1a5d4395bd0dd5eaf987) Thanks [@elevatebart](https://github.com/elevatebart)! - make docmenu scroll to active path if necessary

## 0.6.0

### Minor Changes

- [`bb4e507`](https://github.com/cypress-io/cypress-design/commit/bb4e507ca14e57e3400f0444446e1b3a0eb598ad) Thanks [@elevatebart](https://github.com/elevatebart)! - add a test and the names of components in dev tools

### Patch Changes

- [#387](https://github.com/cypress-io/cypress-design/pull/387) [`05b67c5`](https://github.com/cypress-io/cypress-design/commit/05b67c5389df1c0619d2f01e2b36fb5bd6bb30b9) Thanks [@elevatebart](https://github.com/elevatebart)! - when activePath changes, expand sections that contain the newly activated element

## 0.5.4

### Patch Changes

- [`fe2f9f0`](https://github.com/cypress-io/cypress-design/commit/fe2f9f0435117454b3d81ce22ec3e9258330a725) Thanks [@elevatebart](https://github.com/elevatebart)! - make margin of button on depth button

## 0.5.3

### Patch Changes

- [`9f750c5`](https://github.com/cypress-io/cypress-design/commit/9f750c57722351c43d8dda136796a1ea98c203c8) Thanks [@elevatebart](https://github.com/elevatebart)! - adjust colors according to designs and refactor react side to use context

## 0.5.2

### Patch Changes

- [`5927136`](https://github.com/cypress-io/cypress-design/commit/59271366a460cbdc411a6bec75feb663d3991029) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: make sure when dynamic marker reappear, it does not bounce up

## 0.5.1

### Patch Changes

- [`171cf54`](https://github.com/cypress-io/cypress-design/commit/171cf546bd79e96b8ef140b2af34d1949d022a4b) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: make docmenu transition properly

## 0.5.0

### Minor Changes

- [#357](https://github.com/cypress-io/cypress-design/pull/357) [`d0ed7c5`](https://github.com/cypress-io/cypress-design/commit/d0ed7c513df09d24639895ae1c7f2633eab8c254) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: add transition when open/close collapsible menu

### Patch Changes

- Updated dependencies [[`d0ed7c5`](https://github.com/cypress-io/cypress-design/commit/d0ed7c513df09d24639895ae1c7f2633eab8c254)]:
  - @cypress-design/constants-docmenu@0.2.0

## 0.4.3

### Patch Changes

- [`02ff747`](https://github.com/cypress-io/cypress-design/commit/02ff747ed7aac0ad10a10b250d71d844d910a09c) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: stop using open when it does not exist

## 0.4.2

### Patch Changes

- [`a58be93`](https://github.com/cypress-io/cypress-design/commit/a58be9322cfc64c64533ff8f8414a45ba90be751) Thanks [@elevatebart](https://github.com/elevatebart)! - fix(docgen): make buttons left-aligned (logical)

- Updated dependencies [[`a58be93`](https://github.com/cypress-io/cypress-design/commit/a58be9322cfc64c64533ff8f8414a45ba90be751)]:
  - @cypress-design/constants-docmenu@0.1.3

## 0.4.1

### Patch Changes

- [#353](https://github.com/cypress-io/cypress-design/pull/353) [`b382b9e`](https://github.com/cypress-io/cypress-design/commit/b382b9ecc99e3ab6288eee406831199edb661c19) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: Docgen wrapping active links

- Updated dependencies [[`b382b9e`](https://github.com/cypress-io/cypress-design/commit/b382b9ecc99e3ab6288eee406831199edb661c19)]:
  - @cypress-design/constants-docmenu@0.1.2

## 0.4.0

### Minor Changes

- [#350](https://github.com/cypress-io/cypress-design/pull/350) [`abc414d`](https://github.com/cypress-io/cypress-design/commit/abc414da149eb6fe0cfa61497a0aa8630d8d8d6e) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: allow usage of a custom link component

### Patch Changes

- [#347](https://github.com/cypress-io/cypress-design/pull/347) [`de67952`](https://github.com/cypress-io/cypress-design/commit/de679522ea2269854ec8ac8de925fcf930ce96e4) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: docmenu docusaurus style items structure

- Updated dependencies [[`de67952`](https://github.com/cypress-io/cypress-design/commit/de679522ea2269854ec8ac8de925fcf930ce96e4)]:
  - @cypress-design/constants-docmenu@0.1.1

## 0.3.1

### Patch Changes

- [#310](https://github.com/cypress-io/cypress-design/pull/310) [`a3a323f`](https://github.com/cypress-io/cypress-design/commit/a3a323fde7acf5e5407b298b4faa0c90314c6139) Thanks [@elevatebart](https://github.com/elevatebart)! - Add-eslint-react-hooks

- Updated dependencies [[`630ad4a`](https://github.com/cypress-io/cypress-design/commit/630ad4ae2e6ba65350951949767a4ebdc4c7eb0a), [`a3a323f`](https://github.com/cypress-io/cypress-design/commit/a3a323fde7acf5e5407b298b4faa0c90314c6139)]:
  - @cypress-design/react-icon@0.24.0

## 0.3.0

### Minor Changes

- [#272](https://github.com/cypress-io/cypress-design/pull/272) [`9a3e358`](https://github.com/cypress-io/cypress-design/commit/9a3e3582b8ca2dfdadd9198054042c9f0083be01) Thanks [@elevatebart](https://github.com/elevatebart)! - remove dark mode implementation to avoid wrong side effects

## 0.2.3

### Patch Changes

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

- Updated dependencies [[`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171)]:
  - @cypress-design/react-icon@0.22.1

## 0.2.2

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

- Updated dependencies [[`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3)]:
  - @cypress-design/react-icon@0.21.1

## 0.2.1

### Patch Changes

- [`63ea78a`](https://github.com/cypress-io/cypress-design/commit/63ea78af2062fd5e3fb8c61fa4bcf85fd95e803b) Thanks [@elevatebart](https://github.com/elevatebart)! - add constants package to dependencies

## 0.2.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports

### Patch Changes

- [#203](https://github.com/cypress-io/cypress-design/pull/203) [`68f7726`](https://github.com/cypress-io/cypress-design/commit/68f77266223181ef479dc7ff77f8a7d32f3e5766) Thanks [@elevatebart](https://github.com/elevatebart)! - allow groups to be active

- Updated dependencies [[`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0)]:
  - @cypress-design/react-icon@0.20.0

## 0.1.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

### Patch Changes

- Updated dependencies [[`18399c7`](https://github.com/cypress-io/cypress-design/commit/18399c72a52288c67af0935384430d4e4cd24251), [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650)]:
  - @cypress-design/react-icon@0.19.0
