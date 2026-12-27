/**
 * @fileoverview color props on design system icons, in camelCase and kebab-case
 */
'use strict'

const STATES = ['', 'hover', 'focus', 'focusWithin', 'hocus']
const CHANNELS = [
  'FillColor',
  'StrokeColor',
  'SecondaryFillColor',
  'SecondaryStrokeColor',
]

const toKebabCase = (name) =>
  name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

// Built here rather than imported from `@cypress-design/css`, so installing the
// plugin doesn't pull in Tailwind. `extractor-parity.mocha.js` keeps the two in
// step.
module.exports = new Set(
  STATES.flatMap((state) =>
    CHANNELS.flatMap((channel) => {
      const name = state
        ? `${state}${channel}`
        : channel[0].toLowerCase() + channel.slice(1)
      return [name, toKebabCase(name)]
    }),
  ),
)
