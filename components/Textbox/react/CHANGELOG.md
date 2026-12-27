# @cypress-design/react-textbox

## 1.3.0

### Minor Changes

- [#872](https://github.com/cypress-io/cypress-design/pull/872) [`014693a`](https://github.com/cypress-io/cypress-design/commit/014693a64934b737804d508c9a54d28ba6dbc40e) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add a `suffix` prop for interactive content, such as a clear button or a match count, inside the field border. Buttons in it keep their own clicks and Tab stops and stay out of the input's accessible name, and they're disabled along with the textbox.

  The markup changes for every React Textbox, though its look, props and behavior don't: the wrapper is now a `<div>` instead of a `<label>`, and `labelLeft` / `labelRight` are `<label for>` elements instead of spans. When a side label is set, the input gets an `id` for them to point at (yours, or a generated one). Update any test or style that targets the old `<label>` wrapper.

### Patch Changes

- Updated dependencies [[`014693a`](https://github.com/cypress-io/cypress-design/commit/014693a64934b737804d508c9a54d28ba6dbc40e)]:
  - @cypress-design/constants-textbox@1.0.3

## 1.2.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

- [#851](https://github.com/cypress-io/cypress-design/pull/851) [`dc724d6`](https://github.com/cypress-io/cypress-design/commit/dc724d623f9c22f26b760a05ab47c6d2b5b33a54) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - `@cypress-design/react-textbox` now imports `@cypress-design/constants-textbox` instead of bundling its own copy. Apps that also import `@cypress-design/constants-textbox` directly no longer ship the class constants twice, which saves about 10 KB of minified JavaScript. Apps that only use the Textbox component see no size change. The exports and rendered classes are unchanged.

## 1.2.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

## 1.1.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

- Updated dependencies [[`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41)]:
  - @cypress-design/constants-textbox@1.0.2

## 1.1.0

### Minor Changes

- [#758](https://github.com/cypress-io/cypress-design/pull/758) [`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Export each component’s props type: `AccordionProps`, `AlertProps`, `ButtonProps`, `DocMenuProps` (plus `NavItem`), `ModalProps`, `StatusIconProps`, `TabsProps`, `TagProps`, `TestResultProps`, `TextboxProps` and `TooltipProps`. Each one is derived from the component (`ComponentProps<typeof Tag>`), so it covers everything the component accepts, including the HTML or SVG attributes it passes through. Use it to type a wrapper that forwards its props.

  `Button`, `Icon`, `StatusIcon` and `Textbox` are now also exported by name (`import { Button } from '@cypress-design/react-button'`). Each of these packages already had other named exports, so what `require()` returns is unchanged. The other packages stay default-only at runtime, so their CommonJS `require()` still returns the component.

## 1.0.2

### Patch Changes

- [#728](https://github.com/cypress-io/cypress-design/pull/728) [`7807cfd`](https://github.com/cypress-io/cypress-design/commit/7807cfdba9d330f24f3b4912a9ad41cedf2193cb) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Fix types for consumers using TypeScript's `bundler` module resolution (the default for Vite and most modern setups):

  - `react-logo`, `react-menu`, `react-modal`, `react-testresult`: add the `types` condition to `exports`, so TypeScript finds `dist/index.d.ts` instead of reporting the package as untyped.
  - `vue-spinner`: the `./sfc` subpath now points TypeScript at `dist/Spinner.vue.d.ts`.
  - `vue-docmenu`: `linkComponent` accepts any Vue component (`Component | 'a'`); the previous `DefineComponent | 'a'` type rejected real components.
  - `react-textbox`: `onChange` receives a `ChangeEvent`, so `event.target.value` type-checks.

## 1.0.1

### Patch Changes

- [#642](https://github.com/cypress-io/cypress-design/pull/642) [`ffef070`](https://github.com/cypress-io/cypress-design/commit/ffef07087593351e46ef79238a5f29106b637a59) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding Textbox compenent

- Updated dependencies [[`ffef070`](https://github.com/cypress-io/cypress-design/commit/ffef07087593351e46ef79238a5f29106b637a59)]:
  - @cypress-design/constants-textbox@1.0.1
