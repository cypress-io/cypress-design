# @cypress-design/css

## 2.1.1

### Patch Changes

- [#867](https://github.com/cypress-io/cypress-design/pull/867) [`5357811`](https://github.com/cypress-io/cypress-design/commit/535781196c3e76b6e35e34af42c9958a701297fe) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - `TailwindIconExtractor` now finds an icon color that follows an `{expression}` on the same line, such as `<IconObjectBook size={size} strokeColor="indigo-500" />` or an icon inside `<li key={id}>`. Tailwind didn't generate the class for that color before, so the icon could keep its default color instead.

## 2.1.0

### Minor Changes

- [#850](https://github.com/cypress-io/cypress-design/pull/850) [`f090b96`](https://github.com/cypress-io/cypress-design/commit/f090b967490f2e5ac87b029d074fe72d325f369c) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - `TailwindConfig()` now scans only the `@cypress-design/react-*` and `@cypress-design/constants-*` packages (`dist/*.umd.js`) instead of every sibling `@cypress-design` package. Consumer Tailwind builds read about 58% fewer bytes and emit less CSS, and every class a React component renders is still generated.

  The preset no longer scans `icon-registry`, the deprecated `vue-*` packages, or tooling packages. If you still use a `vue-*` package, add `'./node_modules/@cypress-design/vue-*/dist/*.@(js|css)'` to the files you pass to `TailwindConfig()`.

## 2.0.0

### Major Changes

- [#839](https://github.com/cypress-io/cypress-design/pull/839) [`f9aecdc`](https://github.com/cypress-io/cypress-design/commit/f9aecdc69170d360bf0949856c464e114bade495) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Browser bundlers like Vite can now import `@cypress-design/css` without stubbing `process.env` or `tty`.

  `TailwindConfig` and `TailwindIconExtractor` run only in Node, so they moved to a new `@cypress-design/css/tailwind` entry point. The main entry and `@cypress-design/css/dist/colors` no longer bundle Tailwind's logger (picocolors), which read `tty` and `process.env` on import.

  If you use `TailwindConfig` or `TailwindIconExtractor`, update the import:

  ```diff
  - const { TailwindConfig } = require('@cypress-design/css')
  + const { TailwindConfig } = require('@cypress-design/css/tailwind')
  ```

## 1.3.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.3.0

### Minor Changes

- [#660](https://github.com/cypress-io/cypress-design/pull/660) [`dbc18e5`](https://github.com/cypress-io/cypress-design/commit/dbc18e549ffe10555d9bf52056f703b79b31fcf2) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Add brand font system with Tailwind utilities and CSS custom property tokens.

  **New Tailwind font utilities**

  | Class                | Font                                                  |
  | -------------------- | ----------------------------------------------------- |
  | `font-brand-heading` | Poppins                                               |
  | `font-brand`         | Roboto                                                |
  | `font-brand-mono`    | Roboto Mono                                           |
  | `font-system`        | System sans-serif stack                               |
  | `font-system-mono`   | System monospace stack                                |
  | `font-mono`          | System monospace stack (alias for `font-system-mono`) |

  Load the brand fonts via Google Fonts before using them:

  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Roboto:ital,wght@0,400;0,500;0,700;1,400&family=Roboto+Mono:wght@400;500;600;700&display=swap"
  />
  ```

  **New CSS custom property tokens** (`tokens.css`)

  Font stacks are now published as CSS variables alongside color tokens:

  ```css
  --cy-font-brand-heading: Poppins, sans-serif;
  --cy-font-brand: Roboto, sans-serif;
  --cy-font-brand-mono: 'Roboto Mono', monospace;
  --cy-font-system: ui-sans-serif, system-ui, ...;
  --cy-font-system-mono: ui-monospace, SFMono-Regular, ...;
  --cy-font-mono: ui-monospace, SFMono-Regular, ...;
  ```

  **`font-mono` published alongside `font-system-mono`**

  `font-mono` is a convenience alias for `font-system-mono` — both resolve to the same system monospace stack and are published as `--cy-font-mono` / `--cy-font-system-mono` CSS tokens.

## 1.2.0

### Minor Changes

- [#592](https://github.com/cypress-io/cypress-design/pull/592) [`7224078`](https://github.com/cypress-io/cypress-design/commit/7224078cac991b0bc28e7631270bdc342ea469d3) Thanks [@mabela416](https://github.com/mabela416)! - Add colors.css to be able to use color variables in css/scss files

## 1.1.0

### Minor Changes

- [#550](https://github.com/cypress-io/cypress-design/pull/550) [`1fa306e`](https://github.com/cypress-io/cypress-design/commit/1fa306e7737cb36c82a037158d32926e821227a1) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding color gray-1100

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

## 0.19.2

### Patch Changes

- [`aa8e5a2`](https://github.com/cypress-io/cypress-design/commit/aa8e5a2bac5bec5ffb7ed650c9cc34e1b4b818fa) Thanks [@elevatebart](https://github.com/elevatebart)! - remove double containerplugin

## 0.19.1

### Patch Changes

- [`04c9f71`](https://github.com/cypress-io/cypress-design/commit/04c9f714391166128f189551696bdac7a7d836ff) Thanks [@elevatebart](https://github.com/elevatebart)! - use a proper plugin for hocus

## 0.19.0

### Minor Changes

- [#393](https://github.com/cypress-io/cypress-design/pull/393) [`38fcc2d`](https://github.com/cypress-io/cypress-design/commit/38fcc2d5b20a69b89226aadffdc4f418a3fedb79) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding extended colors: gray25 and gray950

## 0.18.0

### Minor Changes

- [#366](https://github.com/cypress-io/cypress-design/pull/366) [`3a48cc3`](https://github.com/cypress-io/cypress-design/commit/3a48cc327666f1a3b067263a24dd13a3ba1f3b1e) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - add anti-aliasing to all components directly ine the CSS reset

## 0.17.1

### Patch Changes

- [`28863db`](https://github.com/cypress-io/cypress-design/commit/28863dbcf9dc6a9215583efce0a185133e377fc0) Thanks [@elevatebart](https://github.com/elevatebart)! - button should have a width by default

## 0.17.0

### Minor Changes

- [#372](https://github.com/cypress-io/cypress-design/pull/372) [`d4b02af`](https://github.com/cypress-io/cypress-design/commit/d4b02af4d1698946789f1f24e2d7d5fb776ca3bd) Thanks [@elevatebart](https://github.com/elevatebart)! - add support for container queries in tailwind

## 0.16.0

### Minor Changes

- [#321](https://github.com/cypress-io/cypress-design/pull/321) [`1c61ac8`](https://github.com/cypress-io/cypress-design/commit/1c61ac8b242e085c3a6a0c93890110d8b17072fe) Thanks [@emilmilanov](https://github.com/emilmilanov)! - increasing drop-shadow for two increments

## 0.15.1

### Patch Changes

- [`a0194e0`](https://github.com/cypress-io/cypress-design/commit/a0194e0f045059a64bf1b0b378d4b6b8b12d02f2) Thanks [@elevatebart](https://github.com/elevatebart)! - update transition of card

## 0.15.0

### Minor Changes

- [#281](https://github.com/cypress-io/cypress-design/pull/281) [`9ec1a81`](https://github.com/cypress-io/cypress-design/commit/9ec1a81cbe0a136bb8bd74b5af968c41615cefbc) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - add children variant to CSS

## 0.14.0

### Minor Changes

- [#266](https://github.com/cypress-io/cypress-design/pull/266) [`c573e4f`](https://github.com/cypress-io/cypress-design/commit/c573e4ff978f6fd98ef8f9967742b062d81fb07f) Thanks [@elevatebart](https://github.com/elevatebart)! - parse icons with curlies in color

## 0.13.4

### Patch Changes

- [#228](https://github.com/cypress-io/cypress-design/pull/228) [`3c5e87e`](https://github.com/cypress-io/cypress-design/commit/3c5e87e56937be486c10c928170ee7b64eb622c6) Thanks [@elevatebart](https://github.com/elevatebart)! - creation of modal component

## 0.13.3

### Patch Changes

- [#244](https://github.com/cypress-io/cypress-design/pull/244) [`2b8927e`](https://github.com/cypress-io/cypress-design/commit/2b8927e6b6ee395d63a1b12e11c57888ee43940e) Thanks [@elevatebart](https://github.com/elevatebart)! - remove windi loader

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

## 0.13.2

### Patch Changes

- [#219](https://github.com/cypress-io/cypress-design/pull/219) [`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor some typings so eslint passes without warning

## 0.13.1

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

## 0.13.0

### Minor Changes

- [#207](https://github.com/cypress-io/cypress-design/pull/207) [`bc28be1`](https://github.com/cypress-io/cypress-design/commit/bc28be1760cf7183bbfb6d66f5362ad10ce22d34) Thanks [@elevatebart](https://github.com/elevatebart)! - add focus-within to each icon

## 0.12.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports

## 0.11.0

### Minor Changes

- [`aa1368e`](https://github.com/cypress-io/cypress-design/commit/aa1368ef543a71d6a8b7ac94762474c852e8ec96) Thanks [@elevatebart](https://github.com/elevatebart)! - add group-hocus to variants

## 0.10.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

## 0.9.5

### Patch Changes

- [#175](https://github.com/cypress-io/cypress-design/pull/175) [`9d60ce9`](https://github.com/cypress-io/cypress-design/commit/9d60ce9f12498de31771371a631c0b84f43220e5) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: shadow of hover buttons did not have the proper color

## 0.9.4

### Patch Changes

- [#164](https://github.com/cypress-io/cypress-design/pull/164) [`4fd951a`](https://github.com/cypress-io/cypress-design/commit/4fd951a39335900da2508beef9b3565a6f8f9518) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: update active buttons borders

## 0.9.3

### Patch Changes

- [#162](https://github.com/cypress-io/cypress-design/pull/162) [`76d4e60`](https://github.com/cypress-io/cypress-design/commit/76d4e601687d28578cdee0ddc67cd04b286ae2c3) Thanks [@elevatebart](https://github.com/elevatebart)! - add hocus back to tailwind config

## 0.9.2

### Patch Changes

- [`951340c`](https://github.com/cypress-io/cypress-design/commit/951340cf12b066852274c4b2d7e294e7bf3106cb) Thanks [@elevatebart](https://github.com/elevatebart)! - fix tailwind config

## 0.9.1

### Patch Changes

- [#159](https://github.com/cypress-io/cypress-design/pull/159) [`62bcb0d`](https://github.com/cypress-io/cypress-design/commit/62bcb0d6a95bd7cb015ab02d5c09873be84fa294) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: use a real package to resolve css

## 0.9.0

### Minor Changes

- [#156](https://github.com/cypress-io/cypress-design/pull/156) [`d6109ed`](https://github.com/cypress-io/cypress-design/commit/d6109ed5874bdccb3d9d9d3d9805ca4b1aa2895b) Thanks [@elevatebart](https://github.com/elevatebart)! - make css available as a esm

## 0.8.0

### Minor Changes

- [#149](https://github.com/cypress-io/cypress-design/pull/149) [`ead3725`](https://github.com/cypress-io/cypress-design/commit/ead3725ff4ab36abab60e2ea412d36de3e893452) Thanks [@elevatebart](https://github.com/elevatebart)! - add tailwindconfig preset

## 0.7.0

### Minor Changes

- [#74](https://github.com/cypress-io/cypress-design/pull/74) [`6d8b6fd`](https://github.com/cypress-io/cypress-design/commit/6d8b6fd763b0389d748884c35f4ff6dd73724977) Thanks [@elevatebart](https://github.com/elevatebart)! - add all the plugins for details

## 0.6.2

### Patch Changes

- [#66](https://github.com/cypress-io/cypress-design/pull/66) [`cd5ac31`](https://github.com/cypress-io/cypress-design/commit/cd5ac31fe2fac20be16139f0673af3c4338f49bb) Thanks [@elevatebart](https://github.com/elevatebart)! - - Add astro compatibility
  - Fix config merge (lodash is messing up with arrays)

## 0.6.1

### Patch Changes

- [#64](https://github.com/cypress-io/cypress-design/pull/64) [`6f4f64b`](https://github.com/cypress-io/cypress-design/commit/6f4f64be15016f7ff16a6b8221708686f2dca3ca) Thanks [@elevatebart](https://github.com/elevatebart)! - - remove dependency of @cypress-design/css to `dedent`
  - merge the windicss config passed to plugins with the default config

## 0.6.0

### Minor Changes

- [#51](https://github.com/cypress-io/cypress-design/pull/51) [`ccd8f9a`](https://github.com/cypress-io/cypress-design/commit/ccd8f9a8feb624c0a52deaa9754c76969f43fc1e) Thanks [@elevatebart](https://github.com/elevatebart)! - expose a rollup plugin to list all used windi classes at the boootom of the component

### Patch Changes

- [#47](https://github.com/cypress-io/cypress-design/pull/47) [`8994dbf`](https://github.com/cypress-io/cypress-design/commit/8994dbf14ac80a2326d3b5947942e7c1ac2efa9a) Thanks [@elevatebart](https://github.com/elevatebart)! - detect transparent, white, black, and current colors in the purgecss plugin

## 0.5.2

### Patch Changes

- [`e3eb9c7`](https://github.com/cypress-io/cypress-design/commit/e3eb9c7fee2d7a6e0a773e85ed4b73be04d83587) Thanks [@elevatebart](https://github.com/elevatebart)! - downgrade typescript to 4.4 for compat with app

## 0.5.1

### Patch Changes

- [`c339ddd`](https://github.com/cypress-io/cypress-design/commit/c339dddb8347ceccdb497a0c2a4dfa3b52947114) Thanks [@elevatebart](https://github.com/elevatebart)! - take into account kebab-cased attributes in the icons plugin

## 0.5.0

### Minor Changes

- [#41](https://github.com/cypress-io/cypress-design/pull/41) [`4259026`](https://github.com/cypress-io/cypress-design/commit/4259026314464260e89bcd88690c8a60ad2f0459) Thanks [@elevatebart](https://github.com/elevatebart)! - ## New syntaxes to add dynamic icon colors

  ### With a prefix focus/hover

  ```html
  <IconBook
    size="16"
    strokeColor="blue-600"
    hoverStrokeColor="jade-600"
    focusStrokeColor="jade-900"
  />
  ```

  ### With the same prefix acting on a group

  ```html
  <button class="group">
    <IconBook
      size="16"
      strokeColor="blue-600"
      hoverStrokeColor="jade-600"
      focusStrokeColor="jade-900"
      interactiveColorsOnGroup
    />Read
  </button>
  ```

### Patch Changes

- [`4af3ea0`](https://github.com/cypress-io/cypress-design/commit/4af3ea08b8e172d328c11b64764631e85ffe0c07) Thanks [@elevatebart](https://github.com/elevatebart)! - allow for v-bind/calculated icon colors

## 0.4.1

### Patch Changes

- [#20](https://github.com/cypress-io/cypress-design/pull/20) [`14dd0f5`](https://github.com/cypress-io/cypress-design/commit/14dd0f5b8e37882cbf7def1bcf0ce013241e39fb) Thanks [@elevatebart](https://github.com/elevatebart)! - To avoid having every color in the universe in the **safelist**, add the IconExtractor.
  Also, remove the entire safelist from the css plugins windi config.

## 0.4.0

### Minor Changes

- [#23](https://github.com/cypress-io/cypress-design/pull/23) [`977825c`](https://github.com/cypress-io/cypress-design/commit/977825c3bb9c2f10085cd8caa4315a625499b783) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Add CSS shortcut and shadow for Card

### Patch Changes

- [#33](https://github.com/cypress-io/cypress-design/pull/33) [`5f9cf10`](https://github.com/cypress-io/cypress-design/commit/5f9cf10ff4709fcd7d322c2dc5dbc676473b433e) Thanks [@elevatebart](https://github.com/elevatebart)! - add icon-dark-white to safelist

## 0.3.0

### Minor Changes

- [`d19cf7b`](https://github.com/cypress-io/cypress-design/commit/d19cf7b882c35aef7b1ce2d3b7105ae727b1d2ab) Thanks [@elevatebart](https://github.com/elevatebart)! - add boxShadow-dropdown utility class to the css config

## 0.2.0

### Minor Changes

- [#10](https://github.com/cypress-io/cypress-design/pull/10) [`e20eea8`](https://github.com/cypress-io/cypress-design/commit/e20eea84375b7f4bd3a15a80fce3bdbfcb327981) Thanks [@elevatebart](https://github.com/elevatebart)! - - added icons secondary color classes to the safelist
  - added transparent & current icon colors to the safelist
  - rename and update color variables:
    - customColors -> cyColors : contains all the colors of the official Cypress palette
    - cyColors -> semanticColors : contains semanticly meaningful colors. Examples: warning, success, error, etc.

### Patch Changes

- [#11](https://github.com/cypress-io/cypress-design/pull/11) [`b4f81f0`](https://github.com/cypress-io/cypress-design/commit/b4f81f065ddb523731ed60f43e3d20b71090a783) Thanks [@mapsandapps](https://github.com/mapsandapps)! - **chore**: Remove yellow - no longer in figma

## 0.1.1

### Patch Changes

- [`1ecd63e`](https://github.com/cypress-io/cypress-design/commit/1ecd63e19bdb0b7cc00d7ddc25c632d98cad795b) Thanks [@elevatebart](https://github.com/elevatebart)! - Fix types for typescript 4.6.4 compatibility

## 0.1.0

### Minor Changes

- [#7](https://github.com/cypress-io/cypress-design/pull/7) [`04ae342`](https://github.com/cypress-io/cypress-design/commit/04ae342db01cf9db0eb6a3a99f8c0539d31ede04) Thanks [@elevatebart](https://github.com/elevatebart)! - Initial release of CSS:

  Initial release of the following components

  - Checkbox
