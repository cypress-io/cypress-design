---
name: components/Tooltip/architecture
description: 'How Tooltip is built: file layout, how each framework opens and closes it, hover delays, how TooltipGroup shares an open state in React (Floating UI) and Vue (provide/inject), and the race guards in the Vue version. Fetch alongside instructions.md when changing Tooltip; skip when only using it.'
---

# Tooltip: architecture

For usage, see [instructions.md](https://design.cypress.io/agents/components/Tooltip/instructions.md).

## File layout

```text
components/Tooltip/
  react/Tooltip.tsx        Floating UI React hooks; portals into document.body while open
  react/TooltipGroup.tsx   FloatingDelayGroup plus a context that marks group members
  vue/Tooltip.vue          @floating-ui/dom computePosition; always rendered under #portal-target
  vue/TooltipGroup.vue     provides the group state
  vue/group.ts             injection key and group state type
  vue/types.ts             TooltipDelay and TooltipGroupProps
  assertions.ts            behavior shared by both frameworks' specs
```

There is no `constants/` package: the two frameworks share only the arrow drawing and color classes, which each file keeps inline.

## Opening and closing

React hands hover, focus, role and dismissal to Floating UI's `useHover`, `useFocus`, `useRole` and `useDismiss`. `delay` goes straight to `useHover`, so focus ignores it.

Vue handles the events itself on the trigger wrapper:

- It listens for `mouseover` / `mouseout`, so consumers that dispatch those events keep working. Both bubble, so a move between two elements inside the trigger is ignored by checking `relatedTarget`; otherwise it would restart the delay.
- `scheduleOpen` / `scheduleClose` hold one timer each and cancel each other. `openNow` / `closeNow` are the only places that change `show` for hover and focus. The `open` / `disabled` watcher also closes through `closeNow`, so timers are cleared and the group is left.
- For `interactive`, a move straight between the trigger and the tooltip doesn't close it. Leaving either one for anywhere else closes after at least `INTERACTIVE_CLOSE_GRACE_MS` (100ms), so the pointer can cross the 16px gap the default offset leaves; entering the tooltip or the trigger cancels that close. React gets the same from Floating UI's `safePolygon()`.
- Placement props (`placement`, `shiftOptions`, `offsetOptions`, …) only reposition an open tooltip. Inline object bindings are new on every parent render, so closing on them would cancel a pending delayed open.
- `placeTooltip` is async. `closeCount` is bumped on every close, and a position calculation that finishes after a close doesn't set `show` back to `true`.
- `hideArrow` changes reposition after render (`flush: 'post'`), so the arrow exists before it's measured.

## TooltipGroup

Both frameworks follow Floating UI's `FloatingDelayGroup` rules: one tooltip is current; another member opening closes it; while a member is current, others skip their open delay; after the current one closes, the group resets once `timeoutMs` passes.

- **React** wraps `FloatingDelayGroup` and calls `useDelayGroup` from every Tooltip, since hooks can't be conditional. Outside a `TooltipGroup` the Tooltip passes `open: false` and a no-op `onOpenChange`, so it doesn't join or get closed by a consumer's own `FloatingDelayGroup`. A tooltip forced open with `open` also passes `open: false`, so it doesn't close its siblings. Disabling a tooltip resets its open state, since `disabled` alone only stops rendering the popper. A member with its own `delay` keeps it, but uses a 1ms open delay while another member is current, mirroring what the group does to its own delay.
- **Vue** provides `currentId` (a per-tooltip `Symbol`) plus the group's `delay` and `timeoutMs`. Each member watches `currentId` and closes when another member takes it. Leaving the group always goes through a `setTimeout`, even with `timeoutMs` 0: moving straight onto a sibling fires this tooltip's `mouseout` before the sibling's `mouseover`, and the sibling should still see the group as open. That reset timer survives `clearTimers()` so forcing a tooltip open can't cancel it, and a tooltip that becomes forced open leaves the group.

## Tests

Behavior shared by both frameworks lives in `assertions.ts` (`assertions` and `groupAssertions`). Delay tests drive time with `cy.clock` / `cy.tick` and hover with `cypress-real-events`. Vue applies prop changes on the next tick, so the group story controls return `nextTick()` and the tests wait for it before ticking the clock.
