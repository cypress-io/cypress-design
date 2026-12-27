# @cypress-design/constants-button

## 1.13.0

### Minor Changes

- [#871](https://github.com/cypress-io/cypress-design/pull/871) [`fb835f0`](https://github.com/cypress-io/cypress-design/commit/fb835f029ec46012de37664b00957450f86b6a51) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add `loading` and `asChild` to the React Button. `loading` blocks the button with `aria-disabled` (so a keyboard user keeps focus), sets `aria-busy`, and centers a spinning loading icon over the content without changing the button's width. The button keeps its variant's colors while loading, so the icon meets the 3:1 contrast minimum. `constants-button` adds the `aria-disabled:` versions of each variant's disabled styles, for disabled `asChild` children. `asChild` gives the button's classes, props, and ref to its only child, so a router link such as React Router's `Link` looks and behaves like a Button.

## 1.12.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.12.0

### Minor Changes

- [#637](https://github.com/cypress-io/cypress-design/pull/637) [`b8eb190`](https://github.com/cypress-io/cypress-design/commit/b8eb190c3dde062622bdb65efc6a29d45c564639) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding purple-dark-mode button

## 1.11.0

### Minor Changes

- [#622](https://github.com/cypress-io/cypress-design/pull/622) [`9f4e9e8`](https://github.com/cypress-io/cypress-design/commit/9f4e9e86adf2ccab6cf8cb1492faf683a7473ba3) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline-purple-dark-mode button

## 1.10.0

### Minor Changes

- [#616](https://github.com/cypress-io/cypress-design/pull/616) [`378cd75`](https://github.com/cypress-io/cypress-design/commit/378cd7540b86ef1c6219ffdd3c281307811c28f7) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding indigo-dark dark mode variation button

## 1.9.0

### Minor Changes

- [#591](https://github.com/cypress-io/cypress-design/pull/591) [`5e64008`](https://github.com/cypress-io/cypress-design/commit/5e640086b16ca03966e86f8a4b9ad371bc1e7287) Thanks [@mabela416](https://github.com/mabela416)! - Add disabled-dark-mode variant

## 1.8.0

### Minor Changes

- [#570](https://github.com/cypress-io/cypress-design/pull/570) [`e28b36d`](https://github.com/cypress-io/cypress-design/commit/e28b36d6d174a9949d7782613e3fc9e84ef7a963) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Added new Button variants for outline-jade-light, outline-jade-dark, and outline-teal-dark

## 1.7.0

### Minor Changes

- [#560](https://github.com/cypress-io/cypress-design/pull/560) [`eab53c8`](https://github.com/cypress-io/cypress-design/commit/eab53c8061b0675793c6623ccdd6ad4acf969210) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Updating disabled states for buttons: outline-indigo, outline-purple, outline-red, outline-gray-dark, outline-orange-dark, outline-orange-light

## 1.6.0

### Minor Changes

- [#557](https://github.com/cypress-io/cypress-design/pull/557) [`08acf5c`](https://github.com/cypress-io/cypress-design/commit/08acf5cbecf9cb9962ee7e96910438dd9daa3835) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline-indigo-dark-mode button.

## 1.5.0

### Minor Changes

- [#553](https://github.com/cypress-io/cypress-design/pull/553) [`a9b1d4f`](https://github.com/cypress-io/cypress-design/commit/a9b1d4fd04f58142096ec6096407a0d70691bf0c) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline-red-dark-mode, red-dark-mode and ouline-jade-dark-mode buttons

## 1.4.0

### Minor Changes

- [#538](https://github.com/cypress-io/cypress-design/pull/538) [`c3066a2`](https://github.com/cypress-io/cypress-design/commit/c3066a2ca4665270067b4c8dabe04bc8ecd470b3) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline-orange-dark and outline-orange-light buttons

## 1.3.0

### Minor Changes

- [#527](https://github.com/cypress-io/cypress-design/pull/527) [`0add397`](https://github.com/cypress-io/cypress-design/commit/0add397b0400c05e69ef463f63c59eecba272a2e) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - update button constants for button

## 1.2.0

### Minor Changes

- [#513](https://github.com/cypress-io/cypress-design/pull/513) [`f59a5b4`](https://github.com/cypress-io/cypress-design/commit/f59a5b46f66a5ca5869d8aad3c5ecba532885dce) Thanks [@emilmilanov](https://github.com/emilmilanov)! - Adding outline tertiary button

## 1.1.0

### Minor Changes

- [#507](https://github.com/cypress-io/cypress-design/pull/507) [`f78d091`](https://github.com/cypress-io/cypress-design/commit/f78d0918b184f051e9bbb9373e2130b8aac6c7d4) Thanks [@karlsnyder0](https://github.com/karlsnyder0)! - Add outline red button

## 1.0.1

### Patch Changes

- [`d334590`](https://github.com/cypress-io/cypress-design/commit/d33459005ee80d2dc91b2d597be50a10dc095e5d) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver mjs with cjs

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

## 0.1.8

### Patch Changes

- [`04f8d3e`](https://github.com/cypress-io/cypress-design/commit/04f8d3e68b7d222e89897d9ca046f98034ece1a6) Thanks [@elevatebart](https://github.com/elevatebart)! - add bg white to outline-disabled

## 0.1.7

### Patch Changes

- [`29703c4`](https://github.com/cypress-io/cypress-design/commit/29703c4d4d8fbb4f742bf57fb7577b41174a6590) Thanks [@elevatebart](https://github.com/elevatebart)! - fix height and width of buttons to match the size of non-square buttons

## 0.1.6

### Patch Changes

- [#426](https://github.com/cypress-io/cypress-design/pull/426) [`1be8175`](https://github.com/cypress-io/cypress-design/commit/1be81756d9e99f5d498e1f62d0dc76cb492b420b) Thanks [@elevatebart](https://github.com/elevatebart)! - add square-button

## 0.1.5

### Patch Changes

- [`c1877d3`](https://github.com/cypress-io/cypress-design/commit/c1877d3cc8795f5b23617f38d82295f60e4e0b61) Thanks [@elevatebart](https://github.com/elevatebart)! - fix disabled state of button
  - add an `outline-disabled` variant
  - make all outline variants get disabled with the `outline-disabled` variant
  - remove hover ring on disabled buttons

## 0.1.4

### Patch Changes

- [#366](https://github.com/cypress-io/cypress-design/pull/366) [`3a48cc3`](https://github.com/cypress-io/cypress-design/commit/3a48cc327666f1a3b067263a24dd13a3ba1f3b1e) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - add min-height to button css classes

## 0.1.3

### Patch Changes

- [`28863db`](https://github.com/cypress-io/cypress-design/commit/28863dbcf9dc6a9215583efce0a185133e377fc0) Thanks [@elevatebart](https://github.com/elevatebart)! - button should have a width by default

## 0.1.2

### Patch Changes

- [`070ab43`](https://github.com/cypress-io/cypress-design/commit/070ab43c7de2fa816b31052e887f85411ae02e62) Thanks [@elevatebart](https://github.com/elevatebart)! - add w-fit and restore flex

## 0.1.1

### Patch Changes

- [`5153571`](https://github.com/cypress-io/cypress-design/commit/5153571c6cf83960692834d27974d7293303a273) Thanks [@elevatebart](https://github.com/elevatebart)! - use inline-flex instead of flex to avoid superwide links

## 0.1.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports
