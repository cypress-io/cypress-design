---
name: components/Button/architecture
description: 'Button implementation — how the React loading state keeps focus and width, and how asChild merges props. Load alongside instructions.md when changing Button.'
---

# Button — architecture

Every class string lives in `constants/src/index.ts`, and the React component in `react/Button.tsx`. `loading` and `asChild` are React only, so they're declared in `react/Button.tsx`, not in the shared `ButtonProps`, and tested in `react/ButtonReact.cy.tsx`.

## Loading

A loading button uses `aria-disabled`, not the native `disabled`: the browser blurs a button when it becomes `disabled`, which would drop a keyboard user's focus right after they pressed it. Instead, `blockActivation` replaces `onClick` and `onAuxClick` with a handler that prevents the default (which also stops a form submit) and stops propagation, so a clickable row around it doesn't react, as with a natively disabled button, drops the pointer and mouse-button handlers that Radix triggers and react-aria's `usePress` activate on, skips Enter and Space in key handlers, and prevents a link's context menu, which could open its URL in a new tab. Other keys, and focus and hover handlers, still run, so arrow key navigation, Escape and tooltips keep working. A button disabled by its variant (`disabled`, `outline-disabled`, `disabled-dark-mode`) stays natively disabled while loading. Loading keeps the variant's colors instead of the disabled grays: the indicator is drawn in the variant's text color, which has at least 3:1 contrast against its background (WCAG 1.4.11), and the disabled grays didn't. A test checks this for every variant. Only `cursor-not-allowed` and the removed hover shadow (`CssAriaDisabledStaticClasses`) mark it as blocked.

A blocked `asChild` child does get the disabled look. The variants' disabled looks use the `disabled:` pseudo-class, which a link never matches, so `CssAriaDisabledVariantClassesTable` repeats them under `aria-disabled:` as literal strings Tailwind can find.

The content stays in place and turns transparent (`-webkit-text-fill-color` for text, `decoration-transparent` for a `link` underline, `opacity-0` for elements, one level deeper when an `asChild` child wraps its content), so the width never changes and the content stays the accessible name. `IconLoading` is centered over it and follows the variant's text color. The indicator is always passed as the second child (`null` when not loading), so toggling never moves the content and React keeps it mounted. There's no measuring, state or effect, so a Button that isn't loading costs what it did before.

The indicator is positioned against the button, which gets `relative` unless its `className` already sets a position.

## asChild

`asChild` clones the only child with the button's classes and props, and a ref that sets both the forwarded ref and the child's own. The child's props win, except that `className` is merged (a function `className`, like NavLink's, is wrapped) and handlers both define are chained, the child's first. The child's own children are only replaced when the Button takes `loading`, so a child that expects a string still gets one. A function child is wrapped so the indicator still follows it.

A blocked child gets `aria-disabled` and `blockActivation`, which stops a plain link and React Router's `Link` (it skips navigation when its `onClick` prop prevents the click). A native `<button>` child gets `type` unless it sets its own, and the native `disabled` only when `disabled`.

A disabled `href` link only gets `aria-disabled` and still navigates: consumers rely on that, so it stays.
