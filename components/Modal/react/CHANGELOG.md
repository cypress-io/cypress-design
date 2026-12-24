# @cypress-design/react-modal

## 1.7.2

### Patch Changes

- [#869](https://github.com/cypress-io/cypress-design/pull/869) [`dcb8542`](https://github.com/cypress-io/cypress-design/commit/dcb854204d3040db10273532c71dccc6f6b96ecf) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - This component’s icons now get their colors in your Tailwind build. The published package lists the classes Tailwind should generate, and that list was missing its icon colors, so an icon could keep its default color unless your own code happened to use the same one.

## 1.7.1

### Patch Changes

- [#862](https://github.com/cypress-io/cypress-design/pull/862) [`996c497`](https://github.com/cypress-io/cypress-design/commit/996c497f6b88d82184af613fe3eddbafeb31c5c8) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Modal: a click on content drawn outside the dialog's box, such as a tooltip that overflows the dialog, no longer counts as a backdrop click and doesn't close the modal.

- Updated dependencies [[`b3c307d`](https://github.com/cypress-io/cypress-design/commit/b3c307ddce866b09ce232acb7de3da92fdc90c3b)]:
  - @cypress-design/react-icon@3.10.0

## 1.7.0

### Minor Changes

- [#858](https://github.com/cypress-io/cypress-design/pull/858) [`136a922`](https://github.com/cypress-io/cypress-design/commit/136a922156d7f6e79ce45eff4cdb468f321829b7) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Modal is easier to use with a keyboard and a screen reader:

  - Closing the modal returns focus to the element that opened it, including an SVG icon button.
  - The dialog is named after its title through `aria-labelledby`, and `title` accepts any `ReactNode`.
  - A new `aria-label` prop names a modal without a title, and overrides the title as the dialog's name when both are set. An `aria-label` of only spaces is ignored.
  - `autoFocus` now works inside the modal.
  - A closed modal no longer scrolls the page when its parent re-renders or unmounts it.
  - Opening one modal from another keeps the page scroll locked until the last one closes.
  - A modal rendered inside another no longer closes its parent when you click inside it or press Escape.
  - A modal opened from inside another returns focus inside that modal when the button that opened it is gone.
  - With `closeOnEscape={false}`, a repeated Escape no longer closes the modal after the focused element inside it is removed, such as a Save button replaced by a spinner.

### Patch Changes

- Updated dependencies [[`0c9d0b8`](https://github.com/cypress-io/cypress-design/commit/0c9d0b88d36def738461334a817e44a0d9993a91)]:
  - @cypress-design/react-icon@3.9.0

## 1.6.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

- Updated dependencies []:
  - @cypress-design/react-icon@3.8.1

## 1.6.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

### Patch Changes

- Updated dependencies [[`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a)]:
  - @cypress-design/react-icon@3.8.0

## 1.5.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.5.0

### Minor Changes

- [#816](https://github.com/cypress-io/cypress-design/pull/816) [`492fca9`](https://github.com/cypress-io/cypress-design/commit/492fca9f2afc4269c0d391c834dd75a8bf65288b) Thanks [@rftl](https://github.com/rftl)! - Modal: add `size` (`sm` 480px, `md` 592px, `lg` 720px, `xl` 840px), a footer (React `footer` prop, Vue `footer` slot), `titleBoxClassName`, `contentClassName` and `footerClassName`, and `closeOnBackdropClick` / `closeOnEscape` (both default to `true`; the close button always closes the modal). Classes passed to the modal now override its defaults through `tailwind-merge`, including the root `className` in React and `class` in Vue.

  The modal now renders the same in apps that disable Tailwind's preflight: it removes the browser's dialog padding and border and the close button's background and border, and draws the header divider, which was missing there.

  The close button shows a focus ring when reached from the keyboard. A modal opened from the keyboard shows it straight away, since the close button receives focus.

## 1.4.0

### Minor Changes

- [#758](https://github.com/cypress-io/cypress-design/pull/758) [`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Export each component’s props type: `AccordionProps`, `AlertProps`, `ButtonProps`, `DocMenuProps` (plus `NavItem`), `ModalProps`, `StatusIconProps`, `TabsProps`, `TagProps`, `TestResultProps`, `TextboxProps` and `TooltipProps`. Each one is derived from the component (`ComponentProps<typeof Tag>`), so it covers everything the component accepts, including the HTML or SVG attributes it passes through. Use it to type a wrapper that forwards its props.

  `Button`, `Icon`, `StatusIcon` and `Textbox` are now also exported by name (`import { Button } from '@cypress-design/react-button'`). Each of these packages already had other named exports, so what `require()` returns is unchanged. The other packages stay default-only at runtime, so their CommonJS `require()` still returns the component.

### Patch Changes

- Updated dependencies [[`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3)]:
  - @cypress-design/react-icon@3.4.0

## 1.3.0

### Minor Changes

- [#730](https://github.com/cypress-io/cypress-design/pull/730) [`218898a`](https://github.com/cypress-io/cypress-design/commit/218898a2137faf409b7bed8190ffae646264e26f) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Modal: Escape now closes through the component's normal close path. Before, the native `<dialog>` closed but the component stayed open and the page stayed scroll-locked. Vue emits `update:show(false)` and `close`; React calls `onClose`.

  Add a `helpLinkLabel` prop (default `"Need help"`) to both frameworks. The help link now opens in a new tab with `rel="noopener noreferrer"` in both (React used to open it in the same tab).

  Vue: add a `closeIcon` slot that replaces the default close icon, matching React's `closeIcon` prop. A `class` on `<Modal>` lands on the `<dialog>`, matching React's `className`.

### Patch Changes

- [#728](https://github.com/cypress-io/cypress-design/pull/728) [`7807cfd`](https://github.com/cypress-io/cypress-design/commit/7807cfdba9d330f24f3b4912a9ad41cedf2193cb) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Fix types for consumers using TypeScript's `bundler` module resolution (the default for Vite and most modern setups):

  - `react-logo`, `react-menu`, `react-modal`, `react-testresult`: add the `types` condition to `exports`, so TypeScript finds `dist/index.d.ts` instead of reporting the package as untyped.
  - `vue-spinner`: the `./sfc` subpath now points TypeScript at `dist/Spinner.vue.d.ts`.
  - `vue-docmenu`: `linkComponent` accepts any Vue component (`Component | 'a'`); the previous `DefineComponent | 'a'` type rejected real components.
  - `react-textbox`: `onChange` receives a `ChangeEvent`, so `event.target.value` type-checks.

## 1.2.0

### Minor Changes

- [#733](https://github.com/cypress-io/cypress-design/pull/733) [`5e916fb`](https://github.com/cypress-io/cypress-design/commit/5e916fbe2b83d1503ed80820a85a8705bdcaeef1) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Depend on `@cypress-design/vue-icon` and `@cypress-design/react-icon` 3.x. These packages were last published against icon 1.x, so installs stayed on 1.x and missed the 3.x fixes, including tree-shakable named icon imports. None of the icons these components use were renamed or removed in 2.0 or 3.0, so there are no API changes. `@cypress-design/vue-modal` now also lists `@cypress-design/vue-icon` as a dependency instead of a devDependency, since its build imports it at runtime.

## 1.1.0

### Minor Changes

- [#649](https://github.com/cypress-io/cypress-design/pull/649) [`9a3f284`](https://github.com/cypress-io/cypress-design/commit/9a3f2841da0a2b7f9ac0804f3895f6d19ef3ba49) Thanks [@mabela416](https://github.com/mabela416)! - Add className and closeIcon properties to React Modal component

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
  - @cypress-design/react-icon@1.0.0
  - @cypress-design/constants-modal@1.0.0

## 0.3.0

### Minor Changes

- [#351](https://github.com/cypress-io/cypress-design/pull/351) [`98322c8`](https://github.com/cypress-io/cypress-design/commit/98322c8ca62a62f3462457704a0d3a06beb84be2) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: build dialog using dialog html

### Patch Changes

- Updated dependencies [[`98322c8`](https://github.com/cypress-io/cypress-design/commit/98322c8ca62a62f3462457704a0d3a06beb84be2)]:
  - @cypress-design/constants-modal@0.3.0

## 0.2.1

### Patch Changes

- [#288](https://github.com/cypress-io/cypress-design/pull/288) [`2c53ea8`](https://github.com/cypress-io/cypress-design/commit/2c53ea8ffa13baaf299bd3168de819166ad071ce) Thanks [@elevatebart](https://github.com/elevatebart)! - fix accessibility

## 0.2.0

### Minor Changes

- [#281](https://github.com/cypress-io/cypress-design/pull/281) [`9ec1a81`](https://github.com/cypress-io/cypress-design/commit/9ec1a81cbe0a136bb8bd74b5af968c41615cefbc) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - update visuals of a modal

### Patch Changes

- Updated dependencies [[`e390827`](https://github.com/cypress-io/cypress-design/commit/e3908270ece513886c64cebcb78cebe0cd0d8c3d), [`9ec1a81`](https://github.com/cypress-io/cypress-design/commit/9ec1a81cbe0a136bb8bd74b5af968c41615cefbc)]:
  - @cypress-design/react-icon@0.23.0
  - @cypress-design/constants-modal@0.2.0

## 0.1.0

### Minor Changes

- [#270](https://github.com/cypress-io/cypress-design/pull/270) [`2200d4f`](https://github.com/cypress-io/cypress-design/commit/2200d4fcca11f40509051e942b0eea22e5ec38b1) Thanks [@elevatebart](https://github.com/elevatebart)! - add fullscreen prop to modal

### Patch Changes

- Updated dependencies [[`2200d4f`](https://github.com/cypress-io/cypress-design/commit/2200d4fcca11f40509051e942b0eea22e5ec38b1)]:
  - @cypress-design/constants-modal@0.1.0

## 0.0.3

### Patch Changes

- [#265](https://github.com/cypress-io/cypress-design/pull/265) [`a69b7ee`](https://github.com/cypress-io/cypress-design/commit/a69b7ee3e7ca0900362b463f9925ba6ff6f4332f) Thanks [@elevatebart](https://github.com/elevatebart)! - avoid creating empty divs

## 0.0.2

### Patch Changes

- [#228](https://github.com/cypress-io/cypress-design/pull/228) [`3c5e87e`](https://github.com/cypress-io/cypress-design/commit/3c5e87e56937be486c10c928170ee7b64eb622c6) Thanks [@elevatebart](https://github.com/elevatebart)! - creation of modal component

- Updated dependencies [[`3c5e87e`](https://github.com/cypress-io/cypress-design/commit/3c5e87e56937be486c10c928170ee7b64eb622c6)]:
  - @cypress-design/constants-modal@0.0.2
