# @cypress-design/react-spinner

## 1.2.0

### Minor Changes

- [#865](https://github.com/cypress-io/cypress-design/pull/865) [`3b86e17`](https://github.com/cypress-io/cypress-design/commit/3b86e17943bd43c4a9400a8b4273905c190b435c) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Screen readers now announce the spinner. It renders a visually hidden "Loading" in a `role="status"` element next to the SVG, and the new `label` prop changes that text. The SVG's size and animation are unchanged.

  The spinner now renders two sibling elements instead of one: the SVG, then the hidden status `<span>`. The span is absolutely positioned and takes no space, but it counts as a child, so selectors such as `:last-child` or `:only-child` and tests that count children can stop matching the SVG. Target the `svg` instead. With `label={null}` the spinner renders the SVG alone, as before.

  Because the label is real DOM text, it joins the accessible name and text content of whatever contains the spinner. If you render a spinner inside a button, link or other element with its own name, pass `label={null}` so its name doesn't gain "Loading".

## 1.1.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

## 1.1.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

## 1.0.3

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.0.2

### Patch Changes

- [#454](https://github.com/cypress-io/cypress-design/pull/454) [`48a3f6c`](https://github.com/cypress-io/cypress-design/commit/48a3f6cc5957844de2a5164137a8cedc31abe673) Thanks [@elevatebart](https://github.com/elevatebart)! - make sure the constant packages roll up in the react components for tailwind class detection

## 1.0.1

### Patch Changes

- [#450](https://github.com/cypress-io/cypress-design/pull/450) [`927097f`](https://github.com/cypress-io/cypress-design/commit/927097f409235ac78c98b281c4d9b2ec70dfe01d) Thanks [@elevatebart](https://github.com/elevatebart)! - optim: do not package dependencies

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

### Patch Changes

- Updated dependencies [[`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87)]:
  - @cypress-design/constants-spinner@1.0.0

## 0.5.3

### Patch Changes

- [#279](https://github.com/cypress-io/cypress-design/pull/279) [`433f93c`](https://github.com/cypress-io/cypress-design/commit/433f93cfcc643eed4268a0559e892c0bd9bfd280) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: add spinner dark variant

- Updated dependencies [[`433f93c`](https://github.com/cypress-io/cypress-design/commit/433f93cfcc643eed4268a0559e892c0bd9bfd280)]:
  - @cypress-design/constants-spinner@0.0.2

## 0.5.2

### Patch Changes

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

## 0.5.1

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

## 0.5.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports

## 0.4.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

## 0.3.0

### Minor Changes

- [#156](https://github.com/cypress-io/cypress-design/pull/156) [`d6109ed`](https://github.com/cypress-io/cypress-design/commit/d6109ed5874bdccb3d9d9d3d9805ca4b1aa2895b) Thanks [@elevatebart](https://github.com/elevatebart)! - make css available as a esm

## 0.2.0

### Minor Changes

- [#151](https://github.com/cypress-io/cypress-design/pull/151) [`8b0e735`](https://github.com/cypress-io/cypress-design/commit/8b0e7356eb64a6b3583d3486dda8ecbb11c34cca) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: use clases compatible with both windi and tailwind

## 0.1.1

### Patch Changes

- [#68](https://github.com/cypress-io/cypress-design/pull/68) [`8c577fb`](https://github.com/cypress-io/cypress-design/commit/8c577fb0c6a0411cf8218dfe78281834df3d6f13) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: publish `.mjs` files for esm intead of `.js`

## 0.1.0

### Minor Changes

- [#51](https://github.com/cypress-io/cypress-design/pull/51) [`ccd8f9a`](https://github.com/cypress-io/cypress-design/commit/ccd8f9a8feb624c0a52deaa9754c76969f43fc1e) Thanks [@elevatebart](https://github.com/elevatebart)! - in the build asset, add a comment containing all used windicss classes in the component

## 0.0.2

### Patch Changes

- [#39](https://github.com/cypress-io/cypress-design/pull/39) [`1b383f3`](https://github.com/cypress-io/cypress-design/commit/1b383f3d149948bf2cc062d3baa17d5ce032f07e) Thanks [@elevatebart](https://github.com/elevatebart)! - fix file path of sourcemaps

## 0.0.1

### Patch Changes

- [#15](https://github.com/cypress-io/cypress-design/pull/15) [`9dd20f3`](https://github.com/cypress-io/cypress-design/commit/9dd20f325e7332f8c9c6c1d2fefda76d2a7b8c27) Thanks [@elevatebart](https://github.com/elevatebart)! - creation of the packages
