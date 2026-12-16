# @cypress-design/constants-statusicon

## 1.1.0

### Minor Changes

- [#859](https://github.com/cypress-io/cypress-design/pull/859) [`0c9d0b8`](https://github.com/cypress-io/cypress-design/commit/0c9d0b88d36def738461334a817e44a0d9993a91) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - The running and failing icon markup no longer carries its own `<style>`. If you render this markup yourself, call `ensureIconAnimationStyles()` from `@cypress-design/icon-registry` so the icons keep animating.

## 1.0.4

### Patch Changes

- [#853](https://github.com/cypress-io/cypress-design/pull/853) [`af7065a`](https://github.com/cypress-io/cypress-design/commit/af7065a3b119906f2fe30c54d96dbc8527b7c72d) Thanks [@jennifer-shehane](https://github.com/jennifer-shehane)! - The `running` and `failing` status icons now animate with a CSS transform instead of SMIL `<animate>`, so the browser runs the animation off the main thread rather than restyling and repainting the page every frame. The animation stops under `prefers-reduced-motion: reduce`. The CSS travels inside each icon's SVG, so pages that don't load the design system's CSS get it too. The icons look and spin the same, and their color props work as before.

## 1.0.3

### Patch Changes

- [#827](https://github.com/cypress-io/cypress-design/pull/827) [`084baf0`](https://github.com/cypress-io/cypress-design/commit/084baf024c16a12c2362dcb6e8d69c143b793e41) Thanks [@baus](https://github.com/baus)! - Publish through npm trusted publishing, so this release carries npm provenance: a signed record that GitHub Actions built it from this repository.

## 1.0.2

### Patch Changes

- [#719](https://github.com/cypress-io/cypress-design/pull/719) [`f9ee6ab`](https://github.com/cypress-io/cypress-design/commit/f9ee6abd21606fc192bc48a231f055deec94451a) Thanks [@ryanjwilke](https://github.com/ryanjwilke)! - Fix the errored/timedOut/overLimit/noTests status icon's circle radius reaching all the way to the SVG's edge (0–16, no margin) instead of matching every other status icon's inset circle (radius 5–7, a 1px margin from the edge).

## 1.0.1

### Patch Changes

- [`d334590`](https://github.com/cypress-io/cypress-design/commit/d33459005ee80d2dc91b2d597be50a10dc095e5d) Thanks [@elevatebart](https://github.com/elevatebart)! - deliver mjs with cjs

## 1.0.0

### Major Changes

- [`63fb4d9`](https://github.com/cypress-io/cypress-design/commit/63fb4d9e60f6c56c563d17e3b983d0ebd25e0e87) Thanks [@elevatebart](https://github.com/elevatebart)! - Create 1.0

## 0.2.0

### Minor Changes

- [#313](https://github.com/cypress-io/cypress-design/pull/313) [`d4af670`](https://github.com/cypress-io/cypress-design/commit/d4af670a92c411c897a547ab26ad72bd6ac07f54) Thanks [@elevatebart](https://github.com/elevatebart)! - add Failing icon to StatusIcon

## 0.1.0

### Minor Changes

- [#196](https://github.com/cypress-io/cypress-design/pull/196) [`fc6d9e4`](https://github.com/cypress-io/cypress-design/commit/fc6d9e4fedcc01fa8e01b868b0fa66d8895c37d0) Thanks [@elevatebart](https://github.com/elevatebart)! - refactor: avoid constants relative imports
