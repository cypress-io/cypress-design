---
name: components/Modal/architecture
description: "How Modal is built: file layout, preflight independence, size presets, class merging, the footer, how Escape and backdrop clicks close (or don't), the title's accessible name, focus return, the scroll lock, the close button focus ring, type bundling, and why there are no Percy snapshots. Fetch alongside instructions.md when changing Modal; skip when only using it."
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

- **Backdrop click:** the dialog's `click` handler compares the pointer to the dialog's bounding box. With `closeOnBackdropClick` false it returns early.
- **Escape:** the browser fires `cancel`. The handler always calls `preventDefault()`, then closes only when `closeOnEscape` is true.
- **Native close the component didn't start:** a repeated Escape can't be cancelled, and `<form method="dialog">` or `dialog.close()` close the dialog directly. A `keydown` handler records an Escape in flight, so the `close` handler can tell a blocked Escape (reopen the dialog) from the other cases (sync state and close).

React reports closes through `onClose` and reopens the dialog when the parent keeps `show` true. Vue changes its internal state, which emits `update:show` and `close`.

## Title and accessible name

The `<dialog>` gets `aria-labelledby` pointing at an element that wraps the title, only when there is a title (React: any renderable `title`; Vue: the `title` prop or slot) and no `aria-label`. `aria-labelledby` outranks `aria-label` in the accessible name, so the modal drops it to let an explicit `aria-label` win. In Vue, `aria-label` reaches the `<dialog>` through `$attrs`, written `aria-label` or `ariaLabel`; React takes it as a prop. Vue works this out in `labelledBy()`, called from the template, because slots and attrs aren't reactive and a `computed` would keep its first answer when a `title` slot comes or goes. The title's id is unique per instance: `React.useId()`, and in Vue `useId()` where it exists (3.5+, stable across server and client renders), else the instance `uid`, as Select does. Vue modals stay in the DOM while closed, so a shared id would name every dialog after the first one on the page.

The outer title element keeps `id="cy_modal_label"` because consumer specs select it. It isn't unique, so nothing in the modal references it.

## Focus return

`createFocusReturn()` records `document.activeElement` when the modal opens and focuses it again on close or unmount. React reads it during render with `read()`, because by the time any effect runs the modal's children have mounted, and an `autoFocus` field or a child effect may already have taken focus; the open effect then commits that reading with `capture()`. A render React throws away (an interrupted transition, a suspended child) only overwrites the reading, so it can't leave a stale trigger. Vue reads and commits in the `show` watcher, before `showModal()`.

A module-level map holds the triggers of every open modal. `read()` returns the focused element followed by the triggers of the open modal it sits in, and `restore` focuses the first one still in the page. When a button in modal A closes A and opens B in the same update, the button goes with A, and B returns focus to A's trigger instead. It is needed in React because the dialog is unmounted with `show`, and removing a focused element drops focus on `<body>`; in Vue the browser usually restores focus on `close()`, and the helper covers browsers that don't. It doesn't steal focus the parent moved elsewhere in its close handler: it only acts when focus is on `<body>` or still inside the dialog. Only the first `capture` after a `restore` records the trigger, even when it records none because focus was on `<body>`, and it never records an element inside the dialog. `restore` skips a dialog that is still open and connected, and does nothing when no open was captured. Together these keep React StrictMode's double render and simulated remount, and effects that re-run while the modal is open, from moving focus or recording the close button as the trigger.

`showModal()` focuses the first focusable element in the dialog. React applies `autoFocus` in script rather than as the HTML attribute, so `showModal()` doesn't see it; the open effect notes which child holds focus before `showModal()` and focuses it again afterwards. Vue's `autofocus` is the attribute, which `showModal()` honours.

Safari doesn't focus a button on click, so a modal opened with the mouse there records no trigger and focus stays on `<body>` after closing.

## Scroll lock

`restore` takes the work that ends an open as a callback, and both frameworks pass `freeBodyScroll`. It runs only when an open captured earlier really ends, never for a modal that was closed all along: `freeBodyScroll` calls `window.scrollTo`, so running it on every re-render or unmount of a closed modal made the page jump. The React open effect depends only on `show`, and skips `showModal()` and `disableBodyScroll()` when the dialog is already open, so a StrictMode remount doesn't re-save the scroll position under the lock.

## Close button focus

The close button keeps `outline-none` but shows `focus-visible:ring-2 focus-visible:ring-indigo-500`, so keyboard users can see it and mouse users don't get a ring after a click. `ring` is a box shadow, so it doesn't depend on preflight. `showModal()` focuses the first focusable element, which is the close button unless there is a help link, so a modal opened from the keyboard shows the ring straight away.

## Types

`ModalSize` comes from `@cypress-design/constants-modal`, which is a bundled devDependency. Both packages emit one self-contained `dist/index.d.ts` with that type inlined: React through `rollup.dts.config.mjs`, Vue through `vite-plugin-dts` with `bundledPackages`. Consumers never install the constants package.

## Visual tests

Don't add Percy snapshots of an open modal. `showModal()` puts the `<dialog>` in the top layer, which doesn't survive Percy's DOM serialization, so Percy captures an empty page; restoring the centering with `.percy.yml` doesn't fix it in Percy's renderer. Cover visual states with computed-style assertions in `assertions.ts` instead (widths, padding, divider borders, the focus ring's `box-shadow`).
