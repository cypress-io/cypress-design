---
name: components/Alert/instructions
description: 'Alert API — status message with info, success, warning, error, neutral, and clear variants: props, events, and slots. Fetch when using, reviewing, or referencing Alert in a React project.'
---

# Alert — Props, Events & Slots

Also install `@cypress-design/constants-alert` alongside the [React package](https://design.cypress.io/agents/components/Alert/react/ReadMe.md). It provides the `AlertVariant` and `AlertSize` types, and the React package's types depend on it.

## Props

| Prop           | Type                                                                  | Default                | Description                                                                           |
| -------------- | --------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------- |
| `variant`      | `"info" \| "success" \| "error" \| "warning" \| "neutral" \| "clear"` | `"info"`               | Sets color scheme and icon. Only `success`, `error` and `warning` show a default icon |
| `type`         | same as `variant`                                                     | `"info"`               | Deprecated. Use `variant`, which wins when both are set                               |
| `size`         | `"xs" \| "sm" \| "md" \| "lg"`                                        | `"lg"`                 | Controls padding and font size                                                        |
| `title`        | `ReactNode`                                                           | —                      | Required. Header text                                                                 |
| `children`     | `ReactNode`                                                           | —                      | Main body content, below the header                                                   |
| `details`      | `ReactNode`                                                           | —                      | Content of a collapsible details section                                              |
| `detailsTitle` | `string`                                                              | `"Additional details"` | Label of the details toggle. Only shown when details are provided                     |
| `footer`       | `ReactNode`                                                           | —                      | Box at the bottom for buttons or links                                                |
| `customIcon`   | `React.FC<React.SVGProps<SVGSVGElement>>`                             | —                      | Replaces the default icon. Receives `className` and `strokeColor`                     |
| `noIcon`       | `boolean`                                                             | `false`                | Hides the default icon. Also hides `customIcon`                                       |
| `notRounded`   | `boolean`                                                             | `false`                | Removes the rounded corners                                                           |
| `dismissible`  | `boolean`                                                             | `false`                | Shows a close button. Clicking it hides the alert                                     |
| `duration`     | `number`                                                              | —                      | Hides the alert after this many milliseconds                                          |

## Events

| Event       | Payload | Description                                                                         |
| ----------- | ------- | ----------------------------------------------------------------------------------- |
| `onDismiss` | —       | Called when the alert is dismissed, by the close button or when `duration` runs out |

The alert hides itself on dismiss.

### onDismiss

```tsx
<Alert title="Saved" dismissible onDismiss={() => setDismissed(true)} />
```

## References

Figma: [Alert](https://www.figma.com/design/ZZZ2it1HdjfHNefqxnWs8Q/Component---Alerts--v1.0--latest?node-id=901-2172).
