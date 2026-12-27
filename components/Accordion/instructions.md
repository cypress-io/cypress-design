---
name: components/Accordion/instructions
description: 'Accordion API — expandable section with a header and collapsible content: props, events, and slots. Fetch when using, reviewing, or referencing Accordion in a Vue or React project.'
---

# Accordion — Props, Events & Slots

## Props

| Prop                   | Type                                          | Default | Description                                                                                                                                                                                                                                                    |
| ---------------------- | --------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`                | `string` (required)                           | —       | Header text displayed in the summary row                                                                                                                                                                                                                       |
| `description`          | `string` (React also accepts `ReactNode`)     | —       | Secondary text displayed below the title                                                                                                                                                                                                                       |
| `icon`                 | component                                     | —       | Icon displayed to the left of the title. Overridden by `iconEl`                                                                                                                                                                                                |
| `iconEl`               | `ReactNode` (React only)                      | —       | Element displayed to the left of the title; overrides `icon`. In Vue, use the `iconEl` slot                                                                                                                                                                    |
| `separator`            | `boolean`                                     | `false` | Adds a vertical separator between the icon and the text. Only shows when there is an icon                                                                                                                                                                      |
| `titleClassName`       | `string`                                      | —       | Replaces the title's default color classes (`text-indigo-500 block`)                                                                                                                                                                                           |
| `descriptionClassName` | `string`                                      | —       | Replaces the description's default color class (`text-gray-700`)                                                                                                                                                                                               |
| `headingClassName`     | `string`                                      | —       | Replaces the header's default background (`bg-white`)                                                                                                                                                                                                          |
| `fullWidthContent`     | `boolean`                                     | `false` | Removes the padded wrapper around the body so content can run edge to edge                                                                                                                                                                                     |
| `lazy`                 | `boolean` (React only)                        | `false` | Renders the body only after the first open, then keeps it mounted when it closes again. Use it when the body is expensive to render. Without it, the body renders while the accordion is closed                                                                |
| `open`                 | `boolean`                                     | `false` | Expanded state. Both frameworks follow the prop when it changes after mount                                                                                                                                                                                    |
| `onClickSummary`       | `(event: MouseEvent) => boolean \| undefined` | —       | Called when the header is clicked, before toggling. Return `false` to skip the open-state update and `onToggle`                                                                                                                                                |
| `onToggle`             | `(open: boolean) => void`                     | —       | Called once with the new open state each time the user opens or closes the accordion                                                                                                                                                                           |
| `summaryAttributes`    | object                                        | —       | Attributes for the `<summary>` header element, such as `data-cy` or `aria-*`. A `className` (React) or `class` (Vue) is added to the header's own classes. It doesn't take `onClick` or inner content (`dangerouslySetInnerHTML` in React, `innerHTML` in Vue) |

Other attributes go to the root `<details>` element in both frameworks. Use `summaryAttributes` to target the header instead:

```vue
<Accordion
  title="Accordion title"
  :summaryAttributes="{ 'data-cy': 'collapsible-header' }"
/>
```

```tsx
<Accordion
  title="Accordion title"
  summaryAttributes={{ 'data-cy': 'collapsible-header' }}
/>
```

Handle header clicks with `onClickSummary`. In React, header clicks also bubble to the root `<details>` and the rest of the page, even when `onClickSummary` returns `false`.

## Events

_None._ Neither framework emits events. Pass callbacks as props: `onToggle` for open/close changes and `onClickSummary` to intercept header clicks.

### onToggle

```vue
<Accordion
  title="Accordion title"
  :onToggle="(open: boolean) => {
    // your code here
  }"
/>
```

```tsx
<Accordion
  title="Accordion title"
  onToggle={(open: boolean) => {
    // your code here
  }}
/>
```

## Slots

| Slot      | Description                                                                                                |
| --------- | ---------------------------------------------------------------------------------------------------------- |
| `default` | Content rendered inside the expanded body                                                                  |
| `iconEl`  | Custom element to the left of the title (overrides `icon` prop). Vue only; in React, use the `iconEl` prop |
