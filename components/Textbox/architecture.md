---
name: components/Textbox/architecture
description: "How Textbox is built — file layout, the wrapper and click-to-focus, the React suffix slot, CSS-only state handling, focus and hover propagation, icon rendering, divider coupling, and extension points. Fetch alongside instructions.md when changing Textbox's implementation; skip when only using it."
---

# Textbox — architecture

How the Textbox component is built. Read this when extending, fixing, or rebuilding the component. For usage, see [instructions.md](https://design.cypress.io/agents/components/Textbox/instructions.md).

## File layout

```text
components/Textbox/
├── ReadMe.md                 # VitePress demo markup; not rendered by the docs site
├── instructions.md           # Consumer-facing usage doc
├── architecture.md           # This file — implementation notes
├── assertions.ts             # Shared Cypress assertions
├── constants/src/
│   ├── base-classes.ts       # Wrapper / input / label / size / input-container classes
│   ├── variant-classes.ts    # CssVariantClasses keyed by `${theme}-${variant}-default`
│   ├── icon-color-classes.ts # CssIconColorClasses keyed by `${theme}-${variant}-default`
│   └── index.ts              # Re-exports + TextboxProps + Default* values
├── react/{Textbox.tsx,ReadMe.md}
└── vue/{Textbox.vue,ReadMe.md}   # framework ReadMes: install, usage, docs-site examples
```

## Wrapper and click-to-focus

- **Vue** — the outermost element is a `<label>`. That gives click-to-focus on the whole control without JavaScript and makes `labelLeft` / `labelRight` text part of the input's accessible name.
- **React** — the outermost element is a `<div>`, because a `suffix` button inside a `<label>` would join the input's name and share its click target. Both jobs are reimplemented:
  - `labelLeft` / `labelRight` are `<label htmlFor>` elements pointing at the input's `id`: the caller's `id`, or a generated `cy-textbox-…` one. It isn't `useId()`, which repeats across copies of React on one page. The generated id differs between a server render and the browser, so a server-rendered Textbox with a side label needs its own `id` to avoid a hydration mismatch.
  - The wrapper's `onMouseDown` focuses the input, and its `onClick` clicks it, unless the event started on a label, on an interactive element, or outside the field's DOM (a portal the suffix renders).

## Suffix slot (React)

`suffix` renders in a `<fieldset data-textbox-suffix disabled={disabled}>` after `iconRight`, inside the input container, so the field's height and padding don't change. The disabled fieldset disables the suffix's buttons and form controls along with the input. The state selectors skip inputs under `[data-textbox-suffix]` (see below), so keep that attribute if you restructure the slot.

## State handling is CSS-only

State is driven by CSS pseudo-classes on the wrapper, not by a JS state prop or a discrete state key in constants. The variant class lookup is always `${theme}-${variant}-default`; the class string for that key includes modifiers like `hover:`, `focus-within:`, `has-[input:disabled:not([data-textbox-suffix]_input)]:`, and the matching `:placeholder-shown` selector, that the browser applies automatically. The `:not(…)` keeps a disabled or empty control in the React suffix from restyling the field.

Consequences:

- Adding a new variant or theme adds one constants key per combination, not six (one per state).
- Changing how a state looks means editing the class string for every `${theme}-${variant}-default` entry. Consider whether the change can be expressed on the shared `CssStaticClasses` instead.
- All focus styling uses `focus-within:`, so keyboard and mouse focus look identical. Distinguishing them means adding `focus-visible`-based modifiers to every variant string.

## Focus / hover propagation

Hover and focus styling must wrap the whole control and recolor the icons, not just the `<input>`. This is achieved by:

- Putting `hover:` / `focus-within:` modifiers on the wrapper's class string.
- Using Tailwind `group-*` modifiers in `CssIconColorClasses` so icons react to wrapper state.
- Using `outline` (not `border`) for the focus ring so layout doesn't shift between focused and unfocused states.

## Icon rendering

Icons passed via `iconLeft` / `iconRight` are rendered by `renderIcon` in React and by `<component :is>` in Vue:

- Components get `size="16"`, `interactiveColorsOnGroup` (so they pick up hover/focus colors from the wrapper's `group`), and `CssIconColorClasses[${theme}-${variant}-default]`.
- React only: a React element is wrapped in a `<span>` carrying the color classes; any other node gets a plain `shrink-0` span.

The component always applies these color classes, which is what locks icon color to the theme/variant.

## Divider coupling

The render condition is `divider && iconLeft`. For a right-side divider or one without a left icon, add a new prop — don't overload `divider`.

## Constants keying summary

- **`CssVariantClasses`** — keyed by `${theme}-${variant}-default`. Full class string including pseudo-class modifiers.
- **`CssIconColorClasses`** — keyed by `${theme}-${variant}-default`. Includes `shrink-0`.
- **`CssRoundedClasses`** — keyed by `'true' | 'false'` (boolean coerced to string).
- **`CssWrapperHeightClasses`** — keyed by `'32' | '40' | '48'`. Height applied to the wrapper.
- **`CssInputContainerPaddingClasses`** — keyed by `'32' | '40' | '48'`. Padding of the inner input container.
- **`CssInputSizeClasses`** — keyed by `'32' | '40' | '48'`. Font size + line height on the `<input>`.
- **`CssInputClasses`** — keyed by `'light' | 'dark'`. Input text color per theme.
- **`CssLabelThemeClasses`** — keyed by `'light' | 'dark'`. Label background / text color.
- **`CssLabelBorderClasses`** — nested: `.left | .right` → theme. Separator border on left/right labels.
- **`CssLabelRoundedClasses`** — nested: `.left | .right` → rounded flag. Corner radius for left/right labels.
- **`DividerClasses`** — keyed by `'light' | 'dark'`. Divider color per theme.

## Component structure

Simplified render tree (React; Vue uses a `<label>` wrapper with `<span>` side labels and has no suffix):

```text
<div onMouseDown>  (wrapper; carries the hover / focus-within / has-[...] state classes)
  {labelLeft && <label htmlFor>…</label>}
  <div>  (inputContainer; padding + horizontal flex)
    {iconLeft && <IconLeft />}
    {divider && iconLeft && <div />}
    <input />
    {iconRight && <IconRight />}
    {suffix && <fieldset data-textbox-suffix>…</fieldset>}
  </div>
  {labelRight && <label htmlFor>…</label>}
</div>
```

The wrapper and input container are the only structural elements that always render. Labels, icons, the divider, and the suffix are strictly opt-in.

## Forwarding and extension points

- Standard `<input>` attributes are spread onto the input element after component-owned props are destructured (React `...rest`, Vue `v-bind="$attrs"` with `inheritAttrs: false`). Don't add a prop that collides with a standard input attribute without renaming.
- Preserve the explicit-`aria-invalid`-wins-over-`variant` precedence when touching that computation.
