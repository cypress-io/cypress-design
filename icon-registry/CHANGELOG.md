# @cypress-design/icon-registry

## 3.10.0

### Minor Changes

- [#866](https://github.com/cypress-io/cypress-design/pull/866) [`b3c307d`](https://github.com/cypress-io/cypress-design/commit/b3c307ddce866b09ce232acb7de3da92fdc90c3b) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Importing a few named icons now bundles only those icons, even when your bundler doesn't minify. Each React icon is its own ESM module, and `@cypress-design/icon-registry` keeps its icon data (`iconsMetadata`, `iconSet` and the `cy*` bodies) in a separate module from the helpers named icons use. Only the generic `Icon` brings in the whole set. With webpack `optimization.sideEffects` and no minimizer, a bundle with three named icons drops from about 1 MB to about 33 KB.

  Every existing import keeps working. You can also import one icon or the generic `Icon` by path, `@cypress-design/react-icon/icons/IconObjectBook` and `@cypress-design/react-icon/Icon`. These paths are ESM only.

## 3.9.0

### Minor Changes

- [#859](https://github.com/cypress-io/cypress-design/pull/859) [`0c9d0b8`](https://github.com/cypress-io/cypress-design/commit/0c9d0b88d36def738461334a817e44a0d9993a91) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Mounting or unmounting an animated status icon no longer restyles the whole page. The icon markup no longer carries its own `<style>`: its CSS is in the new `iconAnimationCss` export. If you render the raw registry markup yourself, call `ensureIconAnimationStyles()` once per document or shadow root so the icons keep animating, or pass `{ inlineAnimationStyles: true }` to `compileIcon` for a standalone SVG file or an `<img>` data URL.

## 3.8.1

### Patch Changes

- [#849](https://github.com/cypress-io/cypress-design/pull/849) [`7c103fc`](https://github.com/cypress-io/cypress-design/commit/7c103fc9f9c522f9d7616149c4949b2647615c55) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Your bundler can now drop the parts of these packages that your app doesn't use. Each package declares `"sideEffects": false`, so webpack, Rollup, Vite, and esbuild can skip a whole module when none of its exports are used, instead of keeping code they can't prove is safe to remove.

  For example, importing only `SelectOptionItem` from `@cypress-design/react-select` no longer bundles `@cypress-design/react-textbox` or `@cypress-design/react-tabs`, which only the full `Select` uses. In an esbuild test, that bundle went from 48.4 kB to 34.9 kB minified (10.9 kB to 9.2 kB gzipped).

## 3.8.0

## 3.7.1

### Patch Changes

- [#853](https://github.com/cypress-io/cypress-design/pull/853) [`af7065a`](https://github.com/cypress-io/cypress-design/commit/af7065a3b119906f2fe30c54d96dbc8527b7c72d) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - The `running` and `failing` status icons now animate with a CSS transform instead of SMIL `<animate>`, so the browser runs the animation off the main thread rather than restyling and repainting the page every frame. The animation stops under `prefers-reduced-motion: reduce`. The CSS travels inside each icon's SVG, so pages that don't load the design system's CSS get it too. The icons look and spin the same, and their color props work as before.

## 3.7.0

### Minor Changes

- [#846](https://github.com/cypress-io/cypress-design/pull/846) [`51d9508`](https://github.com/cypress-io/cypress-design/commit/51d950866d3dd95c5c43708100cf97d3aa000087) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Adding icon technology-no-internet (x48). Its dark layer follows `strokeColor` and defaults to `currentColor`. It also takes `fillColor`, plus `secondaryStrokeColor` and `secondaryFillColor` for its error badge.

## 3.6.0

### Minor Changes

- [#820](https://github.com/cypress-io/cypress-design/pull/820) [`db302fe`](https://github.com/cypress-io/cypress-design/commit/db302fe1178c67aa28408524ce412e349e2d1dbb) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Adding icons status-severity-low, status-severity-medium and status-severity-high (x16)

- [#820](https://github.com/cypress-io/cypress-design/pull/820) [`db302fe`](https://github.com/cypress-io/cypress-design/commit/db302fe1178c67aa28408524ce412e349e2d1dbb) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Adding technology logo icons (x16): angular, aws-codebuild, bitbucket, circleci, cursor, gitlab, nextjs, react, svelte, vite, vue, webpack. The monochrome circleci, cursor and nextjs marks follow `strokeColor` so they can be recolored on dark surfaces.

## 3.5.0

### Minor Changes

- [#818](https://github.com/cypress-io/cypress-design/pull/818) [`1e05ad5`](https://github.com/cypress-io/cypress-design/commit/1e05ad56e72dd8cca6758e238de84a4ad0648dcb) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding icon object-webhook (x16, x24)

## 3.4.0

## 3.3.2

## 3.3.1

### Patch Changes

- [#719](https://github.com/cypress-io/cypress-design/pull/719) [`f9ee6ab`](https://github.com/cypress-io/cypress-design/commit/f9ee6abd21606fc192bc48a231f055deec94451a) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Fix the errored/timedOut/overLimit/noTests status icon's circle radius reaching all the way to the SVG's edge (0–16, no margin) instead of matching every other status icon's inset circle (radius 5–7, a 1px margin from the edge).

## 3.3.0

### Minor Changes

- [#713](https://github.com/cypress-io/cypress-design/pull/713) [`46c2293`](https://github.com/cypress-io/cypress-design/commit/46c2293516960b1d5316561ab8ce098daedff4bd) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add three horizontal menu-dots icon variants: `menu-dots-horizontal-small` at 16px (`IconMenuDotsHorizontalSmall`) — a compact three-dot glyph for tight rows — and `menu-dots-horizontal` at 16px and 24px (`IconMenuDotsHorizontal`) — the standard three-dot overflow-menu glyph. Companions to the existing `menu-dots-vertical`.

## 3.2.0

### Minor Changes

- [#710](https://github.com/cypress-io/cypress-design/pull/710) [`10a04a6`](https://github.com/cypress-io/cypress-design/commit/10a04a66e6d8211b4e2ab70c9434da30a7c6925d) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add `time-clock-small` at 16px (`IconTimeClockSmall`) — a compact dual-tone clock glyph with `strokeColor` + `fillColor` slots, sized down from the existing `time-clock` 16px so it reads at rows and dense UI.

## 3.1.0

### Minor Changes

- [#708](https://github.com/cypress-io/cypress-design/pull/708) [`f2de3a5`](https://github.com/cypress-io/cypress-design/commit/f2de3a58c6620e5f50a1c2f1ff03133326b453a8) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Add three pencil icon variants: `object-pencil-small` at 16px (`IconObjectPencilSmall`) — a compact, solid-fill glyph — and `object-pencil` at 16px and 24px (`IconObjectPencil`) — the standard dual-tone pen-over-notebook glyph with `strokeColor` + `fillColor` slots.

## 3.0.0

### Major Changes

- [#706](https://github.com/cypress-io/cypress-design/pull/706) [`6ad912b`](https://github.com/cypress-io/cypress-design/commit/6ad912ba9800292f3b47c5c0a46b8ea2a2a30859) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - **Breaking:** remove `technology-dollar` (`IconTechnologyDollar`) — it was a duplicate of `currency-usd` (`IconCurrencyUsd`), the correctly-named icon in the currency family (`currency-eur`, `currency-gbp`, `currency-inr`, `currency-rub`). `currency-usd` now ships at 24px in addition to 16px. Consumers of `IconTechnologyDollar` should switch to `IconCurrencyUsd`.

### Patch Changes

- [#704](https://github.com/cypress-io/cypress-design/pull/704) [`7a8dedb`](https://github.com/cypress-io/cypress-design/commit/7a8dedbb34f5f680d935cd2939c15b4783a27d3f) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Fix `technology-dollar`'s 16px glyph being off-center: the `viewBox` was `0 0 10 16` instead of a proper `0 0 16 16` square (the artwork itself was already symmetric within its own bounds — this was purely a coordinate-space mismatch, not a redraw).

## 2.0.0

### Major Changes

- [#702](https://github.com/cypress-io/cypress-design/pull/702) [`7f0c84a`](https://github.com/cypress-io/cypress-design/commit/7f0c84acb31d231a09ead4969da3c5aea286c385) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Add `building-house` and `building-office-small` at 24px (`IconBuildingHouse`, `IconBuildingOfficeSmall`). Add `technology-dollar` at 24px (previously 16px only), using the existing well-centered 24px dollar glyph already proven in production on cypress.io's Pricing nav dropdown.

  **Breaking:** rename `general-office-building` to `building-office-large` (`IconGeneralOfficeBuilding` → `IconBuildingOfficeLarge`), grouping it under the same `building-*` family as the two new icons above. Update imports accordingly.

  Fix `cypress-studio` (16px, 24px, 48px): the glyph shipped on the `icon-light` class instead of `icon-dark`, so `strokeColor` never applied and the icon rendered washed-out via `fillColor` only. Consumers coloring the icon via `fillColor` will need to switch to `strokeColor`.

## 1.42.0

### Minor Changes

- [#689](https://github.com/cypress-io/cypress-design/pull/689) [`f8d476a`](https://github.com/cypress-io/cypress-design/commit/f8d476a089f9e9527fb4eb7a0476111815fc915a) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding icon general-sparkle-single

## 1.41.0

### Minor Changes

- [#687](https://github.com/cypress-io/cypress-design/pull/687) [`11e6792`](https://github.com/cypress-io/cypress-design/commit/11e67922126b7450ec4359b2cb5b79509babe82c) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Add `action-test-replay` at 12px and 24px (previously 16px only), and add an opt-in `icon-light` disc behind the glyph at all three sizes. The disc is transparent by default — pass `fillColor` to show it — so existing bare usages are unchanged.

## 1.40.0

### Minor Changes

- [#656](https://github.com/cypress-io/cypress-design/pull/656) [`1c5ff10`](https://github.com/cypress-io/cypress-design/commit/1c5ff10c4bb4f1fc64f6bfb8c5d8332e1212bfd2) Thanks [@tbiethman](https://github.com/tbiethman)! - Add `security-shield-failed` (12px and 16px) and `security-shield-check` (12px).

## 1.39.0

### Minor Changes

- [#647](https://github.com/cypress-io/cypress-design/pull/647) [`ecf9dd5`](https://github.com/cypress-io/cypress-design/commit/ecf9dd532954274f471aef982f3f86223d926dff) Thanks [@mabela416](https://github.com/mabela416)! - Add 48px triangle warning icon

## 1.38.0

### Minor Changes

- [#645](https://github.com/cypress-io/cypress-design/pull/645) [`b0612ff`](https://github.com/cypress-io/cypress-design/commit/b0612ff0c2e77c0cd00444ca7a4be948cd72676e) Thanks [@davidr-cy](https://github.com/davidr-cy)! - Add coin icons (pending, success, small) and MCP logo icon with CSS class theming support

## 1.37.0

### Minor Changes

- [#635](https://github.com/cypress-io/cypress-design/pull/635) [`965de37`](https://github.com/cypress-io/cypress-design/commit/965de377dbd9208d05494d1df01717af544ee186) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding email icon x48

## 1.36.0

### Minor Changes

- [#633](https://github.com/cypress-io/cypress-design/pull/633) [`9c8e75d`](https://github.com/cypress-io/cypress-design/commit/9c8e75dc444fde2cef7ed0c597dacf4e003725c0) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding github x24 icon and Jira icon

## 1.35.1

### Patch Changes

- [#631](https://github.com/cypress-io/cypress-design/pull/631) [`6c016dd`](https://github.com/cypress-io/cypress-design/commit/6c016dd2fad79c9e2c651b4a6c62ba12a46fde58) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Updated the Facebook, X, and RSS icons

## 1.35.0

### Minor Changes

- [#628](https://github.com/cypress-io/cypress-design/pull/628) [`698906a`](https://github.com/cypress-io/cypress-design/commit/698906a580f6184bc7aa28b65b33248f1e0c5b81) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding icon code-editor-small

## 1.34.0

### Minor Changes

- [#624](https://github.com/cypress-io/cypress-design/pull/624) [`c4bc551`](https://github.com/cypress-io/cypress-design/commit/c4bc55141ea44c9a0b4dba245e145b5d1fdf3e96) Thanks [@mabela416](https://github.com/mabela416)! - Add general sparkle single large icon in 24px

## 1.33.0

### Minor Changes

- [#620](https://github.com/cypress-io/cypress-design/pull/620) [`51d7201`](https://github.com/cypress-io/cypress-design/commit/51d7201089604391b6d958770b559ff5f24a201d) Thanks [@astone123](https://github.com/astone123)! - add studio icons in 24px

## 1.32.0

### Minor Changes

- [#618](https://github.com/cypress-io/cypress-design/pull/618) [`a3d4898`](https://github.com/cypress-io/cypress-design/commit/a3d48981441f76dfbaa8b43e6defab339b7fcf4a) Thanks [@astone123](https://github.com/astone123)! - Add technology-dashboard-fail 24px icon

## 1.31.0

### Minor Changes

- [#613](https://github.com/cypress-io/cypress-design/pull/613) [`bed863f`](https://github.com/cypress-io/cypress-design/commit/bed863f4dd33fe95ad6d308e3396f72ccc5c9309) Thanks [@ryanthemanuel](https://github.com/ryanthemanuel)! - add Cypress Studio x48 icon

## 1.30.0

### Minor Changes

- [#611](https://github.com/cypress-io/cypress-design/pull/611) [`f6ddbd0`](https://github.com/cypress-io/cypress-design/commit/f6ddbd0c22e7cac240f1b458b952369285dfa69e) Thanks [@astone123](https://github.com/astone123)! - add Cypress Studio icon

## 1.29.0

### Minor Changes

- [#606](https://github.com/cypress-io/cypress-design/pull/606) [`cab1a89`](https://github.com/cypress-io/cypress-design/commit/cab1a89ccac83bd51ca68dce92bfb178fdd8a323) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add icon for record-disabled at 16x and 24x size

- [#608](https://github.com/cypress-io/cypress-design/pull/608) [`e6cf01d`](https://github.com/cypress-io/cypress-design/commit/e6cf01d858eb165139c5f66308a6ec4c0df649cb) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding Cypress icon, filled version

## 1.28.0

### Minor Changes

- [#604](https://github.com/cypress-io/cypress-design/pull/604) [`946eed0`](https://github.com/cypress-io/cypress-design/commit/946eed06260eb938f5b4f7c6a9044d4f8a118c7d) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding AI disabled icon in 16x size

## 1.27.0

### Minor Changes

- [#602](https://github.com/cypress-io/cypress-design/pull/602) [`68f089e`](https://github.com/cypress-io/cypress-design/commit/68f089e391f930f53dbae87df96dffed03940ae7) Thanks [@mabela416](https://github.com/mabela416)! - Add stop circle icon

## 1.26.0

### Minor Changes

- [#600](https://github.com/cypress-io/cypress-design/pull/600) [`f347d4a`](https://github.com/cypress-io/cypress-design/commit/f347d4ae113b14006596d78df24372dba846bccd) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding icon general-sparkle-single-large-disabled_x24

## 1.25.1

### Patch Changes

- [#594](https://github.com/cypress-io/cypress-design/pull/594) [`1978a30`](https://github.com/cypress-io/cypress-design/commit/1978a30f5b3081523ba6e4cfbac4526b46153165) Thanks [@emilyrohrbough](https://github.com/emilyrohrbough)! - Add technology-dashboard-fail 16px icon and general-sparkle-triple x24 icon.

## 1.25.0

### Minor Changes

- [#579](https://github.com/cypress-io/cypress-design/pull/579) [`6af36fa`](https://github.com/cypress-io/cypress-design/commit/6af36fa58af0d5df2dd3eac33104b9b0c71789eb) Thanks [@astone123](https://github.com/astone123)! - add document failed icon

- [#587](https://github.com/cypress-io/cypress-design/pull/587) [`eb93ac8`](https://github.com/cypress-io/cypress-design/commit/eb93ac88b89ff2e676228e750090139a440e6be8) Thanks [@mabela416](https://github.com/mabela416)! - Add technology angle brackets icon

## 1.24.0

### Minor Changes

- [#585](https://github.com/cypress-io/cypress-design/pull/585) [`afa0aa5`](https://github.com/cypress-io/cypress-design/commit/afa0aa5f211b7c314bb47ff62a933bb1448ebe33) Thanks [@tbiethman](https://github.com/tbiethman)! - Adding technology-browsers-light_x16 icon

## 1.23.0

### Minor Changes

- [#581](https://github.com/cypress-io/cypress-design/pull/581) [`b35c0b5`](https://github.com/cypress-io/cypress-design/commit/b35c0b5d5bc059febf747198fd327458fdf8ced8) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - feat: add object-stack-skipped icon at x16 size

## 1.22.0

### Minor Changes

- [#582](https://github.com/cypress-io/cypress-design/pull/582) [`d24a7ef`](https://github.com/cypress-io/cypress-design/commit/d24a7efd038f78bd2c3a3720d9fa5b90a3f70ea1) Thanks [@mabela416](https://github.com/mabela416)! - Add redo and undo icons

## 1.21.0

### Minor Changes

- [#578](https://github.com/cypress-io/cypress-design/pull/578) [`33a77f0`](https://github.com/cypress-io/cypress-design/commit/33a77f0e8aad1ac2e7315e7a238ae0fc145b5dbd) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - add window-sidebar-collapse-left at x16 x24 size

## 1.20.0

### Minor Changes

- [#576](https://github.com/cypress-io/cypress-design/pull/576) [`02cc704`](https://github.com/cypress-io/cypress-design/commit/02cc7045b84e67199fcaec9c54da28f68840e5bd) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - feat: add object stack icons for failed, passed, queued, and running

## 1.19.0

### Minor Changes

- [#574](https://github.com/cypress-io/cypress-design/pull/574) [`4e4873d`](https://github.com/cypress-io/cypress-design/commit/4e4873dfd0227c1bd57b5331d7bd3c648aa26938) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding sparkle double icon in two size variations

## 1.18.0

### Minor Changes

- [#568](https://github.com/cypress-io/cypress-design/pull/568) [`7df4172`](https://github.com/cypress-io/cypress-design/commit/7df4172b5e820c809faae5ef815206377e6c07ea) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - add chevron-right and chevron-left icons for small, medium, and large at all sizes

## 1.17.0

### Minor Changes

- [#566](https://github.com/cypress-io/cypress-design/pull/566) [`4d2ea8d`](https://github.com/cypress-io/cypress-design/commit/4d2ea8d7b2b030dcc33c7dbaa6b1483f3ac37f43) Thanks [@tbiethman](https://github.com/tbiethman)! - Adding technology-accessibility_x48

## 1.16.0

### Minor Changes

- [#562](https://github.com/cypress-io/cypress-design/pull/562) [`1995286`](https://github.com/cypress-io/cypress-design/commit/1995286865fc9fd7dbc414e6f1bd7568588cb7ff) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - add action-tap icon at 16 and 24 size

## 1.15.0

### Minor Changes

- [#563](https://github.com/cypress-io/cypress-design/pull/563) [`39a0752`](https://github.com/cypress-io/cypress-design/commit/39a07528a00a8fbd2104636d81b6cb8be2b045d4) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - add security-flag-pin and user-general-outline at x24 size

## 1.14.0

### Minor Changes

- [#556](https://github.com/cypress-io/cypress-design/pull/556) [`76f62ae`](https://github.com/cypress-io/cypress-design/commit/76f62ae382cba68780bc1d13b303e683286a04b3) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - update buttons to use default variants for outline-, white, and dark-mode buttons and add arrow down left icon

## 1.13.0

### Minor Changes

- [#554](https://github.com/cypress-io/cypress-design/pull/554) [`62e8c89`](https://github.com/cypress-io/cypress-design/commit/62e8c89d16e40d860602f58bb00cf6c9715447a1) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add triangle-warning icon at 24x size

## 1.12.0

### Minor Changes

- [#546](https://github.com/cypress-io/cypress-design/pull/546) [`32603f8`](https://github.com/cypress-io/cypress-design/commit/32603f8e95cf2bdad61772385914ae3b83c22302) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - action-pause icons added as 12x, 16x, and 24x

- [#547](https://github.com/cypress-io/cypress-design/pull/547) [`2711c95`](https://github.com/cypress-io/cypress-design/commit/2711c9545d1afec21c8681a5612c353ec0e8e6d7) Thanks [@estrada9166](https://github.com/estrada9166)! - Add flag icon

## 1.10.0

### Minor Changes

- [#542](https://github.com/cypress-io/cypress-design/pull/542) [`ea77366`](https://github.com/cypress-io/cypress-design/commit/ea77366c4dd2c5cd7876216461c3936043c09158) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - Add style props and active class to Menu and Icons

## 1.9.4

### Patch Changes

- [#540](https://github.com/cypress-io/cypress-design/pull/540) [`10425b0`](https://github.com/cypress-io/cypress-design/commit/10425b0e74be5f82cb41f022d60c29ffe3acf85d) Thanks [@astone123](https://github.com/astone123)! - add sparkle triple icon

## 1.9.3

### Patch Changes

- [#536](https://github.com/cypress-io/cypress-design/pull/536) [`665a873`](https://github.com/cypress-io/cypress-design/commit/665a87369f32f74f3bda8e8aed37a7d176d684e1) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added the small and large sparkle icons

## 1.9.2

### Patch Changes

- [#533](https://github.com/cypress-io/cypress-design/pull/533) [`d42d2c1`](https://github.com/cypress-io/cypress-design/commit/d42d2c195309d7c8e06a6671614ab886572f3576) Thanks [@chrisbreiding](https://github.com/chrisbreiding)! - Add thumbs up and thumbs down icons

## 1.9.1

### Patch Changes

- [#531](https://github.com/cypress-io/cypress-design/pull/531) [`0422ad2`](https://github.com/cypress-io/cypress-design/commit/0422ad2f03f6372255f6eb172d8ed08ef370f98b) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added a 24x24 office building icon

## 1.9.0

### Minor Changes

- [#528](https://github.com/cypress-io/cypress-design/pull/528) [`9b0bf09`](https://github.com/cypress-io/cypress-design/commit/9b0bf099f2603de9f138f50434e70cece664c5c0) Thanks [@mabela416](https://github.com/mabela416)! - Add ui coverage icon 48px

## 1.8.0

### Minor Changes

- [#525](https://github.com/cypress-io/cypress-design/pull/525) [`70b6d4d`](https://github.com/cypress-io/cypress-design/commit/70b6d4dfebf35dade5000edbeeaf891503303922) Thanks [@mabela416](https://github.com/mabela416)! - add regenerate configuration icon

## 1.7.0

### Minor Changes

- [#522](https://github.com/cypress-io/cypress-design/pull/522) [`550bdd4`](https://github.com/cypress-io/cypress-design/commit/550bdd4ab238cdcc3cb57761bc25c26f391c7a9b) Thanks [@tbiethman](https://github.com/tbiethman)! - Adding square-minus_x12, square-minus_x16, and square-minus_x24 icons

## 1.6.0

### Minor Changes

- [#515](https://github.com/cypress-io/cypress-design/pull/515) [`9137e33`](https://github.com/cypress-io/cypress-design/commit/9137e331402c6e2a1e3848fb8b04f8595fee3902) Thanks [@mschile](https://github.com/mschile)! - Added additional browser icons.

## 1.5.6

### Patch Changes

- [#511](https://github.com/cypress-io/cypress-design/pull/511) [`01f321f`](https://github.com/cypress-io/cypress-design/commit/01f321fda0525a34d92acd45bd61dd9e4ecc6142) Thanks [@emilyrohrbough](https://github.com/emilyrohrbough)! - Add Git Commit Icon

## 1.5.5

### Patch Changes

- [#505](https://github.com/cypress-io/cypress-design/pull/505) [`c8ec846`](https://github.com/cypress-io/cypress-design/commit/c8ec846fb415e885fc0fe7070767fa0506849e6c) Thanks [@chrisbreiding](https://github.com/chrisbreiding)! - Fix light fill color for test results icon

## 1.5.4

### Patch Changes

- [#503](https://github.com/cypress-io/cypress-design/pull/503) [`9775412`](https://github.com/cypress-io/cypress-design/commit/977541249d2680dcee5ea3e8c1d97642a0041f42) Thanks [@emilyrohrbough](https://github.com/emilyrohrbough)! - Add Warning Triangle Icon

## 1.5.3

### Patch Changes

- [#499](https://github.com/cypress-io/cypress-design/pull/499) [`c1a0110`](https://github.com/cypress-io/cypress-design/commit/c1a011059a874cd90acf0ba0a382cf6ae4323781) Thanks [@emilyrohrbough](https://github.com/emilyrohrbough)! - Add Accessibility & UI Cov disabled icons.

## 1.5.2

### Patch Changes

- [#497](https://github.com/cypress-io/cypress-design/pull/497) [`1ebd6f0`](https://github.com/cypress-io/cypress-design/commit/1ebd6f0dfc49adc627d5da19c948cf545d478309) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Angled airplane icon added

## 1.5.1

### Patch Changes

- [`8978535`](https://github.com/cypress-io/cypress-design/commit/8978535a3e4f9893fc269a8fa4364cab6afc88c8) Thanks [@elevatebart](https://github.com/elevatebart)! - add export secondary color

## 1.5.0

### Minor Changes

- [#492](https://github.com/cypress-io/cypress-design/pull/492) [`8e60c20`](https://github.com/cypress-io/cypress-design/commit/8e60c203d6d4b41f7367990624726b44c5c58f89) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Added are Accessibility icons variations: size 12x and 16x outline

### Patch Changes

- [#494](https://github.com/cypress-io/cypress-design/pull/494) [`e05fd51`](https://github.com/cypress-io/cypress-design/commit/e05fd5175cb67542ec45fa4b2813a37709472645) Thanks [@emilyrohrbough](https://github.com/emilyrohrbough)! - add technology-magnifying-glass-no-results icon

## 1.4.9

### Patch Changes

- [`55104a0`](https://github.com/cypress-io/cypress-design/commit/55104a0de78a7f4984bab364e409fb596110d3e8) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: document-added-plus color settings in 12px was wrong

## 1.4.8

### Patch Changes

- [`d551652`](https://github.com/cypress-io/cypress-design/commit/d55165243ca2ea4acd78ddc428fb007a92815677) Thanks [@elevatebart](https://github.com/elevatebart)! - add plus icons for uicov branch review

## 1.4.7

### Patch Changes

- [`381174a`](https://github.com/cypress-io/cypress-design/commit/381174aaec12e10963bdf8244c0dcc5a0afd307f) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: add plus icon in 12

## 1.4.6

### Patch Changes

- [#486](https://github.com/cypress-io/cypress-design/pull/486) [`904ea0f`](https://github.com/cypress-io/cypress-design/commit/904ea0f9e081407cb9759a96bececdf3d6f87956) Thanks [@emilyrohrbough](https://github.com/emilyrohrbough)! - Update Flaky Status Icon with latest designs

## 1.4.5

### Patch Changes

- [`abd180b`](https://github.com/cypress-io/cypress-design/commit/abd180b9a528d4e535e3ff453013a30bf12808cf) Thanks [@elevatebart](https://github.com/elevatebart)! - add object-chain-link tested icon

## 1.4.4

### Patch Changes

- [`de75259`](https://github.com/cypress-io/cypress-design/commit/de752594d675900c91e15d1d31d61a30be11d27a) Thanks [@elevatebart](https://github.com/elevatebart)! - add chain link 12

## 1.4.3

### Patch Changes

- [`a22d163`](https://github.com/cypress-io/cypress-design/commit/a22d163bcc26bb04412625b6b7270372aa79f112) Thanks [@elevatebart](https://github.com/elevatebart)! - add browser checkmark

## 1.4.2

### Patch Changes

- [`266b524`](https://github.com/cypress-io/cypress-design/commit/266b52441e49291c5609cdc4d6fa85c6c7734ec6) Thanks [@elevatebart](https://github.com/elevatebart)! - add code editor diff icon

## 1.4.1

### Patch Changes

- [`6721d7c`](https://github.com/cypress-io/cypress-design/commit/6721d7c875e8a9d432e630ff3b2bc94696118d01) Thanks [@elevatebart](https://github.com/elevatebart)! - add triangle arrow icons

## 1.4.0

### Minor Changes

- [#476](https://github.com/cypress-io/cypress-design/pull/476) [`1f8b5f4`](https://github.com/cypress-io/cypress-design/commit/1f8b5f4480202f0026589bad345b30a52e5f513e) Thanks [@astone123](https://github.com/astone123)! - add technology-ui-coverage 16px icon

## 1.3.5

### Patch Changes

- [#473](https://github.com/cypress-io/cypress-design/pull/473) [`79a3318`](https://github.com/cypress-io/cypress-design/commit/79a3318850277b207eac4105ddb12a8d0a40e50a) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added icons for UI Coverage & Accessibility

## 1.3.4

### Patch Changes

- [#471](https://github.com/cypress-io/cypress-design/pull/471) [`1df01a2`](https://github.com/cypress-io/cypress-design/commit/1df01a2ee7a2d2a2df21d6f4ed6fe7ad0c6b6a59) Thanks [@estrada9166](https://github.com/estrada9166)! - Added upgrade square icon

## 1.3.3

### Patch Changes

- [#469](https://github.com/cypress-io/cypress-design/pull/469) [`1f0a351`](https://github.com/cypress-io/cypress-design/commit/1f0a3514135fc69061d93eb0f8392e4a6b836c08) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added the diff icon

## 1.3.2

### Patch Changes

- [#466](https://github.com/cypress-io/cypress-design/pull/466) [`575cfc9`](https://github.com/cypress-io/cypress-design/commit/575cfc9503aa882cfcb421461ee968e9e35ca97f) Thanks [@mabela416](https://github.com/mabela416)! - feat: add stack icons and tested element icon 48px

## 1.3.1

### Patch Changes

- [`ac92a3f`](https://github.com/cypress-io/cypress-design/commit/ac92a3f0b18e4131441883d92f812360ab5d46c6) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: add untested icons

## 1.3.0

### Minor Changes

- [`cc4013c`](https://github.com/cypress-io/cypress-design/commit/cc4013cb406005b28b9d8c18dc6f480f3102385f) Thanks [@elevatebart](https://github.com/elevatebart)! - add the browser light 24px

## 1.2.3

### Patch Changes

- [`68fc5f5`](https://github.com/cypress-io/cypress-design/commit/68fc5f52f0fb7d518e49f95a377cc0cc947d944f) Thanks [@elevatebart](https://github.com/elevatebart)! - when different colors are available by size, typescript was returning a type error

## 1.2.2

### Patch Changes

- [#458](https://github.com/cypress-io/cypress-design/pull/458) [`17459ca`](https://github.com/cypress-io/cypress-design/commit/17459ca7099c9e53ec003d8227ac5a64fc36d158) Thanks [@chrisbreiding](https://github.com/chrisbreiding)! - add untested link icon and update test/untested element icons

## 1.2.1

### Patch Changes

- [`ae286cf`](https://github.com/cypress-io/cypress-design/commit/ae286cf6ac2cd707fa384c62de71444cdfa6b99e) Thanks [@elevatebart](https://github.com/elevatebart)! - added globe tested and untested icons

## 1.2.0

### Minor Changes

- [#452](https://github.com/cypress-io/cypress-design/pull/452) [`340a0de`](https://github.com/cypress-io/cypress-design/commit/340a0de1d7337aaf66449e92b4be7478d856c4dc) Thanks [@elevatebart](https://github.com/elevatebart)! - add tested views icons

## 1.1.0

### Minor Changes

- [#450](https://github.com/cypress-io/cypress-design/pull/450) [`927097f`](https://github.com/cypress-io/cypress-design/commit/927097f409235ac78c98b281c4d9b2ec70dfe01d) Thanks [@elevatebart](https://github.com/elevatebart)! - Add the add/plus circle icon, and updated the Test Replay icon to match the Figma DS.

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

### Patch Changes

- Updated dependencies [[`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87)]:
  - @cypress-design/css@1.0.0

## 0.43.0

### Minor Changes

- [#442](https://github.com/cypress-io/cypress-design/pull/442) [`4044a11`](https://github.com/cypress-io/cypress-design/commit/4044a116b67703f3ae1d1960a9d3572a9e3a130e) Thanks [@cbfrance](https://github.com/cbfrance)! - Add Twitter X icon

## 0.42.1

### Patch Changes

- [#435](https://github.com/cypress-io/cypress-design/pull/435) [`bf0ef3f`](https://github.com/cypress-io/cypress-design/commit/bf0ef3f6504ea3dba71dcb00d8d2eb0a96e0fa55) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: avoid showing the passed classes twice

- [#435](https://github.com/cypress-io/cypress-design/pull/435) [`bf0ef3f`](https://github.com/cypress-io/cypress-design/commit/bf0ef3f6504ea3dba71dcb00d8d2eb0a96e0fa55) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: use proper prefixing for icons defs ids

## 0.42.0

### Minor Changes

- [#427](https://github.com/cypress-io/cypress-design/pull/427) [`e96abdc`](https://github.com/cypress-io/cypress-design/commit/e96abdc4d38a809632d52bd87699a7567cd9dd93) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Add two new icons: action-delete-circle and general-venn-diagram

- [#425](https://github.com/cypress-io/cypress-design/pull/425) [`85301f4`](https://github.com/cypress-io/cypress-design/commit/85301f479e547528164bfd002247a2bfeee82a62) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding new icons

## 0.41.0

### Minor Changes

- [`784a8b4`](https://github.com/cypress-io/cypress-design/commit/784a8b46d9376c96c1944b7ae11802f0151eb64a) Thanks [@elevatebart](https://github.com/elevatebart)! - add info outline

## 0.40.1

### Patch Changes

- [`f6b08f4`](https://github.com/cypress-io/cypress-design/commit/f6b08f49e61873d3910eee21bce59986aac5612f) Thanks [@elevatebart](https://github.com/elevatebart)! - make info 12 icon

## 0.40.0

### Minor Changes

- [`497ed31`](https://github.com/cypress-io/cypress-design/commit/497ed31f561ba2240470cbfad9895a9bac229b00) Thanks [@elevatebart](https://github.com/elevatebart)! - add info icon

## 0.39.0

### Minor Changes

- [#405](https://github.com/cypress-io/cypress-design/pull/405) [`6215f29`](https://github.com/cypress-io/cypress-design/commit/6215f29c5ec2ad7f46472ce6630c066cb2ab5488) Thanks [@elevatebart](https://github.com/elevatebart)! - add CypressWatermark to Logo

## 0.38.0

### Minor Changes

- [#402](https://github.com/cypress-io/cypress-design/pull/402) [`6f2ae04`](https://github.com/cypress-io/cypress-design/commit/6f2ae04a7202e13deabf0bf981f035ed03f3616e) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor and add the logo component

## 0.37.0

### Minor Changes

- [#398](https://github.com/cypress-io/cypress-design/pull/398) [`20529b7`](https://github.com/cypress-io/cypress-design/commit/20529b7bc5f96006ce5b8ecde5e740420f0c2fac) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Added pin con x12

## 0.36.0

### Minor Changes

- [#393](https://github.com/cypress-io/cypress-design/pull/393) [`38fcc2d`](https://github.com/cypress-io/cypress-design/commit/38fcc2d5b20a69b89226aadffdc4f418a3fedb79) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding Globe icon x12 and Opposing arrows x16 and x24 icon

### Patch Changes

- Updated dependencies [[`38fcc2d`](https://github.com/cypress-io/cypress-design/commit/38fcc2d5b20a69b89226aadffdc4f418a3fedb79)]:
  - @cypress-design/css@0.19.0

## 0.35.0

### Minor Changes

- [#391](https://github.com/cypress-io/cypress-design/pull/391) [`7f9ebbb`](https://github.com/cypress-io/cypress-design/commit/7f9ebbb83744d4109498f921f7de5539ccc3b479) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: add alt prop to icons to make them accessible if not presentational

## 0.34.0

### Minor Changes

- [#383](https://github.com/cypress-io/cypress-design/pull/383) [`04bd296`](https://github.com/cypress-io/cypress-design/commit/04bd296f515ad300450deb2f838dc3ac6bae26f7) Thanks [@jordanpowell88](https://github.com/jordanpowell88)! - chore(icons): add a11y and ui-coverage icons

## 0.33.1

### Patch Changes

- [#343](https://github.com/cypress-io/cypress-design/pull/343) [`2868018`](https://github.com/cypress-io/cypress-design/commit/28680187b2c0b0184360b6439b9811b420ddb2eb) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added more IconActionDelete sizes and fixed the colors for the IconCheckmarkSolid

## 0.33.0

### Minor Changes

- [#337](https://github.com/cypress-io/cypress-design/pull/337) [`17ce6d9`](https://github.com/cypress-io/cypress-design/commit/17ce6d9421ea37235058e5ca26b4e244d5d5b335) Thanks [@cbfrance](https://github.com/cbfrance)! - Add icon-shield-check

## 0.32.0

### Minor Changes

- [#335](https://github.com/cypress-io/cypress-design/pull/335) [`24d343f`](https://github.com/cypress-io/cypress-design/commit/24d343f8c7c4acce6192b357df16c639ec316a44) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added the Device TV icon

## 0.31.0

### Minor Changes

- [#332](https://github.com/cypress-io/cypress-design/pull/332) [`a182e57`](https://github.com/cypress-io/cypress-design/commit/a182e57e1da4e33b693d0bf2b05fa0f2d4599940) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Fixed the large x16 bug icon

## 0.30.0

### Minor Changes

- [#330](https://github.com/cypress-io/cypress-design/pull/330) [`a8dce48`](https://github.com/cypress-io/cypress-design/commit/a8dce4886ea285157b20c7a64a8919817d6429dc) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Add large and small x16 bug icons

## 0.29.0

### Minor Changes

- [#326](https://github.com/cypress-io/cypress-design/pull/326) [`464b91a`](https://github.com/cypress-io/cypress-design/commit/464b91a61b62ca4621a4f6db28e12e61ab1b4b9e) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Add the x16 bug icon

## 0.28.0

### Minor Changes

- [#319](https://github.com/cypress-io/cypress-design/pull/319) [`d8692bc`](https://github.com/cypress-io/cypress-design/commit/d8692bcf16f779417c202a8c2050b0e424576501) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Added clock icon

## 0.27.0

### Minor Changes

- [#308](https://github.com/cypress-io/cypress-design/pull/308) [`630ad4a`](https://github.com/cypress-io/cypress-design/commit/630ad4ae2e6ba65350951949767a4ebdc4c7eb0a) Thanks [@dkasper-was-taken](https://github.com/dkasper-was-taken)! - adding failing (running + failures > 0) status icon for Runs Sidebar

## 0.26.0

### Minor Changes

- [`e0c2e5a`](https://github.com/cypress-io/cypress-design/commit/e0c2e5ad3aefaf0716223d2fa5d23445eeb325af) Thanks [@elevatebart](https://github.com/elevatebart)! - publish source of @cypress-design/icon-registry for sourcemap support

## 0.25.0

### Minor Changes

- [#280](https://github.com/cypress-io/cypress-design/pull/280) [`e390827`](https://github.com/cypress-io/cypress-design/commit/e3908270ece513886c64cebcb78cebe0cd0d8c3d) Thanks [@dkasper-was-taken](https://github.com/dkasper-was-taken)! - adding icon for test replay initiative

### Patch Changes

- Updated dependencies [[`9ec1a81`](https://github.com/cypress-io/cypress-design/commit/9ec1a81cbe0a136bb8bd74b5af968c41615cefbc)]:
  - @cypress-design/css@0.15.0

## 0.24.1

### Patch Changes

- [#234](https://github.com/cypress-io/cypress-design/pull/234) [`ff95963`](https://github.com/cypress-io/cypress-design/commit/ff95963feb7ae5d9eb01e6122e5e411517f105b9) Thanks [@elevatebart](https://github.com/elevatebart)! - allow to use a gradient icon more than once

## 0.24.0

### Minor Changes

- [#240](https://github.com/cypress-io/cypress-design/pull/240) [`7b59812`](https://github.com/cypress-io/cypress-design/commit/7b59812607db7bd563643c84f5cf9c4be52d98b9) Thanks [@elevatebart](https://github.com/elevatebart)! - make 2 icons background transparent by default

## 0.23.0

### Minor Changes

- [#235](https://github.com/cypress-io/cypress-design/pull/235) [`91ff284`](https://github.com/cypress-io/cypress-design/commit/91ff2840f5e4e5a6e28f581732e452237c367daf) Thanks [@tbiethman](https://github.com/tbiethman)! - adding icons for branch review initiative

## 0.22.2

### Patch Changes

- [#219](https://github.com/cypress-io/cypress-design/pull/219) [`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor some typings so eslint passes without warning

- Updated dependencies [[`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f)]:
  - @cypress-design/css@0.13.2

## 0.22.1

### Patch Changes

- [#226](https://github.com/cypress-io/cypress-design/pull/226) [`3412b32`](https://github.com/cypress-io/cypress-design/commit/3412b321283094df19e66f9c2fe37317fe810478) Thanks [@jordanpowell88](https://github.com/jordanpowell88)! - feat(icons): add technology git error icon

## 0.22.0

### Minor Changes

- [#207](https://github.com/cypress-io/cypress-design/pull/207) [`bc28be1`](https://github.com/cypress-io/cypress-design/commit/bc28be1760cf7183bbfb6d66f5362ad10ce22d34) Thanks [@elevatebart](https://github.com/elevatebart)! - add focus-within to each icon

### Patch Changes

- Updated dependencies [[`bc28be1`](https://github.com/cypress-io/cypress-design/commit/bc28be1760cf7183bbfb6d66f5362ad10ce22d34)]:
  - @cypress-design/css@0.13.0

## 0.21.0

### Minor Changes

- [#167](https://github.com/cypress-io/cypress-design/pull/167) [`18399c7`](https://github.com/cypress-io/cypress-design/commit/18399c72a52288c67af0935384430d4e4cd24251) Thanks [@elevatebart](https://github.com/elevatebart)! - add icons shape pieces of heaven (sun & moon)

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

## 0.20.4

### Patch Changes

- [`bfb6a6b`](https://github.com/cypress-io/cypress-design/commit/bfb6a6b2753d461ffb5b58d926a2f83f4f8e92f3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix colors again (forgot fill)

## 0.20.3

### Patch Changes

- [`250bbae`](https://github.com/cypress-io/cypress-design/commit/250bbae4415fe0d5a825ab1bb8d2432a80e0db05) Thanks [@elevatebart](https://github.com/elevatebart)! - fix colors of new image icon

## 0.20.2

### Patch Changes

- [#169](https://github.com/cypress-io/cypress-design/pull/169) [`6f83f1a`](https://github.com/cypress-io/cypress-design/commit/6f83f1a427fc536d3dd7f8ad2e907716e6c7f833) Thanks [@elevatebart](https://github.com/elevatebart)! - add missing icons

## 0.20.1

### Patch Changes

- [#165](https://github.com/cypress-io/cypress-design/pull/165) [`119430b`](https://github.com/cypress-io/cypress-design/commit/119430b2f150a8bcadbb5fcb059d64b6e61043b2) Thanks [@jordanpowell88](https://github.com/jordanpowell88)! - feat(icons): add google chrome beta browser icon

## 0.20.0

### Minor Changes

- [#154](https://github.com/cypress-io/cypress-design/pull/154) [`106b61a`](https://github.com/cypress-io/cypress-design/commit/106b61a97888f956a4c9d235fde5efb4243e1445) Thanks [@ZachJW34](https://github.com/ZachJW34)! - add tassel icon

### Patch Changes

- [`7b4f416`](https://github.com/cypress-io/cypress-design/commit/7b4f4162a0d150aa8cab7ec239faebb58c39464d) Thanks [@elevatebart](https://github.com/elevatebart)! - fix secondary color of object book

## 0.19.0

### Minor Changes

- [`e4a1573`](https://github.com/cypress-io/cypress-design/commit/e4a15730ca59d7ba85ba04b9d39ac6f0e0dfb249) Thanks [@elevatebart](https://github.com/elevatebart)! - add rocket icon

## 0.18.0

### Minor Changes

- [`92c1c4a`](https://github.com/cypress-io/cypress-design/commit/92c1c4a3e4494f8ec6c81ed7570d862b1b36dde1) Thanks [@elevatebart](https://github.com/elevatebart)! - add smartpphone icon

## 0.17.0

### Minor Changes

- [#129](https://github.com/cypress-io/cypress-design/pull/129) [`761dcda`](https://github.com/cypress-io/cypress-design/commit/761dcdad11b986cee6d47451dc7980090a9301b0) Thanks [@mike-plummer](https://github.com/mike-plummer)! - New `technology-dashboard-running` icon

## 0.16.2

### Patch Changes

- [#127](https://github.com/cypress-io/cypress-design/pull/127) [`d2c1baa`](https://github.com/cypress-io/cypress-design/commit/d2c1baa18305a81dba66200aae7a5929e9e36dbf) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: remove svg icon classes

## 0.16.1

### Patch Changes

- [`0e6a3cb`](https://github.com/cypress-io/cypress-design/commit/0e6a3cb5eba893283c01decebf386f4c5fbf0c21) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: avoid clash of ids in svgs

## 0.16.0

### Minor Changes

- [#125](https://github.com/cypress-io/cypress-design/pull/125) [`f40b190`](https://github.com/cypress-io/cypress-design/commit/f40b1902c3ee4d0b4b34e6f46b1ddc4254d94083) Thanks [@elevatebart](https://github.com/elevatebart)! - Update debug icon

## 0.15.0

### Minor Changes

- [#117](https://github.com/cypress-io/cypress-design/pull/117) [`c9a1ffa`](https://github.com/cypress-io/cypress-design/commit/c9a1ffa06027e11e34bbd0c10a242155458052b3) Thanks [@elevatebart](https://github.com/elevatebart)! - Add action-play-video icons

* [#119](https://github.com/cypress-io/cypress-design/pull/119) [`3663e3b`](https://github.com/cypress-io/cypress-design/commit/3663e3badccf0f3db69e62d71178387c12d52d70) Thanks [@amehta265](https://github.com/amehta265)! - feat: Adding size 16 browser and operating system icons

## 0.14.0

### Minor Changes

- [#110](https://github.com/cypress-io/cypress-design/pull/110) [`5a1b046`](https://github.com/cypress-io/cypress-design/commit/5a1b046b4e13234f83f7b88ed4acbc95064fbaca) Thanks [@elevatebart](https://github.com/elevatebart)! - add general grid icons + icon folder dark small

## 0.13.0

### Minor Changes

- [#105](https://github.com/cypress-io/cypress-design/pull/105) [`2f54f5b`](https://github.com/cypress-io/cypress-design/commit/2f54f5b867b60ba5ce2e40fd38870bd65187ba30) Thanks [@elevatebart](https://github.com/elevatebart)! - move animation of running status to SMIL

### Patch Changes

- [#103](https://github.com/cypress-io/cypress-design/pull/103) [`e82d8cb`](https://github.com/cypress-io/cypress-design/commit/e82d8cb60882a379d89f86d1ff7b8f1d5b56ce66) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Change the status icon for noTests; fix some icon colors

## 0.12.1

### Patch Changes

- [#98](https://github.com/cypress-io/cypress-design/pull/98) [`f41d962`](https://github.com/cypress-io/cypress-design/commit/f41d962b3331767e89a74f0dc6ba207b11ff6226) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: status colors should be in status icons

## 0.12.0

### Minor Changes

- [#96](https://github.com/cypress-io/cypress-design/pull/96) [`40da4a4`](https://github.com/cypress-io/cypress-design/commit/40da4a4b4e9210c1ff1c526eed0b74f77df10d55) Thanks [@elevatebart](https://github.com/elevatebart)! - Add missing general icons to the list

  ### General

  - chat-bubble 16px
  - 1X 16px
  - handle vertical 16px

  ### Shapes

  - Lighting 16 + 24
  - Star 16 + 24
  - Heart 16 + 24

  ### Security

  - Shield 16 + 24

  Also, remove a FIXME in the testing-type icon

## 0.11.0

### Minor Changes

- [#92](https://github.com/cypress-io/cypress-design/pull/92) [`3e8ad91`](https://github.com/cypress-io/cypress-design/commit/3e8ad912e5b793fc2cfff5bcb8d9bce94c1210fc) Thanks [@elevatebart](https://github.com/elevatebart)! - Add an icon for the website, e2e solid 24

## 0.10.0

### Minor Changes

- [#87](https://github.com/cypress-io/cypress-design/pull/87) [`f527129`](https://github.com/cypress-io/cypress-design/commit/f5271294ffd1fd392dd82dd9402d9a6d9f7e3145) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Adds download icon

## 0.9.0

### Minor Changes

- [#85](https://github.com/cypress-io/cypress-design/pull/85) [`8efe2d0`](https://github.com/cypress-io/cypress-design/commit/8efe2d078edef4bf597ef7894f0c1112f37cc0ed) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Add icons needed for the marketing site

## 0.8.0

### Minor Changes

- [#79](https://github.com/cypress-io/cypress-design/pull/79) [`c0fce3f`](https://github.com/cypress-io/cypress-design/commit/c0fce3fac8ba37feadf648ac76e0e83b53e91cfc) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Add icons needed for the marketing site

## 0.7.0

### Minor Changes

- [#77](https://github.com/cypress-io/cypress-design/pull/77) [`2008ebd`](https://github.com/cypress-io/cypress-design/commit/2008ebdef09ce917c97179ae305664171baa77ac) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Add new icons needed for marketing site

## 0.6.1

### Patch Changes

- [#68](https://github.com/cypress-io/cypress-design/pull/68) [`8c577fb`](https://github.com/cypress-io/cypress-design/commit/8c577fb0c6a0411cf8218dfe78281834df3d6f13) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: publish `.mjs` files for esm intead of `.js`

## 0.6.0

### Minor Changes

- [#59](https://github.com/cypress-io/cypress-design/pull/59) [`25c6260`](https://github.com/cypress-io/cypress-design/commit/25c62605be573dafafff090b47fb80091b35aea4) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Standardize default colors of icon-dark and icon-light

## 0.5.0

### Minor Changes

- [#52](https://github.com/cypress-io/cypress-design/pull/52) [`43b53eb`](https://github.com/cypress-io/cypress-design/commit/43b53eb6bd10111629239a87374cfcc894eda0e3) Thanks [@mapsandapps](https://github.com/mapsandapps)! - New icons for statuses

### Patch Changes

- [#49](https://github.com/cypress-io/cypress-design/pull/49) [`31aaa18`](https://github.com/cypress-io/cypress-design/commit/31aaa182c8cd415f2884289144f504183e5ab418) Thanks [@elevatebart](https://github.com/elevatebart)! - avoid picking up class/className in icon color classes

* [#56](https://github.com/cypress-io/cypress-design/pull/56) [`0866c65`](https://github.com/cypress-io/cypress-design/commit/0866c654f24c36951c98468d789462748606b428) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: avoid using `delete` to avoid memory leaks

## 0.4.2

### Patch Changes

- [`e3eb9c7`](https://github.com/cypress-io/cypress-design/commit/e3eb9c7fee2d7a6e0a773e85ed4b73be04d83587) Thanks [@elevatebart](https://github.com/elevatebart)! - downgrade typescript to 4.4 for compat with app

## 0.4.1

### Patch Changes

- [`c339ddd`](https://github.com/cypress-io/cypress-design/commit/c339dddb8347ceccdb497a0c2a4dfa3b52947114) Thanks [@elevatebart](https://github.com/elevatebart)! - take into account kebab-cased attributes in the icons plugin

## 0.4.0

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

## 0.3.0

### Minor Changes

- [#29](https://github.com/cypress-io/cypress-design/pull/29) [`69b3327`](https://github.com/cypress-io/cypress-design/commit/69b332757ba3b73d0ae881c5959daa7a2e644fe0) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Add several icons

### Patch Changes

- [#33](https://github.com/cypress-io/cypress-design/pull/33) [`5f9cf10`](https://github.com/cypress-io/cypress-design/commit/5f9cf10ff4709fcd7d322c2dc5dbc676473b433e) Thanks [@elevatebart](https://github.com/elevatebart)! - allow color white & black to be used for icons

## 0.2.0

### Minor Changes

- [`efb31b3`](https://github.com/cypress-io/cypress-design/commit/efb31b35d9c84b922a20ae46afa583f0b5849b41) Thanks [@elevatebart](https://github.com/elevatebart)! - Export the WindiColor and iconId types

## 0.1.1

### Patch Changes

- [`2cee198`](https://github.com/cypress-io/cypress-design/commit/2cee198ab801f4b149d323a1bdff1e760a95c81d) Thanks [@elevatebart](https://github.com/elevatebart)! - add missing camelcase dependency

## 0.1.0

### Minor Changes

- [#10](https://github.com/cypress-io/cypress-design/pull/10) [`e20eea8`](https://github.com/cypress-io/cypress-design/commit/e20eea84375b7f4bd3a15a80fce3bdbfcb327981) Thanks [@elevatebart](https://github.com/elevatebart)! - Creation of the shared icon library
