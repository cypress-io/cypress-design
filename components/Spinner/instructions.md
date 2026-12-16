---
name: components/Spinner/instructions
description: 'Spinner API — loading indicator: props, events, and slots. Fetch when using, reviewing, or referencing Spinner in a Vue or React project.'
---

# Spinner — Props, Events & Slots

## Props

| Prop                 | Type                | Default     | Description                                                                                                                                      |
| -------------------- | ------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `variant`            | `"light" \| "dark"` | `"light"`   | Color theme. `"light"` (gray-1000 logo, jade-300 ring) is for light backgrounds; `"dark"` (gray-700 logo, gray-500 ring) is for dark backgrounds |
| `label` (React only) | `string \| null`    | `"Loading"` | Text that screen readers announce while the spinner is shown. `null` renders no text, for a spinner inside a control that has its own name       |

The spinner renders at a fixed 48×48px. There is no `size` prop.

## Accessibility

The SVG is `aria-hidden`. In React, the spinner also renders `label` as visually hidden text in a `role="status"` element next to the SVG, so screen readers announce it once without changing the layout. Don't add your own hidden "Loading" text around it.

Name what's loading when the page has more than one spinner or the default is vague: `label="Loading runs"`. Pass `label={null}` when the spinner sits inside a control that already announces its own state, such as a button with `aria-busy` and an accessible name, so the state isn't announced twice.

## Events

_None._

## Slots

_None._
