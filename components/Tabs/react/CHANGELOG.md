# @cypress-design/react-tabs

## 1.4.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

## 1.4.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

## 1.3.2

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

- Updated dependencies [[`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41)]:
  - @cypress-design/constants-tabs@1.2.4

## 1.3.1

### Patch Changes

- [#776](https://github.com/cypress-io/cypress-design/pull/776) [`5c52648`](https://github.com/cypress-io/cypress-design/commit/5c5264804b4949b022c7655220685091d755551d) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Keep `Tabs` under overlays and modals. The tab list now creates its own stacking context at `z-index: 1`, so the `z-index` values it uses for the active tab and marker no longer compete with the rest of the page. You can remove any `relative z-0` wrapper you added around `Tabs` to work around this.

- Updated dependencies [[`5c52648`](https://github.com/cypress-io/cypress-design/commit/5c5264804b4949b022c7655220685091d755551d)]:
  - @cypress-design/constants-tabs@1.2.3

## 1.3.0

### Minor Changes

- [#758](https://github.com/cypress-io/cypress-design/pull/758) [`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Export each component’s props type: `AccordionProps`, `AlertProps`, `ButtonProps`, `DocMenuProps` (plus `NavItem`), `ModalProps`, `StatusIconProps`, `TabsProps`, `TagProps`, `TestResultProps`, `TextboxProps` and `TooltipProps`. Each one is derived from the component (`ComponentProps<typeof Tag>`), so it covers everything the component accepts, including the HTML or SVG attributes it passes through. Use it to type a wrapper that forwards its props.

  `Button`, `Icon`, `StatusIcon` and `Textbox` are now also exported by name (`import { Button } from '@cypress-design/react-button'`). Each of these packages already had other named exports, so what `require()` returns is unchanged. The other packages stay default-only at runtime, so their CommonJS `require()` still returns the component.

## 1.2.2

### Patch Changes

- [`8e45672`](https://github.com/cypress-io/cypress-design/commit/8e45672eefb86cbf0f4f883fd8c7faf61c5cd8c6) Thanks [@elevatebart](https://github.com/elevatebart)! - add constants as a dependency so we can check Tab types

## 1.2.1

### Patch Changes

- [`c01fce7`](https://github.com/cypress-io/cypress-design/commit/c01fce74816ce553657dd4feb693e253a26c867a) Thanks [@elevatebart](https://github.com/elevatebart)! - fix margin and colors of tabs

## 1.2.0

### Minor Changes

- [`477d868`](https://github.com/cypress-io/cypress-design/commit/477d8684260cff6cb675ba0b5bc18d5cf7ff4afe) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: add `indigo-light` variant for tabs

## 1.1.0

### Minor Changes

- [#454](https://github.com/cypress-io/cypress-design/pull/454) [`48a3f6c`](https://github.com/cypress-io/cypress-design/commit/48a3f6cc5957844de2a5164137a8cedc31abe673) Thanks [@elevatebart](https://github.com/elevatebart)! - make using normalize unnecessary

### Patch Changes

- [#454](https://github.com/cypress-io/cypress-design/pull/454) [`48a3f6c`](https://github.com/cypress-io/cypress-design/commit/48a3f6cc5957844de2a5164137a8cedc31abe673) Thanks [@elevatebart](https://github.com/elevatebart)! - make sure the constant packages roll up in the react components for tailwind class detection

## 1.0.1

### Patch Changes

- [#450](https://github.com/cypress-io/cypress-design/pull/450) [`927097f`](https://github.com/cypress-io/cypress-design/commit/927097f409235ac78c98b281c4d9b2ec70dfe01d) Thanks [@elevatebart](https://github.com/elevatebart)! - optim: do not package dependencies

## 1.0.0

### Major Changes

- [#439](https://github.com/cypress-io/cypress-design/pull/439) [`5bddc81`](https://github.com/cypress-io/cypress-design/commit/5bddc8150ae23549c3dca059a79260914323836a) Thanks [@rachelruderman](https://github.com/rachelruderman)! - - Tabs component now requires `aria-controls` prop
  - Tab `id` is now passed through as an `id` attribute on the tab
  - Inactive tabs now have `aria-selected=false`
  - Button component now exports StaticClasses

### Patch Changes

- Updated dependencies [[`5bddc81`](https://github.com/cypress-io/cypress-design/commit/5bddc8150ae23549c3dca059a79260914323836a)]:
  - @cypress-design/constants-tabs@1.0.0

## 0.9.2

### Patch Changes

- [`ab1b74c`](https://github.com/cypress-io/cypress-design/commit/ab1b74cc4e9582118298168edf2a8ba50d41f362) Thanks [@elevatebart](https://github.com/elevatebart)! - fix babel build

- Updated dependencies [[`ab1b74c`](https://github.com/cypress-io/cypress-design/commit/ab1b74cc4e9582118298168edf2a8ba50d41f362)]:
  - @cypress-design/constants-tabs@0.6.6

## 0.9.1

### Patch Changes

- [`4c6fb8d`](https://github.com/cypress-io/cypress-design/commit/4c6fb8d408650ff985a71cdd5d46e738e5ee16c2) Thanks [@elevatebart](https://github.com/elevatebart)! - fix class issue

- Updated dependencies [[`4c6fb8d`](https://github.com/cypress-io/cypress-design/commit/4c6fb8d408650ff985a71cdd5d46e738e5ee16c2)]:
  - @cypress-design/constants-tabs@0.6.5

## 0.9.0

### Minor Changes

- [`7cf7c9a`](https://github.com/cypress-io/cypress-design/commit/7cf7c9a60fa609d12f612fcdeb3ec40fbc11b7b8) Thanks [@elevatebart](https://github.com/elevatebart)! - allow switch event to retrun false to stop tabs from switching

## 0.8.6

### Patch Changes

- [`75b3d0f`](https://github.com/cypress-io/cypress-design/commit/75b3d0f035d546d759739bbc854bf2173c924a19) Thanks [@elevatebart](https://github.com/elevatebart)! - merge classNames ni react component wrapper

## 0.8.5

### Patch Changes

- [`d0c6410`](https://github.com/cypress-io/cypress-design/commit/d0c64109f49cba1efb0c54c2daa1924a2898b96f) Thanks [@elevatebart](https://github.com/elevatebart)! - only border on the bottom

- Updated dependencies [[`d0c6410`](https://github.com/cypress-io/cypress-design/commit/d0c64109f49cba1efb0c54c2daa1924a2898b96f)]:
  - @cypress-design/constants-tabs@0.6.4

## 0.8.4

### Patch Changes

- [`6b05f7d`](https://github.com/cypress-io/cypress-design/commit/6b05f7d698d1c0f7056ab45f43856bece4833263) Thanks [@elevatebart](https://github.com/elevatebart)! - active tabs should never have a underline on hover (even when anchors)

- Updated dependencies [[`6b05f7d`](https://github.com/cypress-io/cypress-design/commit/6b05f7d698d1c0f7056ab45f43856bece4833263)]:
  - @cypress-design/constants-tabs@0.6.3

## 0.8.3

### Patch Changes

- [`04c9f71`](https://github.com/cypress-io/cypress-design/commit/04c9f714391166128f189551696bdac7a7d836ff) Thanks [@elevatebart](https://github.com/elevatebart)! - use a proper plugin for hocus

- Updated dependencies [[`04c9f71`](https://github.com/cypress-io/cypress-design/commit/04c9f714391166128f189551696bdac7a7d836ff)]:
  - @cypress-design/constants-tabs@0.6.2

## 0.8.2

### Patch Changes

- [`288a9c4`](https://github.com/cypress-io/cypress-design/commit/288a9c4c4c26002e6753191217f4f4ca60727adb) Thanks [@elevatebart](https://github.com/elevatebart)! - add a missing class to the border-b (underline)

- Updated dependencies [[`288a9c4`](https://github.com/cypress-io/cypress-design/commit/288a9c4c4c26002e6753191217f4f4ca60727adb)]:
  - @cypress-design/constants-tabs@0.6.1

## 0.8.1

### Patch Changes

- [#310](https://github.com/cypress-io/cypress-design/pull/310) [`a3a323f`](https://github.com/cypress-io/cypress-design/commit/a3a323fde7acf5e5407b298b4faa0c90314c6139) Thanks [@elevatebart](https://github.com/elevatebart)! - Add-eslint-react-hooks

## 0.8.0

### Minor Changes

- [#301](https://github.com/cypress-io/cypress-design/pull/301) [`db5ca48`](https://github.com/cypress-io/cypress-design/commit/db5ca48eb3f21a3fe24d6075c87baa4445ef00f5) Thanks [@elevatebart](https://github.com/elevatebart)! - allow constants to be rendered custom + better tag style for most variants

### Patch Changes

- Updated dependencies [[`db5ca48`](https://github.com/cypress-io/cypress-design/commit/db5ca48eb3f21a3fe24d6075c87baa4445ef00f5)]:
  - @cypress-design/constants-tabs@0.6.0

## 0.7.3

### Patch Changes

- [#292](https://github.com/cypress-io/cypress-design/pull/292) [`c570715`](https://github.com/cypress-io/cypress-design/commit/c5707156552fa29511876114109c4afe35a67cc5) Thanks [@mabela416](https://github.com/mabela416)! - Allow Tab to accept data-pendo prop

- [#295](https://github.com/cypress-io/cypress-design/pull/295) [`209d58e`](https://github.com/cypress-io/cypress-design/commit/209d58ef50ab9d97ee5c1650f6086f640f1384bf) Thanks [@elevatebart](https://github.com/elevatebart)! - move underline a pixel up

- Updated dependencies [[`c570715`](https://github.com/cypress-io/cypress-design/commit/c5707156552fa29511876114109c4afe35a67cc5), [`209d58e`](https://github.com/cypress-io/cypress-design/commit/209d58ef50ab9d97ee5c1650f6086f640f1384bf)]:
  - @cypress-design/constants-tabs@0.5.3

## 0.7.2

### Patch Changes

- [`ddaee22`](https://github.com/cypress-io/cypress-design/commit/ddaee22971121704cb9f3b780857c9877e470faf) Thanks [@elevatebart](https://github.com/elevatebart)! - adjust position of active marker when resizing window

- Updated dependencies [[`ddaee22`](https://github.com/cypress-io/cypress-design/commit/ddaee22971121704cb9f3b780857c9877e470faf)]:
  - @cypress-design/constants-tabs@0.5.2

## 0.7.1

### Patch Changes

- [`743a060`](https://github.com/cypress-io/cypress-design/commit/743a060b016a346a9a4ce38e630cec4b9aa24705) Thanks [@elevatebart](https://github.com/elevatebart)! - remove translate-y from center tabs

- Updated dependencies [[`743a060`](https://github.com/cypress-io/cypress-design/commit/743a060b016a346a9a4ce38e630cec4b9aa24705)]:
  - @cypress-design/constants-tabs@0.5.1

## 0.7.0

### Minor Changes

- [#283](https://github.com/cypress-io/cypress-design/pull/283) [`cec77ef`](https://github.com/cypress-io/cypress-design/commit/cec77ef4d2e4af090efcb9e61905208b785f8183) Thanks [@elevatebart](https://github.com/elevatebart)! - add centered variant for blog

### Patch Changes

- Updated dependencies [[`cec77ef`](https://github.com/cypress-io/cypress-design/commit/cec77ef4d2e4af090efcb9e61905208b785f8183)]:
  - @cypress-design/constants-tabs@0.5.0

## 0.6.2

### Patch Changes

- [`869d592`](https://github.com/cypress-io/cypress-design/commit/869d59290038d8919c318f4b6594867d1f1b8d4f) Thanks [@elevatebart](https://github.com/elevatebart)! - adust the underline-small classes with relative

- Updated dependencies [[`869d592`](https://github.com/cypress-io/cypress-design/commit/869d59290038d8919c318f4b6594867d1f1b8d4f)]:
  - @cypress-design/constants-tabs@0.4.1

## 0.6.1

### Patch Changes

- [`5b78521`](https://github.com/cypress-io/cypress-design/commit/5b785219b7e2c79be46ee9a93835a197fa443348) Thanks [@elevatebart](https://github.com/elevatebart)! - remove dark mode from tabs

## 0.6.0

### Minor Changes

- [#267](https://github.com/cypress-io/cypress-design/pull/267) [`dd57623`](https://github.com/cypress-io/cypress-design/commit/dd57623479470aaa0616dda02f59c6011cb2cd78) Thanks [@elevatebart](https://github.com/elevatebart)! - move active status of tabs to a prop of the component

### Patch Changes

- Updated dependencies [[`dd57623`](https://github.com/cypress-io/cypress-design/commit/dd57623479470aaa0616dda02f59c6011cb2cd78)]:
  - @cypress-design/constants-tabs@0.3.0

## 0.5.2

### Patch Changes

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

## 0.5.1

### Patch Changes

- [#219](https://github.com/cypress-io/cypress-design/pull/219) [`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor some typings so eslint passes without warning

## 0.5.0

### Minor Changes

- [#214](https://github.com/cypress-io/cypress-design/pull/214) [`319cf8c`](https://github.com/cypress-io/cypress-design/commit/319cf8c43ce9efa8c0f3d2cfc4f4c0039cddb385) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add dark variants to tabs

### Patch Changes

- Updated dependencies [[`319cf8c`](https://github.com/cypress-io/cypress-design/commit/319cf8c43ce9efa8c0f3d2cfc4f4c0039cddb385)]:
  - @cypress-design/constants-tabs@0.2.0

## 0.4.1

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

## 0.4.0

### Minor Changes

- [`a724d05`](https://github.com/cypress-io/cypress-design/commit/a724d05975922ab94180125375f3842793b848ba) Thanks [@elevatebart](https://github.com/elevatebart)! - rename prop variant + add prop docs

## 0.3.1

### Patch Changes

- [`63ea78a`](https://github.com/cypress-io/cypress-design/commit/63ea78af2062fd5e3fb8c61fa4bcf85fd95e803b) Thanks [@elevatebart](https://github.com/elevatebart)! - add constants package to dependencies

## 0.3.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports

## 0.2.0

### Minor Changes

- [#191](https://github.com/cypress-io/cypress-design/pull/191) [`6979d9f`](https://github.com/cypress-io/cypress-design/commit/6979d9ffc426e7e0bb3f7cb12862e10b0d58cca2) Thanks [@elevatebart](https://github.com/elevatebart)! - - Make the static render show active tabs
  - On load, avoid the "boing" effect
  - Allow tabs to be navigable for A11y, UX and SEO

## 0.1.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components
