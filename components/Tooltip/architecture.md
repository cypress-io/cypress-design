---
name: components/Tooltip/architecture
description: 'How the React Tooltip is built: file layout, how it opens and closes, hover delays, how Tooltip.Group shares an open state through Floating UI, and how the tests drive time. Fetch alongside instructions.md when changing Tooltip; skip when only using it.'
---

# Tooltip: architecture

For usage, see [instructions.md](https://design.cypress.io/agents/components/Tooltip/instructions.md).

## File layout

```text
components/Tooltip/
  react/Tooltip.tsx        Floating UI React hooks; portals into document.body while open
  react/TooltipGroup.tsx   FloatingDelayGroup plus a context that marks group members;
                           exposed as Tooltip.Group
  vue/                     deprecated; don't change it
  assertions.ts            shared Cypress assertions
```

There is no `constants/` package: the arrow drawing and color classes live in `Tooltip.tsx`.

## Opening and closing

Hover, focus, role and dismissal come from Floating UI's `useHover`, `useFocus`, `useRole` and `useDismiss`. `delay`, merged with the group's delay as described under Tooltip.Group, goes to `useHover`, so focus ignores it. `interactive` adds `safePolygon()`, which keeps the tooltip open while the pointer crosses the gap between trigger and tooltip.

`disabled` only switches off those interactions and stops rendering the popper, so an effect also resets the open state. Without it, a tooltip disabled while open would reappear when enabled again.

## Tooltip.Group

`TooltipGroup` wraps Floating UI's `FloatingDelayGroup`: one tooltip is current; another member opening closes it; while a member is current, others skip their open delay; after the current one closes, the group resets once `timeoutMs` passes.

It's attached to the default export as `Tooltip.Group` rather than exported by name. A named runtime export would turn the CommonJS build from `module.exports = Tooltip` into `exports.default = Tooltip`, and a plain `require()` would stop returning the component. Only the `TooltipGroupProps` type is a named export.

Every Tooltip calls `useDelayGroup`, since hooks can't be conditional, and passes it a context whose `open` is `false` unless the tooltip should count as a member:

- Outside a `Tooltip.Group` it also passes a no-op `onOpenChange`, so it doesn't join or get closed by a consumer's own `FloatingDelayGroup`. A package-level context, set by `TooltipGroup`, tells the two cases apart. The popper content resets it, because context passes through the portal and a tooltip inside another tooltip's content would otherwise join its group and close it.
- A tooltip forced open with `open`, or disabled, stays out of the group, so it doesn't close its siblings or keep their delay skipped.

A member with its own `delay` keeps it, but uses a 1ms open delay while another member is current, mirroring what the group does to its own delay.

## Tests

`assertions()` holds the tests both framework specs run. The deprecated Vue spec still runs it, so leave it unchanged. Tests for React-only features go in `behaviorAssertions()` and `groupAssertions()`, which only `TooltipReact.cy.tsx` calls.

Delay tests drive time with `cy.clock` / `cy.tick` and hover with `cypress-real-events`. The group story's controls render with `flushSync`, then wait one `MessageChannel` task for the updates their effects schedule; `cy.clock` fakes timers and animation frames, so neither can be used to wait.
