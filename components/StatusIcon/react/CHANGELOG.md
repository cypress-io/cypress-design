# @cypress-design/react-statusicon

## 1.2.2

### Patch Changes

- [#859](https://github.com/cypress-io/cypress-design/pull/859) [`0c9d0b8`](https://github.com/cypress-io/cypress-design/commit/0c9d0b88d36def738461334a817e44a0d9993a91) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Mounting or unmounting a running or failing status icon no longer restyles the whole page. The icons share one stylesheet per document or shadow root, added the first time an animated icon renders.

- Updated dependencies [[`0c9d0b8`](https://github.com/cypress-io/cypress-design/commit/0c9d0b88d36def738461334a817e44a0d9993a91), [`0c9d0b8`](https://github.com/cypress-io/cypress-design/commit/0c9d0b88d36def738461334a817e44a0d9993a91)]:
  - @cypress-design/icon-registry@3.9.0
  - @cypress-design/react-icon@3.9.0

## 1.2.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

- Updated dependencies [[`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55)]:
  - @cypress-design/icon-registry@3.8.1
  - @cypress-design/react-icon@3.8.1

## 1.2.0

### Minor Changes

- [#852](https://github.com/cypress-io/cypress-design/pull/852) [`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - React packages now declare `react` as a peer dependency, and `react-dom` too in the packages that render through a portal (`react-modal`, `react-tooltip`, `react-runresults`, `react-spec-results`). Your app always provides the one copy of React that every component uses, instead of relying on how your package manager hoists it. Yarn Plug'n'Play no longer warns about unmet React peers, and apps that set `pnpFallbackMode: none` can now load the components: before, Yarn refused because the packages imported React without declaring it.

  The peer range is `^18.0.0 || ^19.0.0`. Components use APIs added in React 18, like `useId`, so apps on React 17 or earlier now see the mismatch when they install instead of as a runtime error.

### Patch Changes

- Updated dependencies [[`cb10545`](https://github.com/cypress-io/cypress-design/commit/cb105457ac8e398deddf16998a108dc6f7f47e7a)]:
  - @cypress-design/react-icon@3.8.0
  - @cypress-design/icon-registry@3.8.0

## 1.1.2

### Patch Changes

- [#853](https://github.com/cypress-io/cypress-design/pull/853) [`af7065a`](https://github.com/cypress-io/cypress-design/commit/af7065a3b119906f2fe30c54d96dbc8527b7c72d) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - The `running` and `failing` status icons now animate with a CSS transform instead of SMIL `<animate>`, so the browser runs the animation off the main thread rather than restyling and repainting the page every frame. The animation stops under `prefers-reduced-motion: reduce`. The CSS travels inside each icon's SVG, so pages that don't load the design system's CSS get it too. The icons look and spin the same, and their color props work as before.

- Updated dependencies [[`af7065a`](https://github.com/cypress-io/cypress-design/commit/af7065a3b119906f2fe30c54d96dbc8527b7c72d)]:
  - @cypress-design/icon-registry@3.7.1
  - @cypress-design/react-icon@3.7.1

## 1.1.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.1.0

### Minor Changes

- [#758](https://github.com/cypress-io/cypress-design/pull/758) [`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Export each component’s props type: `AccordionProps`, `AlertProps`, `ButtonProps`, `DocMenuProps` (plus `NavItem`), `ModalProps`, `StatusIconProps`, `TabsProps`, `TagProps`, `TestResultProps`, `TextboxProps` and `TooltipProps`. Each one is derived from the component (`ComponentProps<typeof Tag>`), so it covers everything the component accepts, including the HTML or SVG attributes it passes through. Use it to type a wrapper that forwards its props.

  `Button`, `Icon`, `StatusIcon` and `Textbox` are now also exported by name (`import { Button } from '@cypress-design/react-button'`). Each of these packages already had other named exports, so what `require()` returns is unchanged. The other packages stay default-only at runtime, so their CommonJS `require()` still returns the component.

### Patch Changes

- Updated dependencies [[`9c9f95a`](https://github.com/cypress-io/cypress-design/commit/9c9f95aebfffdce9f408cfcd13104cacd08fb1b3)]:
  - @cypress-design/react-icon@3.4.0
  - @cypress-design/icon-registry@3.4.0

## 1.0.6

### Patch Changes

- [#735](https://github.com/cypress-io/cypress-design/pull/735) [`cf29612`](https://github.com/cypress-io/cypress-design/commit/cf296129df3dca8d73a8691e79ca6c25fa5aa05f) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - List `@cypress-design/icon-registry` in `dependencies`. The build keeps it external, so the published bundle imports it at runtime, and it previously resolved only because the icon packages install it too.

## 1.0.5

### Patch Changes

- [#719](https://github.com/cypress-io/cypress-design/pull/719) [`f9ee6ab`](https://github.com/cypress-io/cypress-design/commit/f9ee6abd21606fc192bc48a231f055deec94451a) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Fix the errored/timedOut/overLimit/noTests status icon's circle radius reaching all the way to the SVG's edge (0–16, no margin) instead of matching every other status icon's inset circle (radius 5–7, a 1px margin from the edge).

- Updated dependencies []:
  - @cypress-design/react-icon@3.3.1

## 1.0.4

### Patch Changes

- Updated dependencies [[`7a8dedb`](https://github.com/cypress-io/cypress-design/commit/7a8dedbb34f5f680d935cd2939c15b4783a27d3f), [`6ad912b`](https://github.com/cypress-io/cypress-design/commit/6ad912ba9800292f3b47c5c0a46b8ea2a2a30859)]:
  - @cypress-design/react-icon@3.0.0

## 1.0.3

### Patch Changes

- Updated dependencies [[`7f0c84a`](https://github.com/cypress-io/cypress-design/commit/7f0c84acb31d231a09ead4969da3c5aea286c385)]:
  - @cypress-design/react-icon@2.0.0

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
  - @cypress-design/constants-statusicon@1.0.0

## 0.4.24

### Patch Changes

- Updated dependencies [[`4044a11`](https://github.com/cypress-io/cypress-design/commit/4044a116b67703f3ae1d1960a9d3572a9e3a130e)]:
  - @cypress-design/react-icon@0.39.0

## 0.4.23

### Patch Changes

- Updated dependencies [[`85301f4`](https://github.com/cypress-io/cypress-design/commit/85301f479e547528164bfd002247a2bfeee82a62)]:
  - @cypress-design/react-icon@0.38.0

## 0.4.22

### Patch Changes

- Updated dependencies [[`784a8b4`](https://github.com/cypress-io/cypress-design/commit/784a8b46d9376c96c1944b7ae11802f0151eb64a)]:
  - @cypress-design/react-icon@0.37.0

## 0.4.21

### Patch Changes

- Updated dependencies [[`497ed31`](https://github.com/cypress-io/cypress-design/commit/497ed31f561ba2240470cbfad9895a9bac229b00)]:
  - @cypress-design/react-icon@0.36.0

## 0.4.20

### Patch Changes

- Updated dependencies [[`6f2ae04`](https://github.com/cypress-io/cypress-design/commit/6f2ae04a7202e13deabf0bf981f035ed03f3616e)]:
  - @cypress-design/react-icon@0.35.0

## 0.4.19

### Patch Changes

- Updated dependencies [[`20529b7`](https://github.com/cypress-io/cypress-design/commit/20529b7bc5f96006ce5b8ecde5e740420f0c2fac)]:
  - @cypress-design/react-icon@0.34.0

## 0.4.18

### Patch Changes

- Updated dependencies [[`38fcc2d`](https://github.com/cypress-io/cypress-design/commit/38fcc2d5b20a69b89226aadffdc4f418a3fedb79)]:
  - @cypress-design/react-icon@0.33.0

## 0.4.17

### Patch Changes

- Updated dependencies [[`7f9ebbb`](https://github.com/cypress-io/cypress-design/commit/7f9ebbb83744d4109498f921f7de5539ccc3b479), [`2f984a0`](https://github.com/cypress-io/cypress-design/commit/2f984a02807f344a878ac65ac9fab62bc0c9442d)]:
  - @cypress-design/react-icon@0.32.0

## 0.4.16

### Patch Changes

- Updated dependencies [[`04bd296`](https://github.com/cypress-io/cypress-design/commit/04bd296f515ad300450deb2f838dc3ac6bae26f7)]:
  - @cypress-design/react-icon@0.31.0

## 0.4.15

### Patch Changes

- Updated dependencies [[`17ce6d9`](https://github.com/cypress-io/cypress-design/commit/17ce6d9421ea37235058e5ca26b4e244d5d5b335)]:
  - @cypress-design/react-icon@0.30.0

## 0.4.14

### Patch Changes

- Updated dependencies [[`24d343f`](https://github.com/cypress-io/cypress-design/commit/24d343f8c7c4acce6192b357df16c639ec316a44)]:
  - @cypress-design/react-icon@0.29.0

## 0.4.13

### Patch Changes

- Updated dependencies [[`a182e57`](https://github.com/cypress-io/cypress-design/commit/a182e57e1da4e33b693d0bf2b05fa0f2d4599940)]:
  - @cypress-design/react-icon@0.28.0

## 0.4.12

### Patch Changes

- Updated dependencies [[`a8dce48`](https://github.com/cypress-io/cypress-design/commit/a8dce4886ea285157b20c7a64a8919817d6429dc)]:
  - @cypress-design/react-icon@0.27.0

## 0.4.11

### Patch Changes

- Updated dependencies [[`464b91a`](https://github.com/cypress-io/cypress-design/commit/464b91a61b62ca4621a4f6db28e12e61ab1b4b9e)]:
  - @cypress-design/react-icon@0.26.0

## 0.4.10

### Patch Changes

- Updated dependencies [[`d8692bc`](https://github.com/cypress-io/cypress-design/commit/d8692bcf16f779417c202a8c2050b0e424576501)]:
  - @cypress-design/react-icon@0.25.0

## 0.4.9

### Patch Changes

- Updated dependencies [[`630ad4a`](https://github.com/cypress-io/cypress-design/commit/630ad4ae2e6ba65350951949767a4ebdc4c7eb0a), [`a3a323f`](https://github.com/cypress-io/cypress-design/commit/a3a323fde7acf5e5407b298b4faa0c90314c6139)]:
  - @cypress-design/react-icon@0.24.0

## 0.4.8

### Patch Changes

- Updated dependencies [[`e390827`](https://github.com/cypress-io/cypress-design/commit/e3908270ece513886c64cebcb78cebe0cd0d8c3d)]:
  - @cypress-design/react-icon@0.23.0

## 0.4.7

### Patch Changes

- [#234](https://github.com/cypress-io/cypress-design/pull/234) [`ff95963`](https://github.com/cypress-io/cypress-design/commit/ff95963feb7ae5d9eb01e6122e5e411517f105b9) Thanks [@elevatebart](https://github.com/elevatebart)! - allow to use a gradient icon more than once

- Updated dependencies [[`ff95963`](https://github.com/cypress-io/cypress-design/commit/ff95963feb7ae5d9eb01e6122e5e411517f105b9)]:
  - @cypress-design/react-icon@0.22.2

## 0.4.6

### Patch Changes

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

- Updated dependencies [[`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171)]:
  - @cypress-design/react-icon@0.22.1

## 0.4.5

### Patch Changes

- Updated dependencies [[`7b59812`](https://github.com/cypress-io/cypress-design/commit/7b59812607db7bd563643c84f5cf9c4be52d98b9)]:
  - @cypress-design/react-icon@0.22.0

## 0.4.4

### Patch Changes

- [#219](https://github.com/cypress-io/cypress-design/pull/219) [`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor some typings so eslint passes without warning

- Updated dependencies [[`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f)]:
  - @cypress-design/react-icon@0.21.3

## 0.4.3

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

- Updated dependencies [[`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3)]:
  - @cypress-design/react-icon@0.21.1

## 0.4.2

### Patch Changes

- Updated dependencies [[`bc28be1`](https://github.com/cypress-io/cypress-design/commit/bc28be1760cf7183bbfb6d66f5362ad10ce22d34)]:
  - @cypress-design/react-icon@0.21.0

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
  - @cypress-design/icon-registry@0.21.0

## 0.2.6

### Patch Changes

- Updated dependencies [[`d6fd350`](https://github.com/cypress-io/cypress-design/commit/d6fd350232984e5eff26c76ca29e235c58da0982)]:
  - @cypress-design/react-icon@0.18.0

## 0.2.5

### Patch Changes

- [#164](https://github.com/cypress-io/cypress-design/pull/164) [`4fd951a`](https://github.com/cypress-io/cypress-design/commit/4fd951a39335900da2508beef9b3565a6f8f9518) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: update active buttons borders

- Updated dependencies [[`4fd951a`](https://github.com/cypress-io/cypress-design/commit/4fd951a39335900da2508beef9b3565a6f8f9518), [`6f83f1a`](https://github.com/cypress-io/cypress-design/commit/6f83f1a427fc536d3dd7f8ad2e907716e6c7f833)]:
  - @cypress-design/react-icon@0.17.2
  - @cypress-design/icon-registry@0.20.2

## 0.2.4

### Patch Changes

- Updated dependencies [[`106b61a`](https://github.com/cypress-io/cypress-design/commit/106b61a97888f956a4c9d235fde5efb4243e1445), [`7b4f416`](https://github.com/cypress-io/cypress-design/commit/7b4f4162a0d150aa8cab7ec239faebb58c39464d)]:
  - @cypress-design/icon-registry@0.20.0
  - @cypress-design/react-icon@0.17.0

## 0.2.3

### Patch Changes

- Updated dependencies [[`e4a1573`](https://github.com/cypress-io/cypress-design/commit/e4a15730ca59d7ba85ba04b9d39ac6f0e0dfb249)]:
  - @cypress-design/react-icon@0.16.0
  - @cypress-design/icon-registry@0.19.0

## 0.2.2

### Patch Changes

- Updated dependencies [[`92c1c4a`](https://github.com/cypress-io/cypress-design/commit/92c1c4a3e4494f8ec6c81ed7570d862b1b36dde1)]:
  - @cypress-design/react-icon@0.15.0
  - @cypress-design/icon-registry@0.18.0

## 0.2.1

### Patch Changes

- Updated dependencies [[`761dcda`](https://github.com/cypress-io/cypress-design/commit/761dcdad11b986cee6d47451dc7980090a9301b0)]:
  - @cypress-design/react-icon@0.14.0
  - @cypress-design/icon-registry@0.17.0

## 0.2.0

### Minor Changes

- [#125](https://github.com/cypress-io/cypress-design/pull/125) [`f40b190`](https://github.com/cypress-io/cypress-design/commit/f40b1902c3ee4d0b4b34e6f46b1ddc4254d94083) Thanks [@elevatebart](https://github.com/elevatebart)! - expose the statustype to avoid reaching down to constants

### Patch Changes

- Updated dependencies [[`f40b190`](https://github.com/cypress-io/cypress-design/commit/f40b1902c3ee4d0b4b34e6f46b1ddc4254d94083)]:
  - @cypress-design/icon-registry@0.16.0
  - @cypress-design/react-icon@0.13.0

## 0.1.3

### Patch Changes

- Updated dependencies [[`c9a1ffa`](https://github.com/cypress-io/cypress-design/commit/c9a1ffa06027e11e34bbd0c10a242155458052b3), [`3663e3b`](https://github.com/cypress-io/cypress-design/commit/3663e3badccf0f3db69e62d71178387c12d52d70)]:
  - @cypress-design/icon-registry@0.15.0
  - @cypress-design/react-icon@0.12.0

## 0.1.2

### Patch Changes

- Updated dependencies [[`5a1b046`](https://github.com/cypress-io/cypress-design/commit/5a1b046b4e13234f83f7b88ed4acbc95064fbaca), [`5a1b046`](https://github.com/cypress-io/cypress-design/commit/5a1b046b4e13234f83f7b88ed4acbc95064fbaca)]:
  - @cypress-design/icon-registry@0.14.0
  - @cypress-design/react-icon@0.11.1

## 0.1.1

### Patch Changes

- [#106](https://github.com/cypress-io/cypress-design/pull/106) [`271af48`](https://github.com/cypress-io/cypress-design/commit/271af48c5ed9bc4004a60e5cfef871e614ced4e2) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Fix types file location

## 0.1.0

### Minor Changes

- [#105](https://github.com/cypress-io/cypress-design/pull/105) [`2f54f5b`](https://github.com/cypress-io/cypress-design/commit/2f54f5b867b60ba5ce2e40fd38870bd65187ba30) Thanks [@elevatebart](https://github.com/elevatebart)! - move animation of running status to SMIL

### Patch Changes

- [#103](https://github.com/cypress-io/cypress-design/pull/103) [`e82d8cb`](https://github.com/cypress-io/cypress-design/commit/e82d8cb60882a379d89f86d1ff7b8f1d5b56ce66) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Change the status icon for noTests; fix some icon colors

- Updated dependencies [[`2f54f5b`](https://github.com/cypress-io/cypress-design/commit/2f54f5b867b60ba5ce2e40fd38870bd65187ba30), [`e82d8cb`](https://github.com/cypress-io/cypress-design/commit/e82d8cb60882a379d89f86d1ff7b8f1d5b56ce66)]:
  - @cypress-design/react-icon@0.11.0
  - @cypress-design/icon-registry@0.13.0

## 0.0.10

### Patch Changes

- [#98](https://github.com/cypress-io/cypress-design/pull/98) [`f41d962`](https://github.com/cypress-io/cypress-design/commit/f41d962b3331767e89a74f0dc6ba207b11ff6226) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: status colors should be in status icons

- Updated dependencies [[`f41d962`](https://github.com/cypress-io/cypress-design/commit/f41d962b3331767e89a74f0dc6ba207b11ff6226)]:
  - @cypress-design/react-icon@0.10.1
  - @cypress-design/icon-registry@0.12.1

## 0.0.9

### Patch Changes

- Updated dependencies [[`40da4a4`](https://github.com/cypress-io/cypress-design/commit/40da4a4b4e9210c1ff1c526eed0b74f77df10d55)]:
  - @cypress-design/icon-registry@0.12.0
  - @cypress-design/react-icon@0.10.0

## 0.0.8

### Patch Changes

- Updated dependencies [[`3e8ad91`](https://github.com/cypress-io/cypress-design/commit/3e8ad912e5b793fc2cfff5bcb8d9bce94c1210fc)]:
  - @cypress-design/icon-registry@0.11.0
  - @cypress-design/react-icon@0.9.0

## 0.0.7

### Patch Changes

- Updated dependencies [[`f527129`](https://github.com/cypress-io/cypress-design/commit/f5271294ffd1fd392dd82dd9402d9a6d9f7e3145)]:
  - @cypress-design/icon-registry@0.10.0
  - @cypress-design/react-icon@0.8.0

## 0.0.6

### Patch Changes

- Updated dependencies [[`8efe2d0`](https://github.com/cypress-io/cypress-design/commit/8efe2d078edef4bf597ef7894f0c1112f37cc0ed)]:
  - @cypress-design/icon-registry@0.9.0
  - @cypress-design/react-icon@0.7.0

## 0.0.5

### Patch Changes

- Updated dependencies [[`c0fce3f`](https://github.com/cypress-io/cypress-design/commit/c0fce3fac8ba37feadf648ac76e0e83b53e91cfc)]:
  - @cypress-design/icon-registry@0.8.0
  - @cypress-design/react-icon@0.6.0

## 0.0.4

### Patch Changes

- Updated dependencies [[`2008ebd`](https://github.com/cypress-io/cypress-design/commit/2008ebdef09ce917c97179ae305664171baa77ac)]:
  - @cypress-design/icon-registry@0.7.0
  - @cypress-design/react-icon@0.5.0

## 0.0.3

### Patch Changes

- [#68](https://github.com/cypress-io/cypress-design/pull/68) [`8c577fb`](https://github.com/cypress-io/cypress-design/commit/8c577fb0c6a0411cf8218dfe78281834df3d6f13) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: publish `.mjs` files for esm intead of `.js`

- Updated dependencies [[`8c577fb`](https://github.com/cypress-io/cypress-design/commit/8c577fb0c6a0411cf8218dfe78281834df3d6f13)]:
  - @cypress-design/react-icon@0.4.2
  - @cypress-design/icon-registry@0.6.1

## 0.0.2

### Patch Changes

- Updated dependencies [[`25c6260`](https://github.com/cypress-io/cypress-design/commit/25c62605be573dafafff090b47fb80091b35aea4)]:
  - @cypress-design/icon-registry@0.6.0
  - @cypress-design/react-icon@0.4.1

## 0.0.1

### Patch Changes

- [#52](https://github.com/cypress-io/cypress-design/pull/52) [`43b53eb`](https://github.com/cypress-io/cypress-design/commit/43b53eb6bd10111629239a87374cfcc894eda0e3) Thanks [@mapsandapps](https://github.com/mapsandapps)! - New icons for statuses

- Updated dependencies [[`31aaa18`](https://github.com/cypress-io/cypress-design/commit/31aaa182c8cd415f2884289144f504183e5ab418), [`ccd8f9a`](https://github.com/cypress-io/cypress-design/commit/ccd8f9a8feb624c0a52deaa9754c76969f43fc1e), [`0866c65`](https://github.com/cypress-io/cypress-design/commit/0866c654f24c36951c98468d789462748606b428), [`43b53eb`](https://github.com/cypress-io/cypress-design/commit/43b53eb6bd10111629239a87374cfcc894eda0e3)]:
  - @cypress-design/icon-registry@0.5.0
  - @cypress-design/react-icon@0.4.0
