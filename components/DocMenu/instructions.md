---
name: components/DocMenu/instructions
description: 'DocMenu API — sidebar navigation used in documentation sites: props, events, and slots. Fetch when using, reviewing, or referencing DocMenu in a React project.'
---

# DocMenu — Props, Events & Slots

Also install `@cypress-design/constants-docmenu` alongside the [React package](https://design.cypress.io/agents/components/DocMenu/react/ReadMe.md). The React package re-exports its `NavGroup` and `NavItemLink` types, which only work when it's installed.

## Props

| Prop            | Type                          | Default  | Description                                                                                                                                                |
| --------------- | ----------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `(NavItemLink \| NavGroup)[]` | required | Navigation tree to render                                                                                                                                  |
| `activePath`    | `string`                      | —        | URL path used to highlight the active item (the one whose `href` matches)                                                                                  |
| `collapsible`   | `boolean`                     | `true`   | Whether groups can be collapsed. When `false`, every group stays open and shows no chevron                                                                 |
| `LinkComponent` | `React.ElementType`           | `"a"`    | Override the link element (e.g. a router link). It receives each item's fields except `label`, plus `className` and `style`, with the label as its content |

When `activePath` isn't set, it defaults to `'<unknown>'`, so no item matches.

DocMenu also passes any other `ul` attributes through to the top-level list.

### `NavItemLink` shape

```ts
interface NavItemLink {
  label: string
  href: string
}
```

### `NavGroup` shape

```ts
interface NavGroup {
  label: string
  items: (NavItemLink | NavGroup)[]
  href?: string
  collapsed?: boolean
}
```

- `collapsed` — when `true`, the group starts closed. A group that contains the active item opens when `activePath` changes. It also opens on first render and can't be closed while it holds the active item.
- `href` — the group header renders as a link to it when the menu's `collapsible` is `false`. When `collapsible` is `true` the header is a toggle `<button>` and `href` isn't rendered on it. Either way, the header is highlighted when `href` matches `activePath`.

## Events

_None_ — navigation is handled by the link component.

## Slots

_None_ — the component is purely data-driven via `items`.
