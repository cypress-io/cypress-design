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

A Button that takes `loading` (even `false`) always wraps its content in a `display: contents` span and keeps a slot for the indicator after it. The tree is the same whether or not it's loading, so toggling never remounts the content (child state and effects survive), and `display: contents` keeps the layout of a plain Button. A Button that never takes `loading` renders its content directly, as before, so existing DOM selectors keep working.

The button must not change width while loading, so nothing in the content is added, removed, or resized. Which treatment applies is read from the rendered DOM in a layout effect (`findLeadingIcon`), not guessed from React children, because a component child can render an icon or text:

- **Leading icon:** the first non-blank node is an element with no text in it. That element turns invisible (`[&>:first-child]:invisible`), and the indicator is absolutely positioned over its measured box (`measureIcon`, which corrects for scaled ancestors). The effect runs after each render while loading and only sets state when the box changes, so it settles before paint. The label stays visible and names the button.
- **Anything else** (text first, or an element with text such as `<strong>` or an i18n component): the content gets transparent text and its child elements `opacity-0`, so colored children like a trailing icon disappear too, and everything stays in the accessibility tree as the name. The indicator is centered over the button, sized from `CssLoadingIndicatorSizeClassesTable`.

Both indicators are positioned against the button, which gets `relative` unless its `className` already sets `absolute`, `fixed`, or `sticky`: Tailwind's `relative` would override that and move the button, and those positions already contain the indicator.

## asChild

`asChild` clones the only child with the computed classes, the remaining props, and a ref that sets both the forwarded ref and the child's own ref (`element.ref` before React 19, `props.ref` from 19). The child's props win over Button's, except that `className` is merged and handlers both define are chained, the child's first, so a router link's navigation runs before the button's `onClick`.

The child is usually a link, which has no `disabled` attribute, so `disabled` and `loading` set `aria-disabled` and replace `onClick` with a handler that calls `preventDefault()`. That stops a plain link, and React Router's `Link` skips navigation when its `onClick` prop prevents the click. `onAuxClick` is blocked the same way, so a middle-click doesn't open the link in a new tab. A native `<button>` child also gets `disabled`, and gets `type` (default `"button"`) unless it sets its own, matching a plain Button so it doesn't submit a form.

A loading `href` link gets the same `onClick` and `onAuxClick` blockers. A disabled `href` link only gets `aria-disabled` and still navigates: consumers rely on that, so it stays.
