# Require icon colors to be plain strings that Tailwind can find (`@cypress-design/static-icon-color`)

<!-- end auto-generated rule header -->

Icon components turn a color prop such as `strokeColor="indigo-500"` into a Tailwind class. Tailwind only generates that class if it finds the color in your source, and it reads your source as text, one line at a time, without running it. A color it can't read still compiles and passes type checks, but the icon can render in the wrong color.

This rule reports color props that Tailwind can't read, on components imported from `@cypress-design/react-icon`. It covers `strokeColor`, `fillColor`, `secondaryStrokeColor`, `secondaryFillColor`, and their `hover`, `focus`, `focusWithin`, and `hocus` versions, in camelCase or kebab-case.

## Rule Details

Examples of **incorrect** code for this rule:

```jsx
import { IconObjectBook } from '@cypress-design/react-icon'

// A ternary, a variable, or a template literal
<IconObjectBook strokeColor={isOpen ? 'indigo-500' : 'gray-500'} />
<IconObjectBook strokeColor={color} />
<IconObjectBook strokeColor={`${hue}-500`} />

// A string that starts on a different line from its prop name
<IconObjectBook
  strokeColor={
    'indigo-500'
  }
/>

// A string that follows an unmatched quote on the same line
<IconObjectBook alt={`width="${width}`} strokeColor="indigo-500" />
```

Examples of **correct** code for this rule:

```jsx
import { IconObjectBook } from '@cypress-design/react-icon'

<IconObjectBook strokeColor="indigo-500" />
<IconObjectBook strokeColor={'indigo-500'} />

// Other props can be expressions, on the same line or not
<IconObjectBook size={size} strokeColor="indigo-500" />
```

When the color depends on state, render one element per state, each with its own plain string:

```jsx
isOpen ? (
  <IconObjectBook strokeColor="indigo-500" />
) : (
  <IconObjectBook strokeColor="gray-500" />
)
```

## Enabling the rule

The rule isn't in the `recommended` config, because a color it reports can still render correctly: another line in your project may generate the same class. That works until someone edits the other line. Turn the rule on yourself:

```js
// eslint.config.js
import cypressDesign from '@cypress-design/eslint-plugin'

export default [
  {
    files: ['src/**/*.{jsx,tsx}'],
    plugins: { '@cypress-design': cypressDesign },
    rules: {
      '@cypress-design/static-icon-color': 'error',
    },
  },
]
```

## What the rule doesn't check

- **Colors passed through an object spread**, such as `<IconObjectBook {...colors} />`. The object can come from anywhere, so the rule can't check it reliably and doesn't report it. Tailwind can't find those colors either, so pass each color as its own prop.
- **Icons that don't come straight from `@cypress-design/react-icon`**, such as a wrapper component, a re-export from your own module, or an icon you assign to a variable first.
- **Vue templates.** The rule only reads JSX.

## When Not To Use It

If you list every color yourself, in Tailwind's `safelist` or in a comment that writes out each prop, the classes exist no matter how you pass the color. Turn the rule off for that line and say in the comment where the colors are listed.
