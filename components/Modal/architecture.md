---
name: components/Modal/architecture
description: "How Modal is built: file layout, preflight independence, size presets, class merging, the footer, how Escape and backdrop clicks close (or don't), the title's accessible name, focus return and the scroll lock (React), the close button focus ring, type bundling, and why there are no Percy snapshots. Fetch alongside instructions.md when changing Modal; skip when only using it."
---

# Modal: architecture

For usage, see [instructions.md](https://design.cypress.io/agents/components/Modal/instructions.md).

## File layout

```text
components/Modal/
  constants/src/index.ts   class strings, ClassModalSizes, ModalSize
  constants/src/bodyScroll.ts   page scroll lock while open
  constants/src/focusReturn.ts  returns focus to the trigger on close
  react/Modal.tsx          portal into document.body, controlled by `show`
  vue/Modal.vue            always rendered, `show` synced to internal state
  assertions.ts            behavior shared by both frameworks' specs
```

Both frameworks render a native `<dialog>` opened with `showModal()`, so the browser provides the backdrop, the top layer and focus containment.

## Preflight independence

Some consumers disable Tailwind's preflight (cypress-services does, and also ships `bootstrap-sass`). Without it the browser's own styles reach the modal: a `<dialog>` has `padding: 1em` and a `3px solid` border, a `<button>` has a grey background and a `2px` border, and `border-b` sets only a width, so no line is drawn. The constants set every one of these themselves: `p-0 border-0 box-border` on the dialog, `border-0 bg-transparent` on the close button, and `[border-bottom-style:solid]` / `[border-top-style:solid]` on the header and footer dividers. The named `border-solid` utility is avoided for the reason SpecResults documents (PD-42). With preflight these classes change nothing.

## Sizes

`ClassModalSizes` maps `sm`, `md`, `lg` and `xl` to 480, 592, 720 and 840px, the widths consumers were already forcing with CSS overrides. Each entry replaces `ClassModalStandardDimensions` instead of adding to it, so a fixed width is never clamped by its `sm:max-w-[70vw]`; each keeps `max-w-[calc(100vw-32px)]` so it still fits small viewports. `fullscreen` wins over `size`.

## Class merging

Every class prop goes through `tailwind-merge` with the consumer's classes last, so a conflicting utility (`contentClassName="py-0"`, `className="w-96"` with a `size`) replaces the default instead of depending on stylesheet order. In Vue, the root `class` is merged the same way: the component sets `inheritAttrs: false`, binds `$attrs` without `class`, and passes `normalizeClass($attrs.class)` to `twMerge` from the template, as ProgressBar does.

## Footer

The footer is a padded bar with a top divider and no layout of its own; consumers place their buttons inside it. It uses the same horizontal padding as the header and body at every breakpoint, so the divider spans the full width. It renders only when footer content is passed.

## Closing

The parent decides when the modal closes, and each path can be turned off except the close button:

- **Backdrop click:** the dialog's `click` handler compares the pointer to the dialog's bounding box. With `closeOnBackdropClick` false it returns early. In React it only counts clicks whose target is the `<dialog>` itself, which is how the backdrop hit-tests, so a click on content drawn outside the box, such as a Tooltip that overflows the dialog, doesn't close it.
- **Escape:** the browser fires `cancel`. The handler always calls `preventDefault()`, then closes only when `closeOnEscape` is true.
- **Native close the component didn't start:** a repeated Escape can't be cancelled, and `<form method="dialog">` or `dialog.close()` close the dialog directly. A `keydown` handler records an Escape in flight, so the `close` handler can tell a blocked Escape (reopen the dialog) from the other cases (sync state and close). In React the handler listens on the document in the capture phase, not on the dialog: when the focused element inside the modal is removed, focus falls to `<body>` and the keydown never reaches the dialog, but the browser still closes it on a repeated Escape. Vue's handler listens on the dialog.

React reports closes through `onClose` and reopens the dialog when the parent keeps `show` true. React bubbles events through portals, so a modal rendered as a React child of another would reach the parent's handlers even though its `<dialog>` sits elsewhere in `document.body`; every dialog handler ignores events whose target isn't inside its own dialog (`isFromDialog`). Vue changes its internal state, which emits `update:show` and `close`.

## Title and accessible name

This section and the next two describe React only; the deprecated Vue package doesn't have them.

The `<dialog>` gets `aria-labelledby` pointing at an element that wraps the title, only when there is a title that renders text and no `aria-label` (the consumer-facing rule is in [instructions.md](https://design.cypress.io/agents/components/Modal/instructions.md#accessibility)). `aria-labelledby` outranks `aria-label` in the accessible name, which is why the modal leaves it off when both are set.

The title's id is a module counter behind a random prefix, not `React.useId`: `useId` repeats across separate React apps on one page unless each sets `identifierPrefix`. The random prefix keeps two bundled copies of the package from producing the same id. The modal renders into `document.body`, so it is never server-rendered and the random prefix can't cause a hydration mismatch.

The outer title element keeps `id="cy_modal_label"` because consumer specs select it. It isn't unique, so nothing in the modal references it. Vue still uses that id, with no `aria-labelledby`.

## Focus return

`createFocusReturn()` records `document.activeElement` when the modal opens and focuses it again on close or unmount. It is needed because the dialog is unmounted with `show`, and removing a focused element drops focus on `<body>`. The modal reads it during render with `read()`, because by the time any effect runs the modal's children have mounted, and an `autoFocus` field or a child effect may already have taken focus; the open effect then commits that reading with `capture()`. A render React throws away (an interrupted transition, a suspended child) only overwrites the reading, so it can't leave a stale trigger. A reading taken while focus is already inside this modal's own dialog is skipped, so the trigger read before survives a re-render that lands after `autoFocus`, whenever React runs the open effect.

A module-level map holds the triggers of every open modal. `read()` returns the focused element followed by the triggers of the open modal it sits in, and `restore` focuses the first one still in the page. When a button in modal A closes A and opens B in the same update, the button goes with A, and B returns focus to A's trigger instead. `read()` also lists modal A's `<dialog>` between the two: when the button is gone but A is still open (A swapped its content), A's trigger is inert behind A, so `restore` focuses the first focusable element inside A instead. `focus()` fails silently on an inert element, so `restore` checks that focus really moved before stopping at a candidate. It doesn't steal focus the parent moved elsewhere in its close handler: it only acts when focus is on `<body>` or still inside the dialog. Only the first `capture` after a `restore` records the trigger, even when it records none because focus was on `<body>`, and it never records an element inside the dialog. `restore` skips a dialog that is still open and connected, and does nothing when no open was captured. Together these keep StrictMode's double render and simulated remount, and effects that re-run while the modal is open, from moving focus or recording the close button as the trigger.

`showModal()` focuses the first focusable element in the dialog. React applies `autoFocus` in script rather than as the HTML attribute, so `showModal()` doesn't see it; the open effect notes which child holds focus before `showModal()` and focuses it again afterwards. The dialog's `onFocus` also tracks the last focused element inside it, so reopening after a native close the parent didn't accept (a repeated Escape with `closeOnEscape` off) puts focus back there.

Reading `document.activeElement` and writing a ref during render breaks React's purity rule on purpose: no effect, not even a layout effect, runs before the children's. The component opts out of React Compiler with `'use no memo'` so the read isn't memoized away.

## Scroll lock

`restore` takes the work that ends an open as a callback, and the modal passes `freeBodyScroll`, so it runs only when an open captured earlier really ends, never for a modal that was closed all along. `freeBodyScroll` calls `window.scrollTo`, so it must not run on a re-render or unmount of a closed modal.

`bodyScroll.ts` counts locks in a `data-modal-locks` attribute on `<body>`, not in a module variable: each component package bundles its own copy of the constants, so a page can load two, and both must see the same count. Copies built before the count moved to `<body>` (every published Vue modal, and `react-modal` up to 1.6.1) ignore it and still unlock the page when their modal closes. Only the first `disableBodyScroll` saves the scroll position and locks the page, and only the `freeBodyScroll` that brings the count back to zero unlocks it and scrolls back; a free with no lock held does nothing. Effects run in the order the modals appear in the tree, so when one modal replaces another the new one may lock before the old one frees, and without the count the old one's free would unlock the page under the new one. The open effect depends only on `show`, and skips `showModal()` and `disableBodyScroll()` when the dialog is already open, so a StrictMode remount doesn't re-save the scroll position under the lock.

## Close button focus

The close button keeps `outline-none` but shows `focus-visible:ring-2 focus-visible:ring-indigo-500`, so keyboard users can see it and mouse users don't get a ring after a click. `ring` is a box shadow, so it doesn't depend on preflight. `showModal()` focuses the first focusable element, which is the close button unless there is a help link, so a modal opened from the keyboard shows the ring straight away.

## Types

`ModalSize` comes from `@cypress-design/constants-modal`, which is a bundled devDependency. Both packages emit one self-contained `dist/index.d.ts` with that type inlined: React through `rollup.dts.config.mjs`, Vue through `vite-plugin-dts` with `bundledPackages`. Consumers never install the constants package.

## Visual tests

Don't add Percy snapshots of an open modal. `showModal()` puts the `<dialog>` in the top layer, which doesn't survive Percy's DOM serialization, so Percy captures an empty page; restoring the centering with `.percy.yml` doesn't fix it in Percy's renderer. Cover visual states with computed-style assertions in `assertions.ts` instead (widths, padding, divider borders, the focus ring's `box-shadow`).
