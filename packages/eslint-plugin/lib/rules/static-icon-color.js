/**
 * @fileoverview require icon colors that Tailwind can read from the source
 */
'use strict'

const COLOR_PROPS = require('../icon-color-props')

const ICON_PACKAGE = '@cypress-design/react-icon'

// Same shape as the pattern in `css/src/tw-icon-extractor.ts`: the opening
// quote has to touch `prop=` or `prop={`, and the string has to end on that line.
const EXTRACTABLE = /^[\w-]+=\{?(["'])[^\r\n]*?\1/

// The extractor's own pattern. It scans a whole line, so an unmatched quote
// earlier on the line can swallow the color prop.
const LINE_ATTRIBUTES = /([\w-]+)=\{?(["'])(.*?)\2/g

const TYPE_WRAPPERS = new Set([
  'TSAsExpression',
  'TSNonNullExpression',
  'TSSatisfiesExpression',
])

function unwrap(node) {
  let current = node
  while (
    current &&
    (current.type === 'JSXExpressionContainer' ||
      TYPE_WRAPPERS.has(current.type))
  ) {
    current = current.expression
  }
  return current
}

function isStaticString(node) {
  return (
    (node.type === 'Literal' && typeof node.value === 'string') ||
    (node.type === 'TemplateLiteral' && node.expressions.length === 0)
  )
}

function setsNoColor(node) {
  return (
    (node.type === 'Literal' && node.value === null) ||
    (node.type === 'Identifier' && node.name === 'undefined')
  )
}

function getImportSource(declaration) {
  if (declaration.type === 'ImportDeclaration') {
    return declaration.source.value
  }
  // TypeScript's `import Icons = require('...')`. `import Icon = Icons.Icon`
  // has the same node type but no module of its own.
  return declaration.moduleReference?.expression?.value
}

function isIconImport(variable) {
  return variable.defs.some((def) => {
    if (def.type !== 'ImportBinding') {
      return false
    }
    const source = getImportSource(def.parent ?? def.node)
    return source === ICON_PACKAGE || !!source?.startsWith(`${ICON_PACKAGE}/`)
  })
}

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Require icon colors to be plain strings that Tailwind can find',
      recommended: false,
      url: 'https://github.com/cypress-io/cypress-design/blob/main/packages/eslint-plugin/docs/rules/static-icon-color.md',
    },
    schema: [],
    messages: {
      dynamicColor:
        'Tailwind can’t find the color in `{{prop}}`, so the icon can render in the wrong color. Tailwind reads the source without running it, and only finds a plain string. Render one `<{{component}}>` per state, each with its own plain string, such as `{{prop}}="indigo-500"`.',
      unreadableString:
        'Tailwind can’t find the color in `{{prop}}`, so the icon can render in the wrong color. The color has to be a quoted string on the same line as the prop name, with no space before it. Write it as `{{prop}}="{{color}}"`.',
      hiddenString:
        'Tailwind can’t find the color in `{{prop}}`, so the icon can render in the wrong color. An unmatched quote earlier on the same line hides it. Put `{{prop}}` before the text with that quote, or on its own line.',
    },
  },

  create(context) {
    const sourceCode = context.sourceCode ?? context.getSourceCode()

    function isHiddenByEarlierQuote({ loc }) {
      const line = sourceCode.lines[loc.start.line - 1]
      return !Array.from(line.matchAll(LINE_ATTRIBUTES)).some(
        (match) => match.index === loc.start.column,
      )
    }

    function isDesignSystemIcon(elementName) {
      let root = elementName
      while (root.type === 'JSXMemberExpression') {
        root = root.object
      }
      if (root.type !== 'JSXIdentifier') {
        return false
      }
      let scope = sourceCode.getScope
        ? sourceCode.getScope(elementName)
        : context.getScope()
      while (scope) {
        const variable = scope.set.get(root.name)
        if (variable) {
          return isIconImport(variable)
        }
        scope = scope.upper
      }
      return false
    }

    return {
      JSXAttribute(node) {
        const prop = node.name.name
        if (!COLOR_PROPS.has(prop) || !node.value) {
          return
        }
        const elementName = node.parent.name
        if (!isDesignSystemIcon(elementName)) {
          return
        }

        const value = unwrap(node.value)
        if (setsNoColor(value)) {
          return
        }
        if (!isStaticString(value)) {
          context.report({
            node,
            messageId: 'dynamicColor',
            data: { prop, component: sourceCode.getText(elementName) },
          })
          return
        }
        if (!EXTRACTABLE.test(sourceCode.getText(node))) {
          const color =
            value.type === 'Literal' ? value.value : value.quasis[0].value.raw
          context.report({
            node,
            messageId: 'unreadableString',
            data: { prop, color: color.trim() },
          })
          return
        }
        if (isHiddenByEarlierQuote(node)) {
          context.report({ node, messageId: 'hiddenString', data: { prop } })
        }
      },
    }
  },
}
