---
name: components/Button/architecture
description: 'Button implementation — file layout, how the React loading state keeps the width, and how asChild merges props. Load alongside instructions.md when changing Button.'
---

# Button — architecture

## Files

- `constants/src/index.ts` — every class string (static, variant, size, square, loading) and the shared `ButtonProps` type.
- `react/Button.tsx` — the React component. `react/index.ts` re-exports the class tables under shorter names.
- `assertions.ts` — behavior tests shared by the framework test files. React-only behavior (`loading`, `asChild`) is tested in `react/ButtonReact.cy.tsx`.

`loading` and `asChild` are React only, so they're declared in `react/Button.tsx`, not in the shared `ButtonProps`.

## Loading

`loading` counts as `disabled` for styling and the `disabled` attribute, and adds `aria-busy`. The indicator is `IconLoading` from `@cypress-design/react-icon` with `animate-spin`, not the logo Spinner: Spinner is a 48px page and panel indicator that doesn't read at icon size. The indicator's track (`.icon-light`) is set to `currentColor` at 25% opacity and its arc already uses `currentColor`, so both follow the variant's text color, light or dark.

The button must not change width when `loading` toggles, so nothing is added to or removed from the layout:

- **Leading icon** (the first child is an element other than a Fragment, and a label follows it or the button is `square`). A lone element child, such as `<span>` or an i18n component, is the label, so it takes the next path and keeps the accessible name: the icon is wrapped in an `invisible` inline-flex span, and the indicator sits absolutely in that span at the icon's height. The span's box equals the icon's box plus its margin, so the indicator covers the icon's spot at the icon's size. The label stays visible and names the button.
- **No leading icon:** the content is wrapped in a `display: contents` span with transparent text, so it keeps its box and stays the accessible name, and the indicator is centered over the button, sized from `CssLoadingIndicatorSizeClassesTable`. The button gets `relative` unless its `className` already sets a position (`absolute`, `fixed`, `sticky`): Tailwind's `relative` would override it and move the button, and those positions already contain the indicator. Child elements with their own color classes stay visible, which is why this case expects a text label.

## asChild

`asChild` clones the only child with the computed classes, the remaining props, and a ref that sets both the forwarded ref and the child's own ref (`element.ref` before React 19, `props.ref` from 19). The child's props win over Button's, except that `className` is merged and handlers both define are chained, the child's first, so a router link's navigation runs before the button's `onClick`.

The child is usually a link, which has no `disabled` attribute, so `disabled` and `loading` set `aria-disabled` and replace `onClick` with a handler that calls `preventDefault()`. That stops a plain link, and React Router's `Link` skips navigation when its `onClick` prop prevents the click. A native `<button>` child also gets `disabled`. `type` is never passed.

A loading `href` link gets the same `onClick` blocker. A disabled `href` link only gets `aria-disabled` and still navigates: consumers rely on that, so it stays.
