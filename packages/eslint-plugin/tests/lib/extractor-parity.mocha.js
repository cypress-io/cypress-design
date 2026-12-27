'use strict'

const assert = require('assert')
const { Linter } = require('eslint')
const {
  ICON_ATTRIBUTE_NAMES_TO_CLASS_GENERATOR,
} = require('@cypress-design/css')
const { TailwindIconExtractor } = require('@cypress-design/css/tailwind')
const plugin = require('../../lib')
const colorProps = require('../../lib/icon-color-props')

const extractorFindsColor = (jsx) =>
  jsx
    .split('\n')
    .flatMap((line) => TailwindIconExtractor(line))
    .includes('icon-dark-indigo-500')

const ruleReports = (jsx) => {
  const messages = new Linter().verify(
    `import { IconObjectBook } from '@cypress-design/react-icon'\nconst el = ${jsx}`,
    {
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
      plugins: { '@cypress-design': plugin },
      rules: { '@cypress-design/static-icon-color': 'error' },
    },
  )
  assert.ok(!messages.some((message) => message.fatal), messages[0]?.message)
  return messages.length > 0
}

describe('static-icon-color and the Tailwind extractor', () => {
  it('cover the same props', () => {
    assert.deepStrictEqual(
      [...colorProps].sort(),
      Object.keys(ICON_ATTRIBUTE_NAMES_TO_CLASS_GENERATOR).sort(),
    )
  })

  for (const jsx of [
    '<IconObjectBook strokeColor="indigo-500" />',
    "<IconObjectBook strokeColor={'indigo-500'} />",
    "<IconObjectBook strokeColor={'indigo-500'\n} />",
    '<IconObjectBook stroke-color="indigo-500" />',
    '<IconObjectBook size={16} strokeColor="indigo-500" />',
    `<IconObjectBook size={big ? '24' : "16"} strokeColor="indigo-500" />`,
    "<IconObjectBook strokeColor={open ? 'indigo-500' : 'red-300'} />",
    '<IconObjectBook strokeColor={`indigo-500`} />',
    "<IconObjectBook strokeColor={ 'indigo-500' } />",
    '<IconObjectBook strokeColor = "indigo-500" />',
    '<IconObjectBook strokeColor=\n"indigo-500" />',
    "<IconObjectBook strokeColor={\n'indigo-500'} />",
    '<IconObjectBook strokeColor="\nindigo-500" />',
    '<IconObjectBook alt={`a="`} strokeColor="indigo-500" />',
    '<IconObjectBook strokeColor="indigo-500" alt={`a="`} />',
    '<IconObjectBook alt={`a="`}\nstrokeColor="indigo-500" />',
    '<IconObjectBook alt={`[a="b"]`} strokeColor="indigo-500" />',
    `<IconObjectBook alt="it's" strokeColor="indigo-500" />`,
  ]) {
    it(`agree on ${JSON.stringify(jsx)}`, () => {
      assert.strictEqual(ruleReports(jsx), !extractorFindsColor(jsx))
    })
  }
})
