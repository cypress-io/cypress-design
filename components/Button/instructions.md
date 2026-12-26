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

| Prop      | Type      | Default | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------- | --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `loading` | `boolean` | —       | Shows a spinning loading icon (`IconLoading`) in the variant's text color and sets `aria-busy="true"`. The button looks disabled and ignores clicks, Enter, and middle-clicks, and doesn't run its pointer, mouse-button or key handlers (so a menu or popover trigger doesn't open), but it uses `aria-disabled="true"` instead of the native `disabled` attribute, so a keyboard user who pressed it keeps focus. The button keeps its width. If the content starts with a visible element that has no text (an icon), the loading icon takes its place at the same size. Otherwise the loading icon is centered and the content turns transparent but stays the accessible name. To keep the content mounted when it toggles, pass `loading` from the first render, even as `undefined` |
| `asChild` | `boolean` | `false` | Renders the single child element instead of a `<button>` or `<a>`, and gives it the button's classes, props, and `ref`. Use it for router links, such as React Router's `Link`. The child's `className` is merged, even a function one like NavLink's, and handlers both define (like `onClick`) both run, the child's first                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

With `asChild`, a `disabled` or `loading` child gets `aria-disabled="true"` (and `aria-busy` when loading) and the variant's disabled look, and its clicks and middle-clicks are blocked: neither its own nor the Button's `onClick` (or pointer and key handlers) runs, and a router link doesn't navigate. A native `<button>` child gets `type` (default `"button"`) unless it sets its own, and gets the native `disabled` attribute when `disabled` (not when only `loading`, so it keeps focus).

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
