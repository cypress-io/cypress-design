---
name: components/Table/architecture
description: 'How Table is built — file layout, shared sort and alignment logic in constants, sort state ownership, column width, truncation, and sideways scrolling, and how clickable rows work without a stretched link. Fetch alongside instructions.md when changing Table; skip when only using it.'
---

# Table — architecture

How the Table component is built. For usage, see [`instructions.md`](https://design.cypress.io/agents/components/Table/instructions.md).

## File layout

```text
components/Table/
├── instructions.md      # Consumer-facing usage doc
├── architecture.md      # This file
├── constants/src/index.ts
│                        # Types, sort/alignment/row-link logic, all class strings
└── react/Table.tsx      # React component; adds `render` to the column type
```

## Logic lives in constants

Table's logic is plain functions in `constants/src/index.ts`: which column is primary, header and cell alignment resolution, the next sort on click, the arrow direction, and `sortRows`. `react/Table.tsx` only holds state and markup, so the logic is unit-testable without rendering and consumers can call the same `sortRows`.

`TableColumnBase` takes the icon type as a parameter, and `react/Table.tsx` narrows it to `React.ElementType` and adds `render`, so the constants package stays free of React types.

Class strings also live in constants. The Tailwind ESLint rules don't cover `constants/`, and several classes here are arbitrary values (the row outline shadows copy the UI Coverage table).

The constants package is private and bundled into the React package, so class strings and helpers can change without a breaking release. The React package re-exports the public types plus `sortRows` and `getNextSort`, so a `manualSort` page can sort exactly like the built-in sort.

## Sort state

`sort !== undefined` is controlled: a click only reports the next sort through `onSortChange` and the table shows the prop. Without `sort`, the table keeps the sort in local state, seeded from `defaultSort`.

`manualSort` only skips `sortRows`; the header still shows and reports sort state.

Sort buttons show for every sortable column whatever the row count. Hiding them for one row would make the header (and `aria-sort`) change as a filter narrows the rows.

Row keys come from `rowKey`. A row missing the field gets a key generated once per row object (a `WeakMap`), so keys stay unique and move with the row when it's re-sorted.

## Column width and scrolling

The primary `<th>`/`<td>` get `w-full`, so in an auto-layout table the column takes the leftover width. A truncating primary column adds `max-w-0`, which lets it shrink below its content so the inner `truncate` element ellipsizes instead of widening the table. Other truncating columns have no leftover width to shrink into, so their content caps at `max-w-xs`. The cap goes on the content element rather than the `<td>`, because CSS leaves `max-width` on table cells undefined. Truncating text next to an icon has `min-w-0` so it can shrink inside the flex row.

Without truncation a long value widens the table, so the `<table>` sits in an `overflow-x-auto` wrapper. The wrapper has 2px padding offset by an equal negative margin, so the hovered row's outer ring isn't clipped and the table still lines up with its surroundings. The cost: the wrapper is 4px wider than its container, so a table placed edge to edge with nothing around it can make the page scroll sideways by 2px. That was chosen over insetting the table or dropping the ring's ends. The wrapper is dropped when `stickyHeader` is set: an overflow wrapper becomes the header's nearest scrolling ancestor, and since it never scrolls vertically the header would never stick. Without the wrapper the consumer's scroll container would clip the outer ring, so sticky tables draw the hover outline as an inset border only.

## Without Tailwind preflight

Some consumers turn off Tailwind's preflight (cypress-services does). Without it, `border-b` and `border` set only a width, so no line is drawn, and a `<button>` keeps the browser's background, border, padding, and font. The constants set these themselves: `[border-bottom-style:solid]` on header and body cells, `box-border [border-style:solid]` on the sort indicator (so its border stays inside the 20px circle the end padding is sized for), and `m-0 border-0 bg-transparent p-0 [font:inherit]` on the sort button. The named `border-solid` utility is avoided for the reason SpecResults documents (PD-42). With preflight these classes change nothing.

## Clickable rows

The row link is a real link element in the primary cell, so focus, screen readers, and Cmd/Ctrl-click on the link work natively. Clicks elsewhere on the row go through `followRowLink` (`click` for the primary button, `auxclick` for the middle one). It ignores clicks whose target isn't inside the row's DOM (React delivers clicks in portaled menus to the row's handler), clicks on interactive elements or widget roles inside the row (not ancestors of the table, which may be a focusable scroll container), and clicks that end a text selection touching the row. A modified or middle click on an `<a href>` opens a new tab with `window.open`, because browsers won't open one from a synthetic modified click. On any other link element, including an `<a>` without `href`, the row dispatches the same event type it received, with the same button and modifier keys, so the component decides: a modified click arrives as `click`, and a middle click as `auxclick`, as on a native button. Sending `click` for a middle click would make an `onClick` handler that ignores `event.button` navigate the current tab. A plain click calls `click()` on the link so router links run their own handler. It finds the link through a marker on the primary `<td>` (the cell's `<a href>`, or else whatever `rowLinkAs` rendered), since a `rowLinkAs` component may not pass extra attributes through to its element.

A stretched `::after` overlay on the link would be simpler, but Safari doesn't treat a `position: relative` table row as the containing block (WebKit bug 240961), so the overlay escapes the row.

The row outline is a `box-shadow` on the `<tr>`: on hover, a 1px inset border plus a 2px light ring outside the row; on keyboard focus, a 2px inset border. Cells paint over row shadows, so the cells of the rows above and below cover the outer ring's top and bottom edges: only its left and right ends show, next to the inset border. The row's own cell dividers turn transparent while the outline shows. With `stickyHeader` the outer ring is dropped (see Column width and scrolling). Hover uses `:hover`; keyboard focus uses `:has([data-table-row-link-cell] :focus-visible)` so a mouse click on the link doesn't leave the focus outline behind, and a focused control in another cell keeps its own ring without outlining the row.
