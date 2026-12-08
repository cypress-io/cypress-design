---
name: components/TestResult/instructions
description: 'TestResult API — single test result row with status, title, and actions: props, events, and slots. Fetch when using, reviewing, or referencing TestResult in a React project.'
---

# TestResult — Props, Events & Slots

## Props

The data props come from the `TestResultData` interface in `@cypress-design/constants-testresult`. Also install that package alongside the [React package](https://design.cypress.io/agents/components/TestResult/react/ReadMe.md); the React package's types depend on it.

| Prop       | Type                                                                                                                                                                             | Default  | Description                                             |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------- |
| `status`   | `"running" \| "failing" \| "passed" \| "failed" \| "unclaimed" \| "placeholder" \| "cancelled" \| "noTests" \| "errored" \| "timedOut" \| "overLimit" \| "skipped" \| "pending"` | required | Result status, shown as a solid status icon             |
| `names`    | `string[]`                                                                                                                                                                       | required | Hierarchy of the test — the last item is the test title |
| `added`    | `boolean`                                                                                                                                                                        | `false`  | Shows an "added" icon                                   |
| `modified` | `boolean`                                                                                                                                                                        | `false`  | Shows a "modified" icon                                 |
| `flaky`    | `boolean`                                                                                                                                                                        | `false`  | Shows a flaky icon                                      |

The component also takes:

| Prop        | Type              | Default | Description                                                                                 |
| ----------- | ----------------- | ------- | ------------------------------------------------------------------------------------------- |
| `groups`    | `React.ReactNode` | —       | Content rendered in the groups section below the row. The section is hidden when it's falsy |
| `children`  | `React.ReactNode` | —       | Per-row actions (e.g. a Test Replay button), rendered at the end of the row                 |
| `className` | `string`          | —       | Extra classes for the container                                                             |

Any other `div` attributes (e.g. `onClick`) are passed through to the container.

## Events

| Prop      | Payload      | Description                    |
| --------- | ------------ | ------------------------------ |
| `onClick` | `MouseEvent` | Called when the row is clicked |
