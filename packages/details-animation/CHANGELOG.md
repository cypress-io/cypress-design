# @cypress-design/details-animation

## 1.1.0

### Minor Changes

- [#877](https://github.com/cypress-io/cypress-design/pull/877) [`0df2fe4`](https://github.com/cypress-io/cypress-design/commit/0df2fe4a305a6c910b1dc082af862cbee0025051) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - Add `setOpen(open)`, which opens or closes the element without animating and stops any animation under way. Closing within a frame of opening now sticks, where the opening animation used to start anyway and leave the element open.

  Also fixes:

  - Reopening an element no longer clears a selected radio button inside it, and measures an open exclusive `<details name>` inside it at its open height.
  - Reopening in the last frame of a closing no longer leaves the element closed for a moment, and clicking twice more while it closes leaves it closed.
  - Where `Element.animate` is missing, as in jsdom, a click opens or closes the element without animating instead of throwing.

## 1.0.1

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

## 0.1.2

### Patch Changes

- [#340](https://github.com/cypress-io/cypress-design/pull/340) [`1c85485`](https://github.com/cypress-io/cypress-design/commit/1c85485e7b1b5d36d8b65a80f78f7313e389bf10) Thanks [@elevatebart](https://github.com/elevatebart)! - proper sourcemaps for ts files

## 0.1.1

### Patch Changes

- [`a385f5c`](https://github.com/cypress-io/cypress-design/commit/a385f5cec36f25c030ffbfb833fdb677270993e5) Thanks [@elevatebart](https://github.com/elevatebart)! - fix import of details animation with vite 4

## 0.1.0

### Minor Changes

- [#178](https://github.com/cypress-io/cypress-design/pull/178) [`d0de778`](https://github.com/cypress-io/cypress-design/commit/d0de77843adb87d8f4804219c6dca8f45b15c650) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver new docs and improved components

## 0.0.1

### Patch Changes

- [#74](https://github.com/cypress-io/cypress-design/pull/74) [`6d8b6fd`](https://github.com/cypress-io/cypress-design/commit/6d8b6fd763b0389d748884c35f4ff6dd73724977) Thanks [@elevatebart](https://github.com/elevatebart)! - create package details-animation
