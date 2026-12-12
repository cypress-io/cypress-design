'use strict'

const rule = require('../../../lib/rules/prefer-tree-shakable-icons'),
  RuleTester = require('eslint').RuleTester,
  typescriptParser = require('@typescript-eslint/parser')

const generic = (local = 'Icon') => ({
  messageId: 'genericIcon',
  data: { local, components: '' },
})

const withNames = (components, suggestions, local = 'Icon') => ({
  messageId: 'genericIconWithNames',
  data: {
    local,
    components: components.map((name) => `\`${name}\``).join(', '),
  },
  suggestions,
})

const replace = (iconName, component, output, local = 'Icon') => ({
  messageId: 'replaceWithComponent',
  data: { local, iconName, component },
  output,
})

new RuleTester({
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run('prefer-tree-shakable-icons', rule, {
  valid: [
    "import { IconChevronDownSmall } from '@cypress-design/react-icon'",
    "import { IconAnimatedObjectGear, compileReactIconProperties } from '@cypress-design/react-icon'",
    "import * as icons from '@cypress-design/react-icon'",
    "import Icon from '@cypress-design/vue-icon'",
    "import Icon from './Icon'",
    "import { Icon } from '@cypress-design/react-icon-extra'",
    "import * as icons from '@cypress-design/react-icon'\nexport const A = () => <icons.IconObjectBook />",
    "export * from '@cypress-design/react-icon'",
    "export { IconObjectBook } from '@cypress-design/react-icon'",
    "const { IconObjectBook } = require('@cypress-design/react-icon')",
  ],
  invalid: [
    {
      code: "import Icon from '@cypress-design/react-icon'",
      errors: [generic()],
    },
    {
      code: "import { Icon } from '@cypress-design/react-icon'",
      errors: [generic()],
    },
    {
      code: "import { default as Glyph } from '@cypress-design/react-icon'",
      errors: [generic('Glyph')],
    },
    {
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const Status = ({ name }) => <Icon name={name} />',
      ].join('\n'),
      errors: [generic()],
    },
    {
      code: [
        "import Icon from '@cypress-design/react-icon'",
        "const props = { name: 'object-book' }",
        'export const Book = () => <Icon {...props} name="object-book" />',
      ].join('\n'),
      errors: [generic()],
    },
    {
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const Book = () => <Icon name="object-book" size="16" />',
      ].join('\n'),
      errors: [
        withNames(
          ['IconObjectBook'],
          [
            replace(
              'object-book',
              'IconObjectBook',
              [
                "import { IconObjectBook } from '@cypress-design/react-icon'",
                'export const Book = () => <IconObjectBook size="16" />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      // The digit rules match the names generate-icons.js gives the exports.
      code: [
        "import { Icon, IconActionPlaySmall } from '@cypress-design/react-icon';",
        'export const Grid = () => (',
        '  <Icon name={\'general-grid-2x2\'} strokeColor="gray-500">',
        '    <title>Grid</title>',
        '  </Icon>',
        ');',
      ].join('\n'),
      errors: [
        withNames(
          ['IconGeneralGrid2X2'],
          [
            replace(
              'general-grid-2x2',
              'IconGeneralGrid2X2',
              [
                "import { IconActionPlaySmall, IconGeneralGrid2X2 } from '@cypress-design/react-icon';",
                'export const Grid = () => (',
                '  <IconGeneralGrid2X2 strokeColor="gray-500">',
                '    <title>Grid</title>',
                '  </IconGeneralGrid2X2>',
                ');',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const E2E = () => <Icon name={`testing-type-e2e`} />',
      ].join('\n'),
      errors: [
        withNames(
          ['IconTestingTypeE2E'],
          [
            replace(
              'testing-type-e2e',
              'IconTestingTypeE2E',
              [
                "import { IconTestingTypeE2E } from '@cypress-design/react-icon'",
                'export const E2E = () => <IconTestingTypeE2E />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      // A dynamic usage keeps the generic import; each literal name gets its
      // own suggestion.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const A = ({ name }) => <Icon name={name} />',
        'export const B = () => <Icon name="object-book" />',
        'export const C = () => <Icon name="general-1X" />',
      ].join('\n'),
      errors: [
        withNames(
          ['IconObjectBook', 'IconGeneral1X'],
          [
            replace(
              'object-book',
              'IconObjectBook',
              [
                "import Icon, { IconObjectBook } from '@cypress-design/react-icon'",
                'export const A = ({ name }) => <Icon name={name} />',
                'export const B = () => <IconObjectBook />',
                'export const C = () => <Icon name="general-1X" />',
              ].join('\n'),
            ),
            replace(
              'general-1X',
              'IconGeneral1X',
              [
                "import Icon, { IconGeneral1X } from '@cypress-design/react-icon'",
                'export const A = ({ name }) => <Icon name={name} />',
                'export const B = () => <Icon name="object-book" />',
                'export const C = () => <IconGeneral1X />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      // Passing the component itself is a non-JSX reference, so the generic
      // import stays.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const picker = { component: Icon }',
        'export const Book = () => <Icon name="object-book" />',
      ].join('\n'),
      errors: [
        withNames(
          ['IconObjectBook'],
          [
            replace(
              'object-book',
              'IconObjectBook',
              [
                "import Icon, { IconObjectBook } from '@cypress-design/react-icon'",
                'export const picker = { component: Icon }',
                'export const Book = () => <IconObjectBook />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      // Reuses an existing import of the per-icon component, under its alias.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        "import { IconObjectBook as Book } from '@cypress-design/react-icon'",
        'export const A = () => <Icon name="object-book" />',
      ].join('\n'),
      errors: [
        withNames(
          ['IconObjectBook'],
          [
            replace(
              'object-book',
              'Book',
              [
                '',
                "import { IconObjectBook as Book } from '@cypress-design/react-icon'",
                'export const A = () => <Book />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      // A local binding already uses the component name, so no suggestion.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'const IconObjectBook = () => null',
        'export const A = () => <><IconObjectBook /><Icon name="object-book" /></>',
      ].join('\n'),
      errors: [withNames(['IconObjectBook'], [])],
    },
    {
      // Shadowed `Icon` is a different binding.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const A = (Icon) => <Icon name="object-book" />',
      ].join('\n'),
      errors: [generic()],
    },
    {
      // A closer binding with the component's name would capture the
      // rewritten element, so there's no suggestion.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export function A() {',
        '  const IconObjectBook = () => null',
        '  return <Icon name="object-book" />',
        '}',
      ].join('\n'),
      errors: [withNames(['IconObjectBook'], [])],
    },
    {
      code: [
        "import Icon, { IconObjectBook as Book } from '@cypress-design/react-icon'",
        'export const A = (Book) => <Icon name="object-book" />',
      ].join('\n'),
      errors: [withNames(['IconObjectBook'], [])],
    },
    {
      // Imports are hoisted, so JSX above the import still counts.
      code: [
        'export const A = () => <Icon name="object-book" />',
        "import Icon from '@cypress-design/react-icon'",
      ].join('\n'),
      errors: [
        withNames(
          ['IconObjectBook'],
          [
            replace(
              'object-book',
              'IconObjectBook',
              [
                'export const A = () => <IconObjectBook />',
                "import { IconObjectBook } from '@cypress-design/react-icon'",
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      // Not in the installed icon set, so no component is named.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const A = () => <Icon name="object-bok" />',
      ].join('\n'),
      errors: [generic()],
    },
    {
      // Without a resolvable icon registry the name isn't checked.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const A = () => <Icon name="object-bok" />',
      ].join('\n'),
      filename: '/no-project-here/src/File.jsx',
      errors: [
        withNames(
          ['IconObjectBok'],
          [
            replace(
              'object-bok',
              'IconObjectBok',
              [
                "import { IconObjectBok } from '@cypress-design/react-icon'",
                'export const A = () => <IconObjectBok />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      code: [
        "import * as I from '@cypress-design/react-icon'",
        'export const A = () => <I.Icon name="object-book"></I.Icon>',
        'export const B = ({ name }) => <I.default name={name} />',
      ].join('\n'),
      errors: [
        withNames(['IconObjectBook'], [], 'I.Icon'),
        generic('I.default'),
      ],
    },
    {
      code: [
        "import * as I from '@cypress-design/react-icon'",
        'export const a = I.default',
        "export const b = I['Icon']",
        'export const c = I.IconObjectBook',
      ].join('\n'),
      errors: [generic('I.default'), generic('I.Icon')],
    },
    {
      code: [
        "export { default } from '@cypress-design/react-icon'",
        "export { Icon as Glyph, IconObjectBook } from '@cypress-design/react-icon'",
      ].join('\n'),
      errors: [
        { messageId: 'genericIconReexport', data: { local: 'default' } },
        { messageId: 'genericIconReexport', data: { local: 'Icon' } },
      ],
    },
    {
      code: [
        "const { Icon, IconObjectBook } = require('@cypress-design/react-icon')",
        "const Glyph = require('@cypress-design/react-icon').default",
        "const icons = require('@cypress-design/react-icon')",
        'export const A = () => <icons.Icon name="object-book" />',
      ].join('\n'),
      errors: [
        generic('Icon'),
        generic('Glyph'),
        withNames(['IconObjectBook'], [], 'icons.Icon'),
      ],
    },
    {
      // `<Icon.Extra />` still uses the generic import, so it stays.
      code: [
        "import Icon from '@cypress-design/react-icon'",
        'export const A = () => <Icon name="object-book" />',
        'export const B = () => <Icon.Extra />',
      ].join('\n'),
      errors: [
        withNames(
          ['IconObjectBook'],
          [
            replace(
              'object-book',
              'IconObjectBook',
              [
                "import Icon, { IconObjectBook } from '@cypress-design/react-icon'",
                'export const A = () => <IconObjectBook />',
                'export const B = () => <Icon.Extra />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      code: "export * as Icons from '@cypress-design/react-icon'",
      errors: [{ messageId: 'namespaceReexport', data: { name: 'Icons' } }],
    },
    {
      code: [
        "const Glyph = require('@cypress-design/react-icon').default",
        "const { default: Other, Icon: Third = null } = require('@cypress-design/react-icon')",
        "require('@cypress-design/react-icon').default",
      ].join('\n'),
      errors: [
        generic('Glyph'),
        generic('Other'),
        generic('Third'),
        generic('require(…).default'),
      ],
    },
  ],
})

new RuleTester({
  languageOptions: {
    parser: typescriptParser,
    sourceType: 'module',
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run('prefer-tree-shakable-icons (TypeScript)', rule, {
  valid: [
    "import type Icon from '@cypress-design/react-icon'",
    "import type { Icon } from '@cypress-design/react-icon'",
    "import { type Icon, IconObjectBook } from '@cypress-design/react-icon'",
    "import { type IconId } from '@cypress-design/react-icon'",
    "export type { Icon } from '@cypress-design/react-icon'",
    "export { type Icon, IconObjectBook } from '@cypress-design/react-icon'",
    "export type * as Icons from '@cypress-design/react-icon'",
    "import type I = require('@cypress-design/react-icon')",
  ],
  invalid: [
    {
      code: [
        "import Icon, { type IconId } from '@cypress-design/react-icon'",
        "const id: IconId = 'object-book'",
        'export const A = () => <Icon name="object-book" />',
      ].join('\n'),
      errors: [
        withNames(
          ['IconObjectBook'],
          [
            replace(
              'object-book',
              'IconObjectBook',
              [
                "import { type IconId, IconObjectBook } from '@cypress-design/react-icon'",
                "const id: IconId = 'object-book'",
                'export const A = () => <IconObjectBook />',
              ].join('\n'),
            ),
          ],
        ),
      ],
    },
    {
      code: [
        "import I = require('@cypress-design/react-icon')",
        'export const A = () => <I.Icon name="object-book" />',
        'export const b = I.default',
      ].join('\n'),
      errors: [
        withNames(['IconObjectBook'], [], 'I.Icon'),
        generic('I.default'),
      ],
    },
  ],
})
