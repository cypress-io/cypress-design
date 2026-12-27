# @cypress-design/react-button

## 1.17.0

### Minor Changes

- [#871](https://github.com/cypress-io/cypress-design/pull/871) [`fb835f0`](https://github.com/cypress-io/cypress-design/commit/fb835f029ec46012de37664b00957450f86b6a51) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add `loading` and `asChild` to the React Button. `loading` blocks the button with `aria-disabled` (so a keyboard user keeps focus), sets `aria-busy`, and centers a spinning loading icon over the content without changing the button's width. The button keeps its variant's colors while loading, so the icon meets the 3:1 contrast minimum. `constants-button` adds the `aria-disabled:` versions of each variant's disabled styles, for disabled `asChild` children. `asChild` gives the button's classes, props, and ref to its only child, so a router link such as React Router's `Link` looks and behaves like a Button.

## 1.16.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

## 1.16.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

## 1.15.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.15.0

### Minor Changes

- [#772](https://github.com/cypress-io/cypress-design/pull/772) [`5d1c5d8`](https://github.com/cypress-io/cypress-design/commit/5d1c5d829e516f8565b159a815edba87b180c157) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Forward `ref` to the rendered `<button>` or `<a>` element.

## 1.14.0

### Minor Changes

- [#758](https://github.com/cypress-io/cypress-design/pull/758) [`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Export each component’s props type: `AccordionProps`, `AlertProps`, `ButtonProps`, `DocMenuProps` (plus `NavItem`), `ModalProps`, `StatusIconProps`, `TabsProps`, `TagProps`, `TestResultProps`, `TextboxProps` and `TooltipProps`. Each one is derived from the component (`ComponentProps<typeof Tag>`), so it covers everything the component accepts, including the HTML or SVG attributes it passes through. Use it to type a wrapper that forwards its props.

  `Button`, `Icon`, `StatusIcon` and `Textbox` are now also exported by name (`import { Button } from '@cypress-design/react-button'`). Each of these packages already had other named exports, so what `require()` returns is unchanged. The other packages stay default-only at runtime, so their CommonJS `require()` still returns the component.

## 1.13.0

### Minor Changes

- [#637](https://github.com/cypress-io/cypress-design/pull/637) [`b8eb190`](https://github.com/cypress-io/cypress-design/commit/b8eb190c3dde062622bdb65efc6a29d45c564639) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding purple-dark-mode button

## 1.12.0

### Minor Changes

- [#622](https://github.com/cypress-io/cypress-design/pull/622) [`9f4e9e8`](https://github.com/cypress-io/cypress-design/commit/9f4e9e86adf2ccab6cf8cb1492faf683a7473ba3) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline-purple-dark-mode button

## 1.11.0

### Minor Changes

- [#616](https://github.com/cypress-io/cypress-design/pull/616) [`378cd75`](https://github.com/cypress-io/cypress-design/commit/378cd7540b86ef1c6219ffdd3c281307811c28f7) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding indigo-dark dark mode variation button

## 1.10.1

### Patch Changes

- [#594](https://github.com/cypress-io/cypress-design/pull/594) [`1978a30`](https://github.com/cypress-io/cypress-design/commit/1978a30f5b3081523ba6e4cfbac4526b46153165) Thanks [@emilyrohrbough](https://github.com/emilyrohrbough)! - Add technology-dashboard-fail 16px icon and general-sparkle-triple x24 icon.

## 1.10.0

### Minor Changes

- [#591](https://github.com/cypress-io/cypress-design/pull/591) [`5e64008`](https://github.com/cypress-io/cypress-design/commit/5e640086b16ca03966e86f8a4b9ad371bc1e7287) Thanks [@mabela416](https://github.com/mabela416)! - Add disabled-dark-mode variant

## 1.9.0

### Minor Changes

- [#587](https://github.com/cypress-io/cypress-design/pull/587) [`eb93ac8`](https://github.com/cypress-io/cypress-design/commit/eb93ac88b89ff2e676228e750090139a440e6be8) Thanks [@mabela416](https://github.com/mabela416)! - Add technology angle brackets icon

## 1.8.0

### Minor Changes

- [#570](https://github.com/cypress-io/cypress-design/pull/570) [`e28b36d`](https://github.com/cypress-io/cypress-design/commit/e28b36d6d174a9949d7782613e3fc9e84ef7a963) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added new Button variants for outline-jade-light, outline-jade-dark, and outline-teal-dark

## 1.7.0

### Minor Changes

- [#560](https://github.com/cypress-io/cypress-design/pull/560) [`eab53c8`](https://github.com/cypress-io/cypress-design/commit/eab53c8061b0675793c6623ccdd6ad4acf969210) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Updating disabled states for buttons: outline-indigo, outline-purple, outline-red, outline-gray-dark, outline-orange-dark, outline-orange-light

## 1.6.0

### Minor Changes

- [#556](https://github.com/cypress-io/cypress-design/pull/556) [`76f62ae`](https://github.com/cypress-io/cypress-design/commit/76f62ae382cba68780bc1d13b303e683286a04b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - update buttons to use default variants for outline-, white, and dark-mode buttons and add arrow down left icon

## 1.5.0

### Minor Changes

- [#557](https://github.com/cypress-io/cypress-design/pull/557) [`08acf5c`](https://github.com/cypress-io/cypress-design/commit/08acf5cbecf9cb9962ee7e96910438dd9daa3835) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline-indigo-dark-mode button.

## 1.4.0

### Minor Changes

- [#553](https://github.com/cypress-io/cypress-design/pull/553) [`a9b1d4f`](https://github.com/cypress-io/cypress-design/commit/a9b1d4fd04f58142096ec6096407a0d70691bf0c) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline-red-dark-mode, red-dark-mode and ouline-jade-dark-mode buttons

## 1.3.0

### Minor Changes

- [#538](https://github.com/cypress-io/cypress-design/pull/538) [`c3066a2`](https://github.com/cypress-io/cypress-design/commit/c3066a2ca4665270067b4c8dabe04bc8ecd470b3) Thanks [@emilmilanov](https://github.com/emilmilanov)! - react-button and vue-button packages

## 1.2.0

### Minor Changes

- [#527](https://github.com/cypress-io/cypress-design/pull/527) [`0add397`](https://github.com/cypress-io/cypress-design/commit/0add397b0400c05e69ef463f63c59eecba272a2e) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - update button constants for button

## 1.1.0

### Minor Changes

- [#509](https://github.com/cypress-io/cypress-design/pull/509) [`222f10e`](https://github.com/cypress-io/cypress-design/commit/222f10eab3cba33d62316581163a8eeb0dedc324) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - Add outline red button

## 1.0.1

### Patch Changes

- [#454](https://github.com/cypress-io/cypress-design/pull/454) [`48a3f6c`](https://github.com/cypress-io/cypress-design/commit/48a3f6cc5957844de2a5164137a8cedc31abe673) Thanks [@elevatebart](https://github.com/elevatebart)! - make sure the constant packages roll up in the react components for tailwind class detection

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

### Patch Changes

- Updated dependencies [[`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87)]:
  - @cypress-design/constants-button@1.0.0

## 0.12.9

### Patch Changes

- [#439](https://github.com/cypress-io/cypress-design/pull/439) [`5bddc81`](https://github.com/cypress-io/cypress-design/commit/5bddc8150ae23549c3dca059a79260914323836a) Thanks [@rachelruderman](https://github.com/rachelruderman)! - - Tabs component now requires `aria-controls` prop
  - Tab `id` is now passed through as an `id` attribute on the tab
  - Inactive tabs now have `aria-selected=false`
  - Button component now exports StaticClasses

## 0.12.8

### Patch Changes

- [`04f8d3e`](https://github.com/cypress-io/cypress-design/commit/04f8d3e68b7d222e89897d9ca046f98034ece1a6) Thanks [@elevatebart](https://github.com/elevatebart)! - add bg white to outline-disabled

- Updated dependencies [[`04f8d3e`](https://github.com/cypress-io/cypress-design/commit/04f8d3e68b7d222e89897d9ca046f98034ece1a6)]:
  - @cypress-design/constants-button@0.1.8

## 0.12.7

### Patch Changes

- [`29703c4`](https://github.com/cypress-io/cypress-design/commit/29703c4d4d8fbb4f742bf57fb7577b41174a6590) Thanks [@elevatebart](https://github.com/elevatebart)! - fix height and width of buttons to match the size of non-square buttons

- Updated dependencies [[`29703c4`](https://github.com/cypress-io/cypress-design/commit/29703c4d4d8fbb4f742bf57fb7577b41174a6590)]:
  - @cypress-design/constants-button@0.1.7

## 0.12.6

### Patch Changes

- [#426](https://github.com/cypress-io/cypress-design/pull/426) [`1be8175`](https://github.com/cypress-io/cypress-design/commit/1be81756d9e99f5d498e1f62d0dc76cb492b420b) Thanks [@elevatebart](https://github.com/elevatebart)! - add square-button

- Updated dependencies [[`1be8175`](https://github.com/cypress-io/cypress-design/commit/1be81756d9e99f5d498e1f62d0dc76cb492b420b)]:
  - @cypress-design/constants-button@0.1.6

## 0.12.5

### Patch Changes

- [`c1877d3`](https://github.com/cypress-io/cypress-design/commit/c1877d3cc8795f5b23617f38d82295f60e4e0b61) Thanks [@elevatebart](https://github.com/elevatebart)! - fix disabled state of button
  - add an `outline-disabled` variant
  - make all outline variants get disabled with the `outline-disabled` variant
  - remove hover ring on disabled buttons
- Updated dependencies [[`c1877d3`](https://github.com/cypress-io/cypress-design/commit/c1877d3cc8795f5b23617f38d82295f60e4e0b61)]:
  - @cypress-design/constants-button@0.1.5

## 0.12.4

### Patch Changes

- [#366](https://github.com/cypress-io/cypress-design/pull/366) [`3a48cc3`](https://github.com/cypress-io/cypress-design/commit/3a48cc327666f1a3b067263a24dd13a3ba1f3b1e) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - add min-height to button css classes

- Updated dependencies [[`3a48cc3`](https://github.com/cypress-io/cypress-design/commit/3a48cc327666f1a3b067263a24dd13a3ba1f3b1e)]:
  - @cypress-design/constants-button@0.1.4

## 0.12.3

### Patch Changes

- [`28863db`](https://github.com/cypress-io/cypress-design/commit/28863dbcf9dc6a9215583efce0a185133e377fc0) Thanks [@elevatebart](https://github.com/elevatebart)! - button should have a width by default

- Updated dependencies [[`28863db`](https://github.com/cypress-io/cypress-design/commit/28863dbcf9dc6a9215583efce0a185133e377fc0)]:
  - @cypress-design/constants-button@0.1.3

## 0.12.2

### Patch Changes

- [`070ab43`](https://github.com/cypress-io/cypress-design/commit/070ab43c7de2fa816b31052e887f85411ae02e62) Thanks [@elevatebart](https://github.com/elevatebart)! - add w-fit and restore flex

- Updated dependencies [[`070ab43`](https://github.com/cypress-io/cypress-design/commit/070ab43c7de2fa816b31052e887f85411ae02e62)]:
  - @cypress-design/constants-button@0.1.2

## 0.12.1

### Patch Changes

- [`5153571`](https://github.com/cypress-io/cypress-design/commit/5153571c6cf83960692834d27974d7293303a273) Thanks [@elevatebart](https://github.com/elevatebart)! - use inline-flex instead of flex to avoid superwide links

- Updated dependencies [[`5153571`](https://github.com/cypress-io/cypress-design/commit/5153571c6cf83960692834d27974d7293303a273)]:
  - @cypress-design/constants-button@0.1.1

## 0.12.0

### Minor Changes

- [`ad63746`](https://github.com/cypress-io/cypress-design/commit/ad6374637894f93e5fa5900f442676ccb1f23d06) Thanks [@elevatebart](https://github.com/elevatebart)! - export `ButtonVariants` in buttons (react, vue)

## 0.11.2

### Patch Changes

- [#288](https://github.com/cypress-io/cypress-design/pull/288) [`2c53ea8`](https://github.com/cypress-io/cypress-design/commit/2c53ea8ffa13baaf299bd3168de819166ad071ce) Thanks [@elevatebart](https://github.com/elevatebart)! - fix accessibility

## 0.11.1

### Patch Changes

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

## 0.11.0

### Minor Changes

- [#235](https://github.com/cypress-io/cypress-design/pull/235) [`91ff284`](https://github.com/cypress-io/cypress-design/commit/91ff2840f5e4e5a6e28f581732e452237c367daf) Thanks [@tbiethman](https://github.com/tbiethman)! - adding icons for branch review initiative

## 0.10.3

### Patch Changes

- [#219](https://github.com/cypress-io/cypress-design/pull/219) [`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor some typings so eslint passes without warning

## 0.10.2

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

## 0.10.1

### Patch Changes

- [`63ea78a`](https://github.com/cypress-io/cypress-design/commit/63ea78af2062fd5e3fb8c61fa4bcf85fd95e803b) Thanks [@elevatebart](https://github.com/elevatebart)! - add constants package to dependencies

## 0.10.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports

## 0.9.1

### Patch Changes

- [#179](https://github.com/cypress-io/cypress-design/pull/179) [`bf827c3`](https://github.com/cypress-io/cypress-design/commit/bf827c326bd7f3a5ec6c9328c0f27f593111bcf3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: docs and add border-solid to prevent button from getting debordered

## 0.9.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

## 0.8.2

### Patch Changes

- [#173](https://github.com/cypress-io/cypress-design/pull/173) [`c832f2e`](https://github.com/cypress-io/cypress-design/commit/c832f2ee505895f0e21d56884bf0197ae048981d) Thanks [@elevatebart](https://github.com/elevatebart)! - fix button link hover

## 0.8.1

### Patch Changes

- [#164](https://github.com/cypress-io/cypress-design/pull/164) [`4fd951a`](https://github.com/cypress-io/cypress-design/commit/4fd951a39335900da2508beef9b3565a6f8f9518) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: update active buttons borders

## 0.8.0

### Minor Changes

- [#162](https://github.com/cypress-io/cypress-design/pull/162) [`76d4e60`](https://github.com/cypress-io/cypress-design/commit/76d4e601687d28578cdee0ddc67cd04b286ae2c3) Thanks [@elevatebart](https://github.com/elevatebart)! - add new outline variants: indigo, purple, gray

## 0.7.0

### Minor Changes

- [#151](https://github.com/cypress-io/cypress-design/pull/151) [`8b0e735`](https://github.com/cypress-io/cypress-design/commit/8b0e7356eb64a6b3583d3486dda8ecbb11c34cca) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: use clases compatible with both windi and tailwind

## 0.6.0

### Minor Changes

- [#131](https://github.com/cypress-io/cypress-design/pull/131) [`4ddfa9a`](https://github.com/cypress-io/cypress-design/commit/4ddfa9a1f4d40080064c099d2abab8aa47d955df) Thanks [@elevatebart](https://github.com/elevatebart)! - add type prop to the button component

## 0.5.1

### Patch Changes

- [#99](https://github.com/cypress-io/cypress-design/pull/99) [`3425e66`](https://github.com/cypress-io/cypress-design/commit/3425e662490e898c6baf6b2d70972726297a4cea) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: update defaults for button

## 0.5.0

### Minor Changes

- [#72](https://github.com/cypress-io/cypress-design/pull/72) [`a6d5d4b`](https://github.com/cypress-io/cypress-design/commit/a6d5d4b0fe3ec10c7b4b98bcd28785f3139a6322) Thanks [@elevatebart](https://github.com/elevatebart)! - add href & target props to link buttons

## 0.4.2

### Patch Changes

- [#68](https://github.com/cypress-io/cypress-design/pull/68) [`8c577fb`](https://github.com/cypress-io/cypress-design/commit/8c577fb0c6a0411cf8218dfe78281834df3d6f13) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: publish `.mjs` files for esm intead of `.js`

## 0.4.1

### Patch Changes

- [`7c0d4be`](https://github.com/cypress-io/cypress-design/commit/7c0d4bede2e1c0a126c754e603b2ab8a4e5cbc76) Thanks [@elevatebart](https://github.com/elevatebart)! - Update some props descriptions
  - size should be described as height.
  - The sentence for variants wew mashing together.

## 0.4.0

### Minor Changes

- [#51](https://github.com/cypress-io/cypress-design/pull/51) [`ccd8f9a`](https://github.com/cypress-io/cypress-design/commit/ccd8f9a8feb624c0a52deaa9754c76969f43fc1e) Thanks [@elevatebart](https://github.com/elevatebart)! - in the build asset, add a comment containing all used windicss classes in the component

## 0.3.0

### Minor Changes

- [#44](https://github.com/cypress-io/cypress-design/pull/44) [`2fdaf6b`](https://github.com/cypress-io/cypress-design/commit/2fdaf6be6f81a2a851761258347ed213577c5b26) Thanks [@elevatebart](https://github.com/elevatebart)! - Add missing descriptions of props in button, tooltip, checkbox

## 0.2.1

### Patch Changes

- [#39](https://github.com/cypress-io/cypress-design/pull/39) [`1b383f3`](https://github.com/cypress-io/cypress-design/commit/1b383f3d149948bf2cc062d3baa17d5ce032f07e) Thanks [@elevatebart](https://github.com/elevatebart)! - fix file path of sourcemaps

## 0.2.0

### Minor Changes

- [#35](https://github.com/cypress-io/cypress-design/pull/35) [`f68c0ed`](https://github.com/cypress-io/cypress-design/commit/f68c0ed63022f367e5859a61392539f75c3452b6) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Renamed button types and added a new variant.

* [#38](https://github.com/cypress-io/cypress-design/pull/38) [`ff7a75a`](https://github.com/cypress-io/cypress-design/commit/ff7a75aa44f6452e9041b9ec8e1d9c499106fcf1) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Add new button variants and update disabled styles

## 0.1.0

### Minor Changes

- [#27](https://github.com/cypress-io/cypress-design/pull/27) [`26c351a`](https://github.com/cypress-io/cypress-design/commit/26c351ae8039c977e8765b1db19558dcf7df7c84) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Pass through props of native button

### Patch Changes

- [#22](https://github.com/cypress-io/cypress-design/pull/22) [`10f603d`](https://github.com/cypress-io/cypress-design/commit/10f603db8e808cf3304c2b136115f5677c46a3d6) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: add button component

* [`f9f2c35`](https://github.com/cypress-io/cypress-design/commit/f9f2c3538e14fb95e230ff70c39b31e41d5549ad) Thanks [@elevatebart](https://github.com/elevatebart)! - update default size to match accepted values
