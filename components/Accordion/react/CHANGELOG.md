# @cypress-design/react-accordion

## 1.6.2

### Patch Changes

- [#877](https://github.com/cypress-io/cypress-design/pull/877) [`0df2fe4`](https://github.com/cypress-io/cypress-design/commit/0df2fe4a305a6c910b1dc082af862cbee0025051) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Clicking a React Accordion's header now animates it open and closed. Its click handler used to stop the click before the animation could see it, so the body snapped open and shut. Changing the `open` prop still switches without animating.

  Header clicks now bubble like any other click, so analytics, click-outside handlers, and an `onClick` on the Accordion all see them. If you worked around the missing animation with your own `DetailsAnimation` or toggle, in `onClickSummary` or another click listener, remove it so a click doesn't toggle twice.

- Updated dependencies [[`0df2fe4`](https://github.com/cypress-io/cypress-design/commit/0df2fe4a305a6c910b1dc082af862cbee0025051)]:
  - @cypress-design/details-animation@1.1.0

## 1.6.1

### Patch Changes

- [#869](https://github.com/cypress-io/cypress-design/pull/869) [`dcb8542`](https://github.com/cypress-io/cypress-design/commit/dcb854204d3040db10273532c71dccc6f6b96ecf) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - This component’s icons now get their colors in your Tailwind build. The published package lists the classes Tailwind should generate, and that list was missing its icon colors, so an icon could keep its default color unless your own code happened to use the same one.

## 1.6.0

### Minor Changes

- [#861](https://github.com/cypress-io/cypress-design/pull/861) [`9b1a8fb`](https://github.com/cypress-io/cypress-design/commit/9b1a8fbaf1b6051163ba00444d21a6d993a151fd) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add a `lazy` prop to Accordion. With `lazy`, the body isn't rendered until the accordion first opens, and it stays mounted after it closes, so a closed section with expensive content costs nothing until someone opens it. Without `lazy`, the body still renders while the accordion is closed, as before.

### Patch Changes

- Updated dependencies [[`b3c307d`](https://github.com/cypress-io/cypress-design/commit/b3c307ddce866b09ce232acb7de3da92fdc90c3b)]:
  - @cypress-design/react-icon@3.10.0

## 1.5.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

- Updated dependencies []:
  - @cypress-design/react-icon@3.8.1

## 1.5.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

### Patch Changes

- Updated dependencies [[`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a)]:
  - @cypress-design/react-icon@3.8.0

## 1.4.0

### Minor Changes

- [#823](https://github.com/cypress-io/cypress-design/pull/823) [`8998673`](https://github.com/cypress-io/cypress-design/commit/8998673767fc3400e501c2c430d183ba389c6aa9) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add a `summaryAttributes` prop to Accordion that passes attributes such as `data-cy` or `aria-*` to the `<summary>` header element.

## 1.3.0

### Minor Changes

- [#758](https://github.com/cypress-io/cypress-design/pull/758) [`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Export each component’s props type: `AccordionProps`, `AlertProps`, `ButtonProps`, `DocMenuProps` (plus `NavItem`), `ModalProps`, `StatusIconProps`, `TabsProps`, `TagProps`, `TestResultProps`, `TextboxProps` and `TooltipProps`. Each one is derived from the component (`ComponentProps<typeof Tag>`), so it covers everything the component accepts, including the HTML or SVG attributes it passes through. Use it to type a wrapper that forwards its props.

  `Button`, `Icon`, `StatusIcon` and `Textbox` are now also exported by name (`import { Button } from '@cypress-design/react-button'`). Each of these packages already had other named exports, so what `require()` returns is unchanged. The other packages stay default-only at runtime, so their CommonJS `require()` still returns the component.

### Patch Changes

- Updated dependencies [[`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3)]:
  - @cypress-design/react-icon@3.4.0

## 1.2.0

### Minor Changes

- [#733](https://github.com/cypress-io/cypress-design/pull/733) [`5e916fb`](https://github.com/cypress-io/cypress-design/commit/5e916fbe2b83d1503ed80820a85a8705bdcaeef1) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Depend on `@cypress-design/vue-icon` and `@cypress-design/react-icon` 3.x. These packages were last published against icon 1.x, so installs stayed on 1.x and missed the 3.x fixes, including tree-shakable named icon imports. None of the icons these components use were renamed or removed in 2.0 or 3.0, so there are no API changes. `@cypress-design/vue-modal` now also lists `@cypress-design/vue-icon` as a dependency instead of a devDependency, since its build imports it at runtime.

## 1.1.0

### Minor Changes

- [#518](https://github.com/cypress-io/cypress-design/pull/518) [`bb8ccd1`](https://github.com/cypress-io/cypress-design/commit/bb8ccd1cbe77d9055aa88dee1814e13e84ed2652) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - Add `open`, `onClickSummary`, and ` onToggle` props and add `toggle` and `click` event listeners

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
  - @cypress-design/constants-accordion@1.0.0
  - @cypress-design/react-icon@1.0.0
  - @cypress-design/details-animation@1.0.0

## 0.4.4

### Patch Changes

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

- Updated dependencies [[`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171)]:
  - @cypress-design/react-icon@0.22.1

## 0.4.3

### Patch Changes

- [`4917933`](https://github.com/cypress-io/cypress-design/commit/4917933c82078090c7c29e94a090737e0427821d) Thanks [@elevatebart](https://github.com/elevatebart)! - make accordion compatible with tw

## 0.4.2

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

- Updated dependencies [[`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3)]:
  - @cypress-design/react-icon@0.21.1

## 0.4.1

### Patch Changes

- [`63ea78a`](https://github.com/cypress-io/cypress-design/commit/63ea78af2062fd5e3fb8c61fa4bcf85fd95e803b) Thanks [@elevatebart](https://github.com/elevatebart)! - add constants package to dependencies

## 0.4.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports

### Patch Changes

- Updated dependencies [[`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0)]:
  - @cypress-design/react-icon@0.20.0

## 0.3.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

### Patch Changes

- Updated dependencies [[`18399c7`](https://github.com/cypress-io/cypress-design/commit/18399c72a52288c67af0935384430d4e4cd24251), [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650)]:
  - @cypress-design/react-icon@0.19.0
  - @cypress-design/details-animation@0.1.0

## 0.2.1

### Patch Changes

- [`c798320`](https://github.com/cypress-io/cypress-design/commit/c798320236ec41a43eb74be80f407781e980aaf0) Thanks [@elevatebart](https://github.com/elevatebart)! - fix the aria-role of accordion separator

## 0.2.0

### Minor Changes

- [#151](https://github.com/cypress-io/cypress-design/pull/151) [`8b0e735`](https://github.com/cypress-io/cypress-design/commit/8b0e7356eb64a6b3583d3486dda8ecbb11c34cca) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: use clases compatible with both windi and tailwind

### Patch Changes

- Updated dependencies [[`106b61a`](https://github.com/cypress-io/cypress-design/commit/106b61a97888f956a4c9d235fde5efb4243e1445), [`7b4f416`](https://github.com/cypress-io/cypress-design/commit/7b4f4162a0d150aa8cab7ec239faebb58c39464d)]:
  - @cypress-design/react-icon@0.17.0

## 0.1.7

### Patch Changes

- [`ff54d5c`](https://github.com/cypress-io/cypress-design/commit/ff54d5c098bec93083b9c2ecc84439a0d3878f56) Thanks [@elevatebart](https://github.com/elevatebart)! - fix hr into span

## 0.1.6

### Patch Changes

- [`34a646b`](https://github.com/cypress-io/cypress-design/commit/34a646bbb5ae613d3ede0f63ac62c8a6bf31dd82) Thanks [@elevatebart](https://github.com/elevatebart)! - replace div with spans inside summary for html5 validation

## 0.1.5

### Patch Changes

- [`e590bdc`](https://github.com/cypress-io/cypress-design/commit/e590bdc4a1f076e00fd1c5d41c461880fbff53d1) Thanks [@elevatebart](https://github.com/elevatebart)! - ci: add changeset

## 0.1.4

### Patch Changes

- [`7840495`](https://github.com/cypress-io/cypress-design/commit/78404955f8fe1f644a53fe087a9cfa02e7088fce) Thanks [@elevatebart](https://github.com/elevatebart)! - restore the original height of the block

## 0.1.3

### Patch Changes

- [`6cece49`](https://github.com/cypress-io/cypress-design/commit/6cece49fc60db7046df81a3f77e9a696326e55a9) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: adapt accordion to safari 14

## 0.1.2

### Patch Changes

- [`68718d5`](https://github.com/cypress-io/cypress-design/commit/68718d5b75ac8affec83d3af3c849c8288282aa3) Thanks [@elevatebart](https://github.com/elevatebart)! - add flex-nowrap to accomodate safari 14 (on percy)

## 0.1.1

### Patch Changes

- [#133](https://github.com/cypress-io/cypress-design/pull/133) [`73250a9`](https://github.com/cypress-io/cypress-design/commit/73250a9d65a890e4be74009978214f49c64e9fce) Thanks [@elevatebart](https://github.com/elevatebart)! - remove duplicate classes on the summary

## 0.1.0

### Minor Changes

- [#74](https://github.com/cypress-io/cypress-design/pull/74) [`6d8b6fd`](https://github.com/cypress-io/cypress-design/commit/6d8b6fd763b0389d748884c35f4ff6dd73724977) Thanks [@elevatebart](https://github.com/elevatebart)! - create the first version of accordion

### Patch Changes

- Updated dependencies [[`6d8b6fd`](https://github.com/cypress-io/cypress-design/commit/6d8b6fd763b0389d748884c35f4ff6dd73724977)]:
  - @cypress-design/details-animation@0.0.1
