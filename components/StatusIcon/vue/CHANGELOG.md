# @cypress-design/vue-statusicon

## 1.0.4

### Patch Changes

- [#833](https://github.com/cypress-io/cypress-design/pull/833) [`f10b15a`](https://github.com/cypress-io/cypress-design/commit/f10b15a94545a1d4a8684ac9df77434364552c0c) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Deprecate the Vue packages. This is their final release: they get no further updates, and the Cypress Design System continues with React only. Each README and package description points to the matching `@cypress-design/react-*` package.

- Updated dependencies [[`f10b15a`](https://github.com/cypress-io/cypress-design/commit/f10b15a94545a1d4a8684ac9df77434364552c0c)]:
  - @cypress-design/vue-icon@3.6.1

## 1.0.3

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.0.2

### Patch Changes

- [#730](https://github.com/cypress-io/cypress-design/pull/730) [`218898a`](https://github.com/cypress-io/cypress-design/commit/218898a2137faf409b7bed8190ffae646264e26f) Thanks [@emilmilanov](https://github.com/emilmilanov)! - StatusIcon (Vue): `SolidStatusIcon`, `OutlineStatusIcon` and `SimpleStatusIcon` default `size` to `'24'`, like React. Leaving `size` out used to throw during render and take down the app. A `size`/`status` pair with no icon asset now renders nothing instead of throwing.

## 1.0.1

### Patch Changes

- [#719](https://github.com/cypress-io/cypress-design/pull/719) [`f9ee6ab`](https://github.com/cypress-io/cypress-design/commit/f9ee6abd21606fc192bc48a231f055deec94451a) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Fix the errored/timedOut/overLimit/noTests status icon's circle radius reaching all the way to the SVG's edge (0–16, no margin) instead of matching every other status icon's inset circle (radius 5–7, a 1px margin from the edge).

- Updated dependencies [[`f9ee6ab`](https://github.com/cypress-io/cypress-design/commit/f9ee6abd21606fc192bc48a231f055deec94451a)]:
  - @cypress-design/icon-registry@3.3.1
  - @cypress-design/vue-icon@3.3.1

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

### Patch Changes

- Updated dependencies [[`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87)]:
  - @cypress-design/vue-icon@1.0.0
  - @cypress-design/constants-statusicon@1.0.0
  - @cypress-design/icon-registry@1.0.0

## 0.5.7

### Patch Changes

- Updated dependencies [[`04bd296`](https://github.com/cypress-io/cypress-design/commit/04bd296f515ad300450deb2f838dc3ac6bae26f7)]:
  - @cypress-design/icon-registry@0.34.0
  - @cypress-design/vue-icon@0.32.0

## 0.5.6

### Patch Changes

- Updated dependencies [[`17ce6d9`](https://github.com/cypress-io/cypress-design/commit/17ce6d9421ea37235058e5ca26b4e244d5d5b335)]:
  - @cypress-design/icon-registry@0.33.0
  - @cypress-design/vue-icon@0.31.0

## 0.5.5

### Patch Changes

- Updated dependencies [[`24d343f`](https://github.com/cypress-io/cypress-design/commit/24d343f8c7c4acce6192b357df16c639ec316a44)]:
  - @cypress-design/vue-icon@0.30.0
  - @cypress-design/icon-registry@0.32.0

## 0.5.4

### Patch Changes

- Updated dependencies [[`a182e57`](https://github.com/cypress-io/cypress-design/commit/a182e57e1da4e33b693d0bf2b05fa0f2d4599940)]:
  - @cypress-design/icon-registry@0.31.0
  - @cypress-design/vue-icon@0.29.0

## 0.5.3

### Patch Changes

- Updated dependencies [[`a8dce48`](https://github.com/cypress-io/cypress-design/commit/a8dce4886ea285157b20c7a64a8919817d6429dc)]:
  - @cypress-design/icon-registry@0.30.0
  - @cypress-design/vue-icon@0.28.0

## 0.5.2

### Patch Changes

- Updated dependencies [[`464b91a`](https://github.com/cypress-io/cypress-design/commit/464b91a61b62ca4621a4f6db28e12e61ab1b4b9e)]:
  - @cypress-design/icon-registry@0.29.0
  - @cypress-design/vue-icon@0.27.0

## 0.5.1

### Patch Changes

- Updated dependencies [[`d8692bc`](https://github.com/cypress-io/cypress-design/commit/d8692bcf16f779417c202a8c2050b0e424576501)]:
  - @cypress-design/vue-icon@0.26.0
  - @cypress-design/icon-registry@0.28.0

## 0.5.0

### Minor Changes

- [#313](https://github.com/cypress-io/cypress-design/pull/313) [`d4af670`](https://github.com/cypress-io/cypress-design/commit/d4af670a92c411c897a547ab26ad72bd6ac07f54) Thanks [@elevatebart](https://github.com/elevatebart)! - add Failing icon to StatusIcon

### Patch Changes

- Updated dependencies [[`d4af670`](https://github.com/cypress-io/cypress-design/commit/d4af670a92c411c897a547ab26ad72bd6ac07f54)]:
  - @cypress-design/constants-statusicon@0.2.0

## 0.4.12

### Patch Changes

- Updated dependencies [[`630ad4a`](https://github.com/cypress-io/cypress-design/commit/630ad4ae2e6ba65350951949767a4ebdc4c7eb0a)]:
  - @cypress-design/vue-icon@0.25.0
  - @cypress-design/icon-registry@0.27.0

## 0.4.11

### Patch Changes

- [`a27e322`](https://github.com/cypress-io/cypress-design/commit/a27e322145deb966537d47f32a0b3239c45d6cdb) Thanks [@elevatebart](https://github.com/elevatebart)! - continue compat with Vue 3.2

## 0.4.10

### Patch Changes

- Updated dependencies [[`e0c2e5a`](https://github.com/cypress-io/cypress-design/commit/e0c2e5ad3aefaf0716223d2fa5d23445eeb325af), [`9365cdb`](https://github.com/cypress-io/cypress-design/commit/9365cdbe153f4b2d2243f3183513d24d1215de03)]:
  - @cypress-design/icon-registry@0.26.0
  - @cypress-design/vue-icon@0.24.2

## 0.4.9

### Patch Changes

- Updated dependencies [[`e390827`](https://github.com/cypress-io/cypress-design/commit/e3908270ece513886c64cebcb78cebe0cd0d8c3d)]:
  - @cypress-design/vue-icon@0.24.0
  - @cypress-design/icon-registry@0.25.0

## 0.4.8

### Patch Changes

- [#234](https://github.com/cypress-io/cypress-design/pull/234) [`ff95963`](https://github.com/cypress-io/cypress-design/commit/ff95963feb7ae5d9eb01e6122e5e411517f105b9) Thanks [@elevatebart](https://github.com/elevatebart)! - allow to use a gradient icon more than once

- Updated dependencies [[`ff95963`](https://github.com/cypress-io/cypress-design/commit/ff95963feb7ae5d9eb01e6122e5e411517f105b9)]:
  - @cypress-design/vue-icon@0.23.2
  - @cypress-design/icon-registry@0.24.1

## 0.4.7

### Patch Changes

- [#245](https://github.com/cypress-io/cypress-design/pull/245) [`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171) Thanks [@elevatebart](https://github.com/elevatebart)! - use tailwind to rollup classes in the final package

- Updated dependencies [[`d52d023`](https://github.com/cypress-io/cypress-design/commit/d52d02301bb851d514661a8c258d0c4ae5baf171)]:
  - @cypress-design/vue-icon@0.23.1

## 0.4.6

### Patch Changes

- Updated dependencies [[`7b59812`](https://github.com/cypress-io/cypress-design/commit/7b59812607db7bd563643c84f5cf9c4be52d98b9)]:
  - @cypress-design/icon-registry@0.24.0
  - @cypress-design/vue-icon@0.23.0

## 0.4.5

### Patch Changes

- Updated dependencies [[`91ff284`](https://github.com/cypress-io/cypress-design/commit/91ff2840f5e4e5a6e28f581732e452237c367daf)]:
  - @cypress-design/icon-registry@0.23.0
  - @cypress-design/vue-icon@0.22.4

## 0.4.4

### Patch Changes

- [#219](https://github.com/cypress-io/cypress-design/pull/219) [`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor some typings so eslint passes without warning

- Updated dependencies [[`0a4ce3b`](https://github.com/cypress-io/cypress-design/commit/0a4ce3bb55b9ab0510f7fb9ba207d5fdc3cb723f)]:
  - @cypress-design/vue-icon@0.22.3
  - @cypress-design/icon-registry@0.22.2

## 0.4.3

### Patch Changes

- [`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3) Thanks [@elevatebart](https://github.com/elevatebart)! - fix wind-keep plugin

- Updated dependencies [[`08ba16d`](https://github.com/cypress-io/cypress-design/commit/08ba16da4a8663676ee96ac4950938857bd0d9a3)]:
  - @cypress-design/vue-icon@0.22.1

## 0.4.2

### Patch Changes

- Updated dependencies [[`bc28be1`](https://github.com/cypress-io/cypress-design/commit/bc28be1760cf7183bbfb6d66f5362ad10ce22d34)]:
  - @cypress-design/icon-registry@0.22.0
  - @cypress-design/vue-icon@0.22.0

## 0.4.1

### Patch Changes

- [`63ea78a`](https://github.com/cypress-io/cypress-design/commit/63ea78af2062fd5e3fb8c61fa4bcf85fd95e803b) Thanks [@elevatebart](https://github.com/elevatebart)! - add constants package to dependencies

## 0.4.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports

### Patch Changes

- Updated dependencies [[`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0)]:
  - @cypress-design/vue-icon@0.21.0

## 0.3.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

### Patch Changes

- Updated dependencies [[`18399c7`](https://github.com/cypress-io/cypress-design/commit/18399c72a52288c67af0935384430d4e4cd24251), [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650)]:
  - @cypress-design/vue-icon@0.20.0
  - @cypress-design/icon-registry@0.21.0

## 0.2.6

### Patch Changes

- Updated dependencies [[`d6fd350`](https://github.com/cypress-io/cypress-design/commit/d6fd350232984e5eff26c76ca29e235c58da0982)]:
  - @cypress-design/vue-icon@0.19.0

## 0.2.5

### Patch Changes

- [#164](https://github.com/cypress-io/cypress-design/pull/164) [`4fd951a`](https://github.com/cypress-io/cypress-design/commit/4fd951a39335900da2508beef9b3565a6f8f9518) Thanks [@elevatebart](https://github.com/elevatebart)! - fix: update active buttons borders

- Updated dependencies [[`6f83f1a`](https://github.com/cypress-io/cypress-design/commit/6f83f1a427fc536d3dd7f8ad2e907716e6c7f833)]:
  - @cypress-design/icon-registry@0.20.2

## 0.2.4

### Patch Changes

- Updated dependencies [[`106b61a`](https://github.com/cypress-io/cypress-design/commit/106b61a97888f956a4c9d235fde5efb4243e1445), [`7b4f416`](https://github.com/cypress-io/cypress-design/commit/7b4f4162a0d150aa8cab7ec239faebb58c39464d)]:
  - @cypress-design/icon-registry@0.20.0
  - @cypress-design/vue-icon@0.18.0

## 0.2.3

### Patch Changes

- Updated dependencies [[`e4a1573`](https://github.com/cypress-io/cypress-design/commit/e4a15730ca59d7ba85ba04b9d39ac6f0e0dfb249)]:
  - @cypress-design/vue-icon@0.17.0
  - @cypress-design/icon-registry@0.19.0

## 0.2.2

### Patch Changes

- Updated dependencies [[`92c1c4a`](https://github.com/cypress-io/cypress-design/commit/92c1c4a3e4494f8ec6c81ed7570d862b1b36dde1)]:
  - @cypress-design/vue-icon@0.16.0
  - @cypress-design/icon-registry@0.18.0

## 0.2.1

### Patch Changes

- Updated dependencies [[`761dcda`](https://github.com/cypress-io/cypress-design/commit/761dcdad11b986cee6d47451dc7980090a9301b0)]:
  - @cypress-design/vue-icon@0.15.0
  - @cypress-design/icon-registry@0.17.0

## 0.2.0

### Minor Changes

- [#125](https://github.com/cypress-io/cypress-design/pull/125) [`f40b190`](https://github.com/cypress-io/cypress-design/commit/f40b1902c3ee4d0b4b34e6f46b1ddc4254d94083) Thanks [@elevatebart](https://github.com/elevatebart)! - expose the statustype to avoid reaching down to constants

### Patch Changes

- Updated dependencies [[`f40b190`](https://github.com/cypress-io/cypress-design/commit/f40b1902c3ee4d0b4b34e6f46b1ddc4254d94083)]:
  - @cypress-design/icon-registry@0.16.0
  - @cypress-design/vue-icon@0.14.0

## 0.1.4

### Patch Changes

- [#120](https://github.com/cypress-io/cypress-design/pull/120) [`09d62b5`](https://github.com/cypress-io/cypress-design/commit/09d62b5281bc4a587995bc48f6053d70375c2e07) Thanks [@elevatebart](https://github.com/elevatebart)! - publish the types with the right root

## 0.1.3

### Patch Changes

- Updated dependencies [[`c9a1ffa`](https://github.com/cypress-io/cypress-design/commit/c9a1ffa06027e11e34bbd0c10a242155458052b3), [`3663e3b`](https://github.com/cypress-io/cypress-design/commit/3663e3badccf0f3db69e62d71178387c12d52d70)]:
  - @cypress-design/icon-registry@0.15.0
  - @cypress-design/vue-icon@0.13.0

## 0.1.2

### Patch Changes

- Updated dependencies [[`5a1b046`](https://github.com/cypress-io/cypress-design/commit/5a1b046b4e13234f83f7b88ed4acbc95064fbaca), [`5a1b046`](https://github.com/cypress-io/cypress-design/commit/5a1b046b4e13234f83f7b88ed4acbc95064fbaca)]:
  - @cypress-design/icon-registry@0.14.0
  - @cypress-design/vue-icon@0.12.1

## 0.1.1

### Patch Changes

- [#106](https://github.com/cypress-io/cypress-design/pull/106) [`271af48`](https://github.com/cypress-io/cypress-design/commit/271af48c5ed9bc4004a60e5cfef871e614ced4e2) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Fix types file location

## 0.1.0

### Minor Changes

- [#105](https://github.com/cypress-io/cypress-design/pull/105) [`2f54f5b`](https://github.com/cypress-io/cypress-design/commit/2f54f5b867b60ba5ce2e40fd38870bd65187ba30) Thanks [@elevatebart](https://github.com/elevatebart)! - move animation of running status to SMIL

### Patch Changes

- [#103](https://github.com/cypress-io/cypress-design/pull/103) [`e82d8cb`](https://github.com/cypress-io/cypress-design/commit/e82d8cb60882a379d89f86d1ff7b8f1d5b56ce66) Thanks [@mapsandapps](https://github.com/mapsandapps)! - Change the status icon for noTests; fix some icon colors

- Updated dependencies [[`2f54f5b`](https://github.com/cypress-io/cypress-design/commit/2f54f5b867b60ba5ce2e40fd38870bd65187ba30), [`e82d8cb`](https://github.com/cypress-io/cypress-design/commit/e82d8cb60882a379d89f86d1ff7b8f1d5b56ce66)]:
  - @cypress-design/vue-icon@0.12.0
  - @cypress-design/icon-registry@0.13.0

## 0.0.10

### Patch Changes

- [#98](https://github.com/cypress-io/cypress-design/pull/98) [`f41d962`](https://github.com/cypress-io/cypress-design/commit/f41d962b3331767e89a74f0dc6ba207b11ff6226) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: status colors should be in status icons

- Updated dependencies [[`f41d962`](https://github.com/cypress-io/cypress-design/commit/f41d962b3331767e89a74f0dc6ba207b11ff6226)]:
  - @cypress-design/vue-icon@0.11.1
  - @cypress-design/icon-registry@0.12.1

## 0.0.9

### Patch Changes

- Updated dependencies [[`40da4a4`](https://github.com/cypress-io/cypress-design/commit/40da4a4b4e9210c1ff1c526eed0b74f77df10d55)]:
  - @cypress-design/icon-registry@0.12.0
  - @cypress-design/vue-icon@0.11.0

## 0.0.8

### Patch Changes

- Updated dependencies [[`3e8ad91`](https://github.com/cypress-io/cypress-design/commit/3e8ad912e5b793fc2cfff5bcb8d9bce94c1210fc)]:
  - @cypress-design/icon-registry@0.11.0
  - @cypress-design/vue-icon@0.10.0

## 0.0.7

### Patch Changes

- Updated dependencies [[`f527129`](https://github.com/cypress-io/cypress-design/commit/f5271294ffd1fd392dd82dd9402d9a6d9f7e3145)]:
  - @cypress-design/icon-registry@0.10.0
  - @cypress-design/vue-icon@0.9.0

## 0.0.6

### Patch Changes

- Updated dependencies [[`8efe2d0`](https://github.com/cypress-io/cypress-design/commit/8efe2d078edef4bf597ef7894f0c1112f37cc0ed)]:
  - @cypress-design/icon-registry@0.9.0
  - @cypress-design/vue-icon@0.8.0

## 0.0.5

### Patch Changes

- Updated dependencies [[`c0fce3f`](https://github.com/cypress-io/cypress-design/commit/c0fce3fac8ba37feadf648ac76e0e83b53e91cfc)]:
  - @cypress-design/icon-registry@0.8.0
  - @cypress-design/vue-icon@0.7.0

## 0.0.4

### Patch Changes

- Updated dependencies [[`2008ebd`](https://github.com/cypress-io/cypress-design/commit/2008ebdef09ce917c97179ae305664171baa77ac)]:
  - @cypress-design/icon-registry@0.7.0
  - @cypress-design/vue-icon@0.6.0

## 0.0.3

### Patch Changes

- [#68](https://github.com/cypress-io/cypress-design/pull/68) [`8c577fb`](https://github.com/cypress-io/cypress-design/commit/8c577fb0c6a0411cf8218dfe78281834df3d6f13) Thanks [@elevatebart](https://github.com/elevatebart)! - feat: publish `.mjs` files for esm intead of `.js`

- Updated dependencies [[`8c577fb`](https://github.com/cypress-io/cypress-design/commit/8c577fb0c6a0411cf8218dfe78281834df3d6f13)]:
  - @cypress-design/vue-icon@0.5.2
  - @cypress-design/icon-registry@0.6.1

## 0.0.2

### Patch Changes

- Updated dependencies [[`25c6260`](https://github.com/cypress-io/cypress-design/commit/25c62605be573dafafff090b47fb80091b35aea4)]:
  - @cypress-design/icon-registry@0.6.0
  - @cypress-design/vue-icon@0.5.1

## 0.0.1

### Patch Changes

- [#52](https://github.com/cypress-io/cypress-design/pull/52) [`43b53eb`](https://github.com/cypress-io/cypress-design/commit/43b53eb6bd10111629239a87374cfcc894eda0e3) Thanks [@mapsandapps](https://github.com/mapsandapps)! - New icons for statuses

- Updated dependencies [[`31aaa18`](https://github.com/cypress-io/cypress-design/commit/31aaa182c8cd415f2884289144f504183e5ab418), [`ccd8f9a`](https://github.com/cypress-io/cypress-design/commit/ccd8f9a8feb624c0a52deaa9754c76969f43fc1e), [`0866c65`](https://github.com/cypress-io/cypress-design/commit/0866c654f24c36951c98468d789462748606b428), [`43b53eb`](https://github.com/cypress-io/cypress-design/commit/43b53eb6bd10111629239a87374cfcc894eda0e3)]:
  - @cypress-design/icon-registry@0.5.0
  - @cypress-design/vue-icon@0.5.0
