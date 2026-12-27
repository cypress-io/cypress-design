'use strict'

const rule = require('../../../lib/rules/static-icon-color'),
  RuleTester = require('eslint').RuleTester,
  typescriptParser = require('@typescript-eslint/parser')

const icon = (jsx) =>
  `import { IconObjectBook } from '@cypress-design/react-icon'\nconst el = ${jsx}`

const dynamicColor = (prop = 'strokeColor', component = 'IconObjectBook') => ({
  messageId: 'dynamicColor',
  data: { prop, component },
})
const unreadableString = (prop = 'strokeColor', color = 'indigo-500') => ({
  messageId: 'unreadableString',
  data: { prop, color },
})

const jsx = {
  ecmaVersion: 2022,
  sourceType: 'module',
  parserOptions: { ecmaFeatures: { jsx: true } },
}

const valid = [
  icon('<IconObjectBook strokeColor="indigo-500" />'),
  icon("<IconObjectBook strokeColor='indigo-500' />"),
  icon("<IconObjectBook strokeColor={'indigo-500'} />"),
  icon('<IconObjectBook strokeColor={"indigo-500"} />'),
  icon('<IconObjectBook stroke-color="indigo-500" />'),
  icon(
    '<IconObjectBook\n  strokeColor="indigo-500"\n  fillColor="red-300"\n/>',
  ),
  // Closing on a later line is fine: the extractor only needs the string
  icon("<IconObjectBook strokeColor={'indigo-500'\n} />"),

  // A color that follows an expression on the same line
  icon('<IconObjectBook size={16} strokeColor="indigo-500" />'),
  icon(
    `<IconObjectBook size={big ? '24' : "16"} strokeColor={'indigo-500'} />`,
  ),
  icon('<li key={id}><IconObjectBook strokeColor="indigo-500" /></li>'),

  // One element per state
  icon(
    'open ? <IconObjectBook strokeColor="red-300" /> : <IconObjectBook strokeColor="jade-300" />',
  ),

  // No color to find
  icon('<IconObjectBook strokeColor={undefined} />'),
  icon('<IconObjectBook strokeColor={null} />'),
  icon('<IconObjectBook strokeColor />'),

  // Props that aren't colors
  icon("<IconObjectBook size={big ? '24' : '16'} className={cls} />"),
  icon('<IconObjectBook xlink:href={url} />'),

  // Spreads aren't checked
  icon('<IconObjectBook {...colors} />'),
  icon(
    "<IconObjectBook {...{ strokeColor: open ? 'red-300' : 'jade-300' }} />",
  ),

  // Same prop name on something that isn't a design system icon
  '<Chart strokeColor={color} />',
  '<path strokeColor={color} />',
  "import { Chart } from './Chart'\nconst el = <Chart strokeColor={color} />",
  "import { IconObjectBook } from './icons'\nconst el = <IconObjectBook strokeColor={color} />",
  "import { IconX } from '@cypress-design/react-icon-extras'\nconst el = <IconX strokeColor={color} />",
  icon('<Chart strokeColor={color} icon={<IconObjectBook />} />'),
  // The design system import is shadowed by a local component
  icon('({ IconObjectBook }) => <IconObjectBook strokeColor={color} />'),
]

const invalid = [
  {
    name: 'ternary',
    code: icon(
      "<IconObjectBook strokeColor={open ? 'red-300' : 'jade-300'} />",
    ),
    errors: [dynamicColor()],
  },
  {
    name: 'variable',
    code: icon('<IconObjectBook strokeColor={color} />'),
    errors: [dynamicColor()],
  },
  {
    name: 'object lookup',
    code: icon('<IconObjectBook strokeColor={COLORS[status]} />'),
    errors: [dynamicColor()],
  },
  {
    name: 'function call',
    code: icon('<IconObjectBook strokeColor={getColor(status)} />'),
    errors: [dynamicColor()],
  },
  {
    name: 'fallback after a string',
    code: icon("<IconObjectBook strokeColor={'indigo-500' || color} />"),
    errors: [dynamicColor()],
  },
  {
    name: 'template literal',
    code: icon('<IconObjectBook strokeColor={`${hue}-500`} />'),
    errors: [dynamicColor()],
  },
  {
    name: 'template literal without an expression',
    code: icon('<IconObjectBook strokeColor={`indigo-500`} />'),
    errors: [unreadableString()],
  },
  {
    name: 'string on the line after `=`',
    code: icon('<IconObjectBook strokeColor=\n"indigo-500" />'),
    errors: [unreadableString()],
  },
  {
    name: 'string on the line after the curly',
    code: icon("<IconObjectBook strokeColor={\n  'indigo-500'\n} />"),
    errors: [unreadableString()],
  },
  {
    name: 'ternary on the line after the curly',
    code: icon(
      "<IconObjectBook strokeColor={\n  open ? 'red-300' : 'jade-300'\n} />",
    ),
    errors: [dynamicColor()],
  },
  {
    name: 'string that wraps onto the next line',
    code: icon('<IconObjectBook strokeColor="\n  indigo-500" />'),
    errors: [unreadableString()],
  },
  {
    name: 'space before the string',
    code: icon("<IconObjectBook strokeColor={ 'indigo-500' } />"),
    errors: [unreadableString()],
  },
  {
    name: 'string after an unmatched quote on the same line',
    code: icon('<IconObjectBook alt={`a="`} strokeColor="indigo-500" />'),
    errors: [{ messageId: 'hiddenString', data: { prop: 'strokeColor' } }],
  },
  {
    name: 'each color prop on one element',
    code: icon(
      '<IconObjectBook strokeColor={a} fillColor="red-300" hoverSecondaryFillColor={b} focus-within-stroke-color={c} />',
    ),
    errors: [
      dynamicColor(),
      dynamicColor('hoverSecondaryFillColor'),
      dynamicColor('focus-within-stroke-color'),
    ],
  },
  {
    name: 'dynamic color next to a spread',
    code: icon('<IconObjectBook {...props} strokeColor={color} />'),
    errors: [dynamicColor()],
  },
  {
    name: 'renamed import',
    code: "import { IconObjectBook as Book } from '@cypress-design/react-icon'\nconst el = <Book strokeColor={color} />",
    errors: [dynamicColor('strokeColor', 'Book')],
  },
  {
    name: 'default import',
    code: 'import Icon from \'@cypress-design/react-icon\'\nconst el = <Icon name="object-book" strokeColor={color} />',
    errors: [dynamicColor('strokeColor', 'Icon')],
  },
  {
    name: 'namespace import',
    code: "import * as Icons from '@cypress-design/react-icon'\nconst el = <Icons.IconObjectBook strokeColor={color} />",
    errors: [dynamicColor('strokeColor', 'Icons.IconObjectBook')],
  },
  {
    name: 'import by path',
    code: "import { IconObjectBook } from '@cypress-design/react-icon/icons/IconObjectBook'\nconst el = <IconObjectBook strokeColor={color} />",
    errors: [dynamicColor()],
  },
  {
    name: 'inside a component with its own scope',
    code: icon(
      '({ color }) => { const x = 1; return <IconObjectBook strokeColor={color} /> }',
    ),
    errors: [dynamicColor()],
  },
]

new RuleTester({ languageOptions: jsx }).run('static-icon-color', rule, {
  valid,
  invalid,
})

new RuleTester({
  languageOptions: { ...jsx, parser: typescriptParser },
}).run('static-icon-color (TypeScript)', rule, {
  valid: [
    ...valid,
    icon("<IconObjectBook strokeColor={'indigo-500' as const} />"),
    icon("<IconObjectBook strokeColor={'indigo-500' satisfies Color} />"),
    "import * as Lib from './lib'\nimport Chart = Lib.Chart\nconst el = <Chart strokeColor={color} />",
    "import Charts = require('./charts')\nconst el = <Charts.Bar strokeColor={color} />",
  ],
  invalid: [
    ...invalid,
    {
      name: 'import equals require',
      code: "import Icons = require('@cypress-design/react-icon')\nconst el = <Icons.IconObjectBook strokeColor={color} />",
      errors: [dynamicColor('strokeColor', 'Icons.IconObjectBook')],
    },
    {
      name: 'cast variable',
      code: icon('<IconObjectBook strokeColor={color as WindiColor} />'),
      errors: [dynamicColor()],
    },
    {
      name: 'cast string in parentheses',
      code: icon("<IconObjectBook strokeColor={('indigo-500' as any)} />"),
      errors: [unreadableString()],
    },
  ],
})
