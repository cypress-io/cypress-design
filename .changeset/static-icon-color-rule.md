---
'@cypress-design/eslint-plugin': minor
---

Add the `static-icon-color` rule, which reports icon colors that Tailwind can't find. Tailwind only generates a color it can read as a plain string in the prop, so a ternary, a variable, a template literal, or a string on a different line from its prop name passes type checks and can still draw the icon in the wrong color. The rule covers every color prop on components imported from `@cypress-design/react-icon`.

The rule isn't in the `recommended` config, so upgrading doesn't change your lint results. Turn it on with `'@cypress-design/static-icon-color': 'error'`. The [`static-icon-color` docs](https://github.com/cypress-io/cypress-design/blob/main/packages/eslint-plugin/docs/rules/static-icon-color.md) show how to fix what it reports.
