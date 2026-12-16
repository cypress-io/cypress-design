---
name: components/Button/architecture
description: 'Button implementation — file layout, how the React loading state keeps the width, and how asChild merges props. Load alongside instructions.md when changing Button.'
---

# Button — architecture

## Files

- `constants/src/index.ts` — every class string (static, variant, size, square, loading) and the shared `ButtonProps` type. `DarkModeVariants` lists the variants drawn on a dark surface.
- `react/Button.tsx` — the React component. `react/index.ts` re-exports the class tables under shorter names.
- `assertions.ts` — behavior tests shared by the framework test files. React-only behavior (`loading`, `asChild`) is tested in `react/ButtonReact.cy.tsx`.

`loading` and `asChild` are React only, so they're declared in `react/Button.tsx`, not in the shared `ButtonProps`.

## Loading

`loading` counts as `disabled` for styling and the `disabled` attribute, and adds `aria-busy`. The Spinner (`@cypress-design/react-spinner`) is a fixed 48px SVG, so the loading classes size it from its wrapper with `[&>svg]` selectors.

The button must not change width when `loading` toggles, so nothing is added to or removed from the layout:

- **Leading icon** (the first child is an element other than a Fragment): the icon is wrapped in an `invisible` inline-flex span, and the Spinner sits absolutely in that span at the icon's height. The span's box equals the icon's box plus its margin, so the Spinner covers the icon's spot. The label stays visible and names the button.
- **No leading icon:** the content is wrapped in a `display: contents` span with transparent text, so it keeps its box and stays the accessible name, and the Spinner is centered over the button (which gets `relative`). Child elements with their own color classes stay visible, which is why this case expects a text label.

The Spinner variant follows `DarkModeVariants`.

## asChild

`asChild` clones the only child with the computed classes, the remaining props, and a ref that sets both the forwarded ref and the child's own ref (`element.ref` before React 19, `props.ref` from 19). The child's props win over Button's, except that `className` is merged and handlers both define are chained, the child's first, so a router link's navigation runs before the button's `onClick`.

The child is usually a link, which has no `disabled` attribute, so `disabled` and `loading` set `aria-disabled` the same way `href` does. `type` is never passed.
