# Button

## Install

The button component is contained in the `@cypress-design/react-button` package. You'll also want to install `@cypress-design/constants-button` to get proper types for TypeScript.

```bash
npm install @cypress-design/react-button @cypress-design/constants-button
```

or with yarn

```bash
yarn add @cypress-design/react-button @cypress-design/constants-button
```

## Usage

```ts
import Button from '@cypress-design/react-button'
```

```jsx live
import { IconActionPower } from '@cypress-design/react-icon'
import Button from '@cypress-design/react-button'
export default () => (
  <Button>
    <IconActionPower className="mr-2" />
    Button
  </Button>
)
```

Square buttons

```jsx live
import { IconActionPower } from '@cypress-design/react-icon'
import Button from '@cypress-design/react-button'
export default () => (
  <div className="flex items-center gap-4">
    {[20, 24, 32, 40, 48].map((size) => (
      <Button key={size} size={size} square>
        <IconActionPower
          style={{ width: `${size / 2}px`, height: `${size / 2}px` }}
        />
      </Button>
    ))}
  </div>
)
```

## Loading

`loading` disables the button, sets `aria-busy`, and shows a spinning loading icon in place of the leading icon, in the button's text color. The button keeps its width, so the layout doesn't move. Without a leading icon, the loading icon is centered over the label.

```jsx live
import { IconActionPower } from '@cypress-design/react-icon'
import Button from '@cypress-design/react-button'
export default () => (
  <div className="flex items-center gap-4">
    <Button loading>
      <IconActionPower className="mr-2" />
      Save
    </Button>
    <Button variant="outline-indigo" loading>
      Save
    </Button>
  </div>
)
```

## Router links

`href` renders a plain `<a>`. For a router link, pass `asChild` and the link as the only child: Button gives it its classes, props, and `ref`, and keeps the link's own `className` and handlers.

```jsx
import { Link } from 'react-router-dom'
import Button from '@cypress-design/react-button'
export default () => (
  <Button asChild variant="outline-indigo">
    <Link to="/runs">Runs</Link>
  </Button>
)
```

## Possible variants

Variants and their available sizes plus styles when `disabled` is set to `true` (represented as 🚫).

```tsx live
import {
  default as Button,
  VariantClassesTable,
  SizeClassesTable,
} from '@cypress-design/react-button'

export default () => {
  const darkModeVariants = [
    'outline-dark',
    'outline-red-dark-mode',
    'outline-jade-dark-mode',
    'outline-indigo-dark-mode',
    'outline-purple-dark-mode',
    'red-dark-mode',
    'purple-dark-mode',
    'indigo-dark-mode',
    'disabled-dark-mode',
  ]

  return (
    <div className="flex flex-wrap justify-stretch gap-[8px]">
      {Object.keys(VariantClassesTable).map((variant) => (
        <div
          key={variant}
          className="flex min-w-[180px] flex-col items-center gap-[16px] rounded px-[8px] py-[12px]"
          style={{
            backgroundColor: darkModeVariants.includes(variant)
              ? '#1a202c'
              : 'white',
            color: darkModeVariants.includes(variant) ? 'white' : 'black',
          }}
        >
          {variant}
          {Object.keys(SizeClassesTable).map((size) => (
            <div key={size} className="flex items-center gap-[8px]">
              {size}
              <Button variant={variant} size={size}>
                Button
              </Button>
            </div>
          ))}
          <div key={variant} className="flex items-center gap-[8px]">
            🚫
            <Button variant={variant} size="48" disabled>
              Button
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
```
