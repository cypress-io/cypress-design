# Prefer per-icon components over the generic `Icon` from `@cypress-design/react-icon`, which bundles every icon (`@cypress-design/prefer-tree-shakable-icons`)

⚠️ This rule _warns_ in the ✅ `recommended` config.

💡 This rule is manually fixable by [editor suggestions](https://eslint.org/docs/latest/use/core-concepts#rule-suggestions).

<!-- end auto-generated rule header -->

`@cypress-design/react-icon` exports two ways to render an icon:

- one component per icon, such as `IconChevronDownSmall`, which carries only that icon’s SVG
- a generic `Icon` (the default export, also exported as `Icon`) that takes a `name` prop and looks the icon up at runtime

Because the generic `Icon` can render any name, a bundler can’t tell which icons you use, so it keeps all of them. Rendering one icon through it bundles to about 100 kB gzipped, compared with about 5 kB for the matching per-icon component. The [React Icon ReadMe](https://github.com/cypress-io/cypress-design/blob/main/components/Icon/react/ReadMe.md#bundle-size) has the measurement.

This rule reports each runtime way of reaching the default export or the named `Icon` export of `@cypress-design/react-icon`:

- `import Icon from …`, `import { Icon } from …`, and `import { default as … } from …`
- `I.Icon` and `I.default`, including `<I.Icon />`, through `import * as I from …`, `const I = require(…)`, or TypeScript’s `import I = require(…)`
- `const { Icon } = require(…)` and `require(…).default`
- re-exports such as `export { default as Icon } from …` and `export * as Icons from …`, which hide every use behind them from this rule

Type-only imports and re-exports aren’t reported. Neither is `export * from …`, which doesn’t re-export the default and only bundles the named `Icon` where something imports it. Dynamic `import()` isn’t checked.

When the file renders the generic `Icon` with a string-literal `name`, the message names the per-icon component to import, and your editor offers a suggestion for each name. Applying one swaps those elements for the per-icon component, adds its import, and removes the generic import once nothing else uses it. The rule never fixes anything automatically. It offers no suggestion for:

- a `name` computed at runtime, or an element with spread props
- a name that isn’t in the installed icon set, such as a typo. The rule reads the icon ids from the `@cypress-design/icon-registry` that your `@cypress-design/react-icon` depends on; when it can’t find them, it skips this check. It reads them once per folder, so after upgrading `@cypress-design/react-icon`, restart your editor’s ESLint server to pick up new icons.
- an element where another binding with the component’s name is in scope, because the rewritten element would render that binding instead
- elements reached through a namespace or `require()`, which you rewrite by hand

## Rule Details

Examples of **incorrect** code for this rule:

```tsx
import Icon from '@cypress-design/react-icon'

export const Expand = () => <Icon name="chevron-down-small" />
```

```tsx
import { Icon } from '@cypress-design/react-icon'
```

Examples of **correct** code for this rule:

```tsx
import { IconChevronDownSmall } from '@cypress-design/react-icon'

export const Expand = () => <IconChevronDownSmall />
```

```tsx
import type { IconId } from '@cypress-design/react-icon'
```

## When Not To Use It

The generic `Icon` is the right tool when the icon name is only known at runtime, such as an icon picker or names stored in data. If a small set of names is known ahead of time, map them to per-icon components instead:

```tsx
import {
  IconStatusFailedSolid,
  IconStatusPassedSolid,
} from '@cypress-design/react-icon'

const statusIcons = {
  passed: IconStatusPassedSolid,
  failed: IconStatusFailedSolid,
}
```

Where the generic `Icon` is intentional, turn the rule off for those files with `ignores`, or disable it on that import with an `eslint-disable-next-line` comment that says why.
