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

`loading` uses the disabled styling and adds `aria-busy`, but not the native `disabled` attribute: the browser blurs a button when it becomes `disabled`, which would drop a keyboard user's focus to `<body>` right after they pressed it. A loading button gets `aria-disabled` and `onClick`/`onAuxClick` handlers that call `preventDefault()` instead, which also stops a `type="submit"` button from submitting. Its other activation handlers (`onPointerDown`, `onMouseDown`, `onKeyDown` and the rest in `ACTIVATION_HANDLER`) are dropped, because Radix triggers and react-aria's `usePress` activate on those, not on click. Focus and hover handlers stay, so tooltips keep working. The variants' disabled looks are written with the `disabled:` pseudo-class, so `CssAriaDisabledVariantClassesTable` and `CssAriaDisabledStaticClasses` repeat them under `aria-disabled:`, as literal strings so Tailwind generates them. They apply whenever an element is blocked without a native `disabled`: a loading button, a loading `href` link, and a blocked `asChild` child. A disabled `href` link keeps its old look. (`disabled` together with `loading` still sets the native attribute.) The indicator is `IconLoading` from `@cypress-design/react-icon` with `animate-spin`, not the logo Spinner: Spinner is a 48px page and panel indicator that doesn't read at icon size. The indicator's track (`.icon-light`) is set to `currentColor` at 25% opacity and its arc already uses `currentColor`, so both follow the variant's text color, light or dark.

A Button that has taken a `loading` prop, even `loading={undefined}`, always wraps its content in a `display: contents` span and keeps a slot for the indicator after it. The tree is the same whether or not it's loading, so toggling never remounts the content (child state and effects survive). Whether the prop was passed is checked with `'loading' in props` and remembered in a ref, because `loading={query?.busy}` starts as `undefined`, and `display: contents` keeps the layout of a plain Button. A Button that never takes `loading` renders its content directly, as before, so existing DOM selectors keep working.

The button must not change width while loading, so nothing in the content is added, removed, or resized. Which treatment applies is read from the rendered DOM in a layout effect (`findLeadingIcon`), not guessed from React children, because a component child can render an icon or text:

- **Leading icon:** the first non-blank node is an element with no text in it. That element turns transparent (`[&>:first-child]:opacity-0`, not `invisible`, which would take an icon's `aria-label` out of the button's name), and the indicator is absolutely positioned over its measured box (`measureIcon`, which corrects for scaled ancestors). An icon with no size (`display: none`, `hidden md:inline`) doesn't count, and the centered indicator is used instead. The layout effect measures after each render while loading and only sets state when the box changes, so it settles before paint. A `ResizeObserver` on the button and the icon measures again when layout changes without a render, such as a window resize or a font load. The label stays visible and names the button.
- **Anything else** (text first, or an element with text such as `<strong>` or an i18n component): the content gets transparent text and its child elements `opacity-0`, so colored children like a trailing icon disappear too, and everything stays in the accessibility tree as the name. The indicator is centered over the button, sized from `CssLoadingIndicatorSizeClassesTable`.

Both indicators are positioned against the button, which gets `relative` unless its `className` already sets `absolute`, `fixed`, or `sticky`: Tailwind's `relative` would override that and move the button, and those positions already contain the indicator.

## asChild

`asChild` clones the only child with the computed classes, the remaining props, and a ref that sets both the forwarded ref and the child's own ref (`element.ref` before React 19, `props.ref` from 19). Every Button passes its element through that merged ref, because loading needs the root node. On React 19 the merged ref returns a cleanup that runs the cleanups the forwarded and child callback refs returned, or clears them, so those refs behave as if attached directly. The child's props win over Button's, except that `className` is merged (a function `className`, like NavLink's, is wrapped so its result is merged) and handlers both define are chained, the child's first, so a router link's navigation runs before the button's `onClick`.

The child is usually a link, which has no `disabled` attribute, so `disabled` and `loading` set `aria-disabled`, drop the activation handlers, and replace `onClick` with a handler that calls `preventDefault()`. That stops a plain link, and React Router's `Link` skips navigation when its `onClick` prop prevents the click. `onAuxClick` is blocked the same way, so a middle-click doesn't open the link in a new tab. A native `<button>` child gets the native `disabled` when `disabled` (not when only `loading`, for the focus reason above), and gets `type` (default `"button"`) unless it sets its own, matching a plain Button so it doesn't submit a form.

A function child (NavLink's `({ isActive }) => ...`) is wrapped so its result goes inside the loading content span.

A loading `href` link gets the same blockers. A disabled `href` link only gets `aria-disabled` and still navigates: consumers rely on that, so it stays.
