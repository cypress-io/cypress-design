# Icon

## Install

```bash
npm install @cypress-design/react-icon
```

or with yarn

```bash
yarn add @cypress-design/react-icon
```

## Usage

Import each icon as its own component: `Icon` + the PascalCase icon name (`object-book` → `IconObjectBook`). Only the icons you import end up in your bundle.

```tsx live
import { IconObjectBook } from '@cypress-design/react-icon'

export const MyButtonWithIcon = () => {
  return (
    <IconObjectBook size="16" strokeColor="indigo-600" fillColor="red-200" />
  )
}
```

### Icon names known only at runtime

The package also exports a generic `Icon` (the default export, also exported as `Icon`) that takes the icon name as a `name` prop. Because it can render any name, bundlers keep every icon in the set. Use it only when the name is computed at runtime, such as an icon picker or names stored in data:

```tsx
import type { ComponentProps } from 'react'
import Icon from '@cypress-design/react-icon'

// `icon` comes from data, for example `{ name: 'object-book', size: '16' }`
export const IconFromData = ({
  icon,
}: {
  icon: ComponentProps<typeof Icon>
}) => {
  return <Icon {...icon} />
}
```

When the possible names are known ahead of time, map them to per-icon components instead, so the bundle keeps only those:

```tsx
import {
  IconStatusFailedSolid,
  IconStatusPassedSolid,
} from '@cypress-design/react-icon'

const statusIcons = {
  passed: IconStatusPassedSolid,
  failed: IconStatusFailedSolid,
}

export const StatusIcon = ({ status }: { status: 'passed' | 'failed' }) => {
  const StatusIconComponent = statusIcons[status]
  return <StatusIconComponent size="16" />
}
```

The `prefer-tree-shakable-icons` rule in [`@cypress-design/eslint-plugin`](https://www.npmjs.com/package/@cypress-design/eslint-plugin) flags imports of the generic `Icon` and suggests the per-icon component for each literal `name`.

### Bundle size

Rendering one icon, `chevron-down-small`, from `@cypress-design/react-icon` 3.8.1, bundled by esbuild 0.21 with `--bundle --minify` and React left external:

| Import                                                              | Minified  | Gzipped (`gzip -9`) |
| ------------------------------------------------------------------- | --------- | ------------------- |
| `import Icon from '@cypress-design/react-icon'`                     | 445,460 B | 100,330 B           |
| `import { IconChevronDownSmall } from '@cypress-design/react-icon'` | 13,138 B  | 4,981 B             |

The generic `Icon` adds about 95 kB gzipped for a single icon.

### Hover and focus colors

Should you need to change the color of the icon on `hover` or `focus` prefix the props with these words.

Here, the `strokeColor` will change on hover from indigo to jade

```tsx live
import { IconObjectBook } from '@cypress-design/react-icon'

export const MyButtonWithIcon = () => {
  return (
    <button>
      <IconObjectBook
        size="16"
        strokeColor="indigo-600"
        hoverStrokeColor="jade-600"
      />
    </button>
  )
}
```

If you need the `hover` or `focus` effect to be triggered on the parent group, use `interactiveColorsOnGroup`.
This prop will change all the pseudo prefixes to be group focused instead of triggered by the icon itself.

To achieve the same goal, in WindiCSS, we would use `group-hover:` instead of `hover:`.

```tsx live
import { IconObjectBook } from '@cypress-design/react-icon'

export const MyButtonWithIcon = () => {
  return (
    <button className="group flex items-center gap-[8px] hover:text-jade-800">
      <IconObjectBook
        size="48"
        strokeColor="indigo-600"
        hoverStrokeColor="jade-600"
        interactiveColorsOnGroup
      />
      Book
    </button>
  )
}
```
