---
name: components/Button/instructions
description: 'Button API — variants, sizes, and states: props, events, and slots. Fetch when using, reviewing, or referencing Button in a Vue or React project.'
---

# Button — Props, Events & Slots

## Props

| Prop       | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Default         | Description                                                                                                                                                                                                                                   |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`  | `"link" \| "white" \| "disabled" \| "disabled-dark-mode" \| "outline-indigo" \| "outline-purple" \| "outline-teal-dark" \| "outline-jade-light" \| "outline-jade-dark" \| "outline-red" \| "outline-gray-dark" \| "outline-light" \| "outline-gray-light" \| "outline-orange-dark" \| "outline-orange-light" \| "outline-disabled" \| "indigo-light" \| "jade-light" \| "jade-dark" \| "indigo-dark" \| "teal-dark" \| "purple-dark" \| "red-dark" \| "gray-dark" \| "gray-darkest" \| "outline-red-dark-mode" \| "outline-jade-dark-mode" \| "outline-indigo-dark-mode" \| "outline-purple-dark-mode" \| "outline-dark" \| "indigo-dark-mode" \| "red-dark-mode" \| "purple-dark-mode"` | `"indigo-dark"` | Visual style variant. `"disabled"`, `"outline-disabled"`, and `"disabled-dark-mode"` also disable the button                                                                                                                                  |
| `size`     | `"20" \| "24" \| "32" \| "40" \| "48"`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `"40"`          | Button height in px                                                                                                                                                                                                                           |
| `disabled` | `boolean`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `false`         | Disables the button and applies disabled styling. Variants other than `white`, `outline-*`, and `*-dark-mode` switch to the `disabled` variant                                                                                                |
| `href`     | `string`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | —               | Renders as an `<a>` tag when provided. With `disabled`, the link only gets `aria-disabled="true"`: it still navigates and fires `click`, and only variants that switch to `disabled` look disabled. Omit `href` if the action must be blocked |
| `target`   | `"_self" \| "_blank" \| "_parent" \| "_top"`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | —               | Where to open the linked URL. Only applies with `href`                                                                                                                                                                                        |
| `type`     | `"button" \| "reset" \| "submit"`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `"button"`      | Native button type. Ignored when `href` is set                                                                                                                                                                                                |
| `square`   | `boolean`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `false`         | Equal width/height for icon-only buttons                                                                                                                                                                                                      |

### React only

| Prop      | Type      | Default | Description                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------- | --------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `loading` | `boolean` | —       | Centers a spinning loading icon over the content, which turns transparent but keeps the button's width and accessible name. The button keeps its variant's colors, so the icon has at least 3:1 contrast. Sets `aria-busy` and `aria-disabled` (not the native `disabled`, so a keyboard user keeps focus), and ignores clicks, pointer handlers, and Enter and Space, so a menu or popover trigger doesn't open. Other key handlers still run |
| `asChild` | `boolean` | `false` | Renders the single child element instead of a `<button>` or `<a>`, and gives it the button's classes, props, and `ref`. Use it for router links, such as React Router's `Link`. The child's `className` is merged, even a function one like NavLink's, and handlers both define (like `onClick`) both run, the child's first                                                                                                                   |

With `asChild`, a `disabled` or `loading` child is blocked the same way, so a router link doesn't navigate.

```tsx
<Button loading={saving} onClick={save}>
  <IconActionPower className="mr-2" />
  Save
</Button>
```

```tsx
import { Link } from 'react-router-dom'

export const RunsLink = () => (
  <Button asChild variant="outline-indigo">
    <Link to="/runs">Runs</Link>
  </Button>
)
```

In React, `className` is merged with the component classes, and other native attributes are passed through to the rendered element. `ref` points to the rendered `<button>` or `<a>`, so Button works as the trigger for libraries that need a ref'd element, such as react-aria's `Pressable`.

## Events

| Event   | Payload      | Description           |
| ------- | ------------ | --------------------- |
| `click` | `MouseEvent` | Emitted on user click |

In React, pass an `onClick` prop instead.

### click

```vue
<Button
  @click="($event: MouseEvent) => {
    // your code here
  }"
/>
```

## Slots

| Slot      | Description                      |
| --------- | -------------------------------- |
| `default` | Button label and/or icon content |
