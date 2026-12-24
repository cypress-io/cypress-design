# @cypress-design/constants-modal

## 1.2.0

### Minor Changes

- [#858](https://github.com/cypress-io/cypress-design/pull/858) [`136a922`](https://github.com/cypress-io/cypress-design/commit/136a922156d7f6e79ce45eff4cdb468f321829b7) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Adds `createFocusReturn`, which records the element focused when a modal opens and returns focus to it on close. `disableBodyScroll` and `freeBodyScroll` now count locks on `<body>`, so the page stays locked until every open modal frees it, even when the modals come from different copies of this version or later, and a free with no lock held does nothing. Copies built before this release keep their own state and still unlock the page when their modal closes.

## 1.1.0

### Minor Changes

- [#831](https://github.com/cypress-io/cypress-design/pull/831) [`074650d`](https://github.com/cypress-io/cypress-design/commit/074650d9d25188af305730dd35d9a0cd280dd521) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Adds `ClassModalSizes`, the `ModalSize` type and `ClassFooter` for the modal sizes and footer.

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.0.1

### Patch Changes

- [`d334590`](https://github.com/cypress-io/cypress-design/commit/d33459005ee80d2dc91b2d597be50a10dc095e5d) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver mjs with cjs

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

### Patch Changes

- Updated dependencies [[`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87)]:
  - @cypress-design/css@1.0.0

## 0.3.0

### Minor Changes

- [#351](https://github.com/cypress-io/cypress-design/pull/351) [`98322c8`](https://github.com/cypress-io/cypress-design/commit/98322c8ca62a62f3462457704a0d3a06beb84be2) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: build dialog using dialog html

## 0.2.1

### Patch Changes

- [`0cfefea`](https://github.com/cypress-io/cypress-design/commit/0cfefea3e1f89892309d3c46cec3c1e55bcaaa8c) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver modal constants remove private:true

## 0.2.0

### Minor Changes

- [#281](https://github.com/cypress-io/cypress-design/pull/281) [`9ec1a81`](https://github.com/cypress-io/cypress-design/commit/9ec1a81cbe0a136bb8bd74b5af968c41615cefbc) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - update visuals of a modal

### Patch Changes

- Updated dependencies [[`9ec1a81`](https://github.com/cypress-io/cypress-design/commit/9ec1a81cbe0a136bb8bd74b5af968c41615cefbc)]:
  - @cypress-design/css@0.15.0

## 0.1.0

### Minor Changes

- [#270](https://github.com/cypress-io/cypress-design/pull/270) [`2200d4f`](https://github.com/cypress-io/cypress-design/commit/2200d4fcca11f40509051e942b0eea22e5ec38b1) Thanks [@elevatebart](https://github.com/elevatebart)! - add fullscreen prop to modal

## 0.0.2

### Patch Changes

- [#228](https://github.com/cypress-io/cypress-design/pull/228) [`3c5e87e`](https://github.com/cypress-io/cypress-design/commit/3c5e87e56937be486c10c928170ee7b64eb622c6) Thanks [@elevatebart](https://github.com/elevatebart)! - creation of modal component

- Updated dependencies [[`3c5e87e`](https://github.com/cypress-io/cypress-design/commit/3c5e87e56937be486c10c928170ee7b64eb622c6)]:
  - @cypress-design/css@0.13.4
