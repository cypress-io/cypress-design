/**
 * @fileoverview prefer per-icon components over the generic `Icon` from `@cypress-design/react-icon`
 */
'use strict'

const path = require('path')
const { createRequire } = require('module')

const ICON_PACKAGE = '@cypress-design/react-icon'
const GENERIC_EXPORTS = new Set(['Icon', 'default'])

const knownIconsByDirectory = new Map()

// Reads the icon ids from the `@cypress-design/icon-registry` that the linted
// file's own `@cypress-design/react-icon` depends on, so suggestions match the
// installed version. Returns null when it can't be found, which turns the
// check off rather than rejecting every name.
function knownIcons(directory) {
  if (!knownIconsByDirectory.has(directory)) {
    let ids = null
    try {
      const iconPackage = createRequire(
        path.join(directory, 'noop.js'),
      ).resolve(ICON_PACKAGE)
      const { iconsMetadata } = createRequire(iconPackage)(
        '@cypress-design/icon-registry',
      )
      ids = new Set(Object.keys(iconsMetadata))
    } catch {
      ids = null
    }
    knownIconsByDirectory.set(directory, ids)
  }
  return knownIconsByDirectory.get(directory)
}

// Mirrors the `startCase(camelCase(name))` that
// `components/Icon/react/generate-icons.js` uses to name each export, so
// `general-grid-2x2` becomes `IconGeneralGrid2X2`.
const WORD = new RegExp(
  [
    // lodash keeps ordinals such as `1st` or `4TH` as one word
    '[0-9]*(?:1st|2nd|3rd|(?![123])[0-9]th)(?=\\b|[A-Z_])',
    '[0-9]*(?:1ST|2ND|3RD|(?![123])[0-9]TH)(?=\\b|[a-z_])',
    '[A-Z]?[a-z]+',
    '[A-Z]+(?![a-z])',
    '[0-9]+',
  ].join('|'),
  'g',
)

function toComponentName(iconName) {
  const words = iconName
    .split(/[^A-Za-z0-9]+/)
    .flatMap((part) => part.match(WORD) || [])
  if (!words.length) {
    return null
  }
  return `Icon${words
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join('')}`
}

function importedName(specifier) {
  if (specifier.type !== 'ImportSpecifier') {
    return null
  }
  return specifier.imported.type === 'Identifier'
    ? specifier.imported.name
    : specifier.imported.value
}

function isGenericIconSpecifier(specifier) {
  if (specifier.importKind === 'type') {
    return false
  }
  if (specifier.type === 'ImportDefaultSpecifier') {
    return true
  }
  return GENERIC_EXPORTS.has(importedName(specifier))
}

function moduleExportName(node) {
  return node.type === 'Identifier' ? node.name : node.value
}

function memberPropertyName(member) {
  if (!member.computed && member.property.type === 'Identifier') {
    return member.property.name
  }
  if (member.computed && member.property.type === 'Literal') {
    return typeof member.property.value === 'string'
      ? member.property.value
      : null
  }
  return null
}

function isIconPackageRequire(node) {
  return (
    node.type === 'CallExpression' &&
    node.callee.type === 'Identifier' &&
    node.callee.name === 'require' &&
    node.arguments.length === 1 &&
    node.arguments[0].type === 'Literal' &&
    node.arguments[0].value === ICON_PACKAGE
  )
}

function nameAttributeOf(opening) {
  return opening.attributes.find(
    (attribute) =>
      attribute.type === 'JSXAttribute' &&
      attribute.name.type === 'JSXIdentifier' &&
      attribute.name.name === 'name',
  )
}

// A spread could override `name` or carry it, so only a literal `name` with no
// spread is safe to read.
function literalIconName(opening) {
  if (
    opening.attributes.some(
      (attribute) => attribute.type === 'JSXSpreadAttribute',
    )
  ) {
    return null
  }
  return staticString(nameAttributeOf(opening)?.value)
}

function staticString(value) {
  if (!value) {
    return null
  }
  if (value.type === 'Literal') {
    return typeof value.value === 'string' ? value.value : null
  }
  if (value.type !== 'JSXExpressionContainer') {
    return null
  }
  const { expression } = value
  if (expression.type === 'Literal' && typeof expression.value === 'string') {
    return expression.value
  }
  if (
    expression.type === 'TemplateLiteral' &&
    expression.expressions.length === 0
  ) {
    return expression.quasis[0].value.cooked
  }
  return null
}

// `sourceCode.getScope` only exists from ESLint 8.37; this is what it does.
function acquireScope(scopeManager, node) {
  for (let current = node; current; current = current.parent) {
    const scope = scopeManager.acquire(current, current.type !== 'Program')
    if (scope) {
      return scope.type === 'function-expression-name'
        ? scope.childScopes[0]
        : scope
    }
  }
  return scopeManager.globalScope
}

function findVariable(scope, name) {
  for (let current = scope; current; current = current.upper) {
    const variable = current.set.get(name)
    if (variable) {
      return variable
    }
  }
  return null
}

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Prefer per-icon components over the generic `Icon` from `@cypress-design/react-icon`, which bundles every icon',
      recommended: true,
      url: 'https://github.com/cypress-io/cypress-design/blob/main/packages/eslint-plugin/docs/rules/prefer-tree-shakable-icons.md',
    },
    hasSuggestions: true,
    schema: [],
    messages: {
      genericIcon:
        '`{{local}}` from @cypress-design/react-icon looks icons up by name at runtime, so it bundles the whole icon set. Import each icon as its own component instead (`Icon` + the PascalCase icon name, such as `IconActionPlaySmall`). Keep `{{local}}` only where the icon name is computed at runtime.',
      genericIconWithNames:
        '`{{local}}` from @cypress-design/react-icon looks icons up by name at runtime, so it bundles the whole icon set. Import {{components}} instead. Keep `{{local}}` only where the icon name is computed at runtime.',
      namespaceReexport:
        '`export * as {{name}}` from @cypress-design/react-icon exposes the generic `Icon` as `{{name}}.Icon`, which bundles the whole icon set wherever it is used, and hides those uses from this rule. Re-export the per-icon components you need instead.',
      genericIconReexport:
        'Re-exporting `{{local}}` from @cypress-design/react-icon bundles the whole icon set wherever the re-export is used, and hides those uses from this rule. Re-export the per-icon components you need instead.',
      replaceWithComponent:
        'Replace `<{{local}} name="{{iconName}}">` with `<{{component}}>`.',
    },
  },

  create(context) {
    const sourceCode = context.sourceCode || context.getSourceCode()
    const iconImports = []
    const generics = []
    const namespaces = []
    const openings = []

    const filename = context.filename || context.getFilename()
    const directory = path.isAbsolute(filename)
      ? path.dirname(filename)
      : context.cwd || context.getCwd()

    function declaredVariables(node) {
      return sourceCode.getDeclaredVariables
        ? sourceCode.getDeclaredVariables(node)
        : context.getDeclaredVariables(node)
    }

    function scopeOf(node) {
      return sourceCode.getScope
        ? sourceCode.getScope(node)
        : acquireScope(sourceCode.scopeManager, node)
    }

    // The per-icon component for a literal name, or null when the name isn't
    // in the installed icon set (a typo, or an icon from another version).
    function componentFor(iconName) {
      const ids = knownIcons(directory)
      if (ids && !ids.has(iconName)) {
        return null
      }
      return toComponentName(iconName)
    }

    function componentList(iconNames) {
      return [...new Set(iconNames.map(componentFor).filter(Boolean))]
    }

    function reportGeneric(node, local, iconNames, suggest = []) {
      const components = componentList(iconNames)
      context.report({
        node,
        messageId: components.length ? 'genericIconWithNames' : 'genericIcon',
        data: {
          local,
          components: components.map((name) => `\`${name}\``).join(', '),
        },
        suggest,
      })
    }

    function moduleScopeVariable(name) {
      const globalScope = sourceCode.scopeManager.globalScope
      const moduleScope =
        globalScope.childScopes.find((scope) => scope.type === 'module') ||
        globalScope
      return findVariable(moduleScope, name)
    }

    function existingImportOf(component) {
      for (const declaration of iconImports) {
        for (const specifier of declaration.specifiers) {
          if (
            specifier.importKind !== 'type' &&
            importedName(specifier) === component
          ) {
            return specifier.local.name
          }
        }
      }
      return null
    }

    function rebuildImport(declaration, { remove, add }) {
      const kept = declaration.specifiers.filter((s) => s !== remove)
      const defaultSpecifier = kept.find(
        (s) => s.type === 'ImportDefaultSpecifier',
      )
      const namespaceSpecifier = kept.find(
        (s) => s.type === 'ImportNamespaceSpecifier',
      )
      const named = kept
        .filter((s) => s.type === 'ImportSpecifier')
        .map((s) => sourceCode.getText(s))
      if (add && !namespaceSpecifier) {
        named.push(add)
      }
      const clauses = []
      if (defaultSpecifier) {
        clauses.push(sourceCode.getText(defaultSpecifier))
      }
      if (namespaceSpecifier) {
        clauses.push(sourceCode.getText(namespaceSpecifier))
      }
      if (named.length) {
        clauses.push(`{ ${named.join(', ')} }`)
      }
      const semi = sourceCode.getText(declaration).endsWith(';') ? ';' : ''
      const source = declaration.source.raw
      const statements = []
      if (clauses.length) {
        statements.push(`import ${clauses.join(', ')} from ${source}${semi}`)
      }
      if (add && namespaceSpecifier) {
        statements.push(`import { ${add} } from ${source}${semi}`)
      }
      return statements.join('\n')
    }

    function replaceUsageFixes(fixer, usage, component) {
      const { opening, nameAttribute } = usage
      const fixes = [
        fixer.replaceText(opening.name, component),
        fixer.removeRange([
          sourceCode.getTokenBefore(nameAttribute).range[1],
          nameAttribute.range[1],
        ]),
      ]
      const closing = opening.parent.closingElement
      if (closing) {
        fixes.push(fixer.replaceText(closing.name, component))
      }
      return fixes
    }

    function suggestionFor(generic, iconName, usages) {
      const { specifier, local, otherUsageCount } = generic
      const component = componentFor(iconName)
      if (!component) {
        return null
      }
      const existingLocal = existingImportOf(component)
      if (!existingLocal && moduleScopeVariable(component)) {
        // Something else already owns the name; adding an import would clash.
        return null
      }
      const replacement = existingLocal || component
      // Each element must see the import itself, not a closer binding of the
      // same name, or the rewrite would render that binding instead.
      const expected = existingLocal ? moduleScopeVariable(existingLocal) : null
      if (
        usages.some(
          (usage) =>
            findVariable(scopeOf(usage.opening), replacement) !== expected,
        )
      ) {
        return null
      }
      const removesGeneric = otherUsageCount(iconName) === 0
      return {
        messageId: 'replaceWithComponent',
        data: { local, iconName, component: replacement },
        fix(fixer) {
          const fixes = usages.flatMap((usage) =>
            replaceUsageFixes(fixer, usage, replacement),
          )
          if (existingLocal && !removesGeneric) {
            return fixes
          }
          const declaration = specifier.parent
          const rebuilt = rebuildImport(declaration, {
            remove: removesGeneric ? specifier : null,
            add: existingLocal ? null : component,
          })
          fixes.push(
            rebuilt
              ? fixer.replaceText(declaration, rebuilt)
              : fixer.remove(declaration),
          )
          return fixes
        },
      }
    }

    function collectUsages() {
      for (const opening of openings) {
        const scope = scopeOf(opening)
        const { name } = opening
        if (name.type === 'JSXIdentifier') {
          const variable = findVariable(scope, name.name)
          const generic = generics.find((g) => g.variable === variable)
          if (generic) {
            generic.usages.push({
              opening,
              nameAttribute: nameAttributeOf(opening),
              iconName: literalIconName(opening),
            })
          }
          continue
        }
        if (name.type !== 'JSXMemberExpression') {
          continue
        }
        let root = name
        while (root.type === 'JSXMemberExpression') {
          root = root.object
        }
        const rootVariable =
          root.type === 'JSXIdentifier' ? findVariable(scope, root.name) : null
        // `<Icon.Something />` still needs the generic import.
        const owner =
          rootVariable && generics.find((g) => g.variable === rootVariable)
        if (owner) {
          owner.otherJsxUses += 1
        } else if (
          name.object === root &&
          GENERIC_EXPORTS.has(name.property.name) &&
          namespaces.includes(rootVariable)
        ) {
          const iconName = literalIconName(opening)
          reportGeneric(
            name,
            `${name.object.name}.${name.property.name}`,
            iconName === null ? [] : [iconName],
          )
        }
      }
    }

    function reportNamespaceMembers() {
      for (const variable of namespaces) {
        for (const { identifier } of variable.references) {
          const member = identifier.parent
          if (
            identifier.type === 'Identifier' &&
            member.type === 'MemberExpression' &&
            member.object === identifier &&
            GENERIC_EXPORTS.has(memberPropertyName(member))
          ) {
            reportGeneric(
              member,
              `${identifier.name}.${memberPropertyName(member)}`,
              [],
            )
          }
        }
      }
    }

    return {
      ImportDeclaration(node) {
        if (node.source.value !== ICON_PACKAGE || node.importKind === 'type') {
          return
        }
        iconImports.push(node)
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportNamespaceSpecifier') {
            namespaces.push(...declaredVariables(specifier))
            continue
          }
          if (!isGenericIconSpecifier(specifier)) {
            continue
          }
          const [variable] = declaredVariables(specifier)
          generics.push({
            specifier,
            variable,
            local: specifier.local.name,
            usages: [],
            otherJsxUses: 0,
          })
        }
      },

      ExportAllDeclaration(node) {
        if (
          node.exported &&
          node.source.value === ICON_PACKAGE &&
          node.exportKind !== 'type'
        ) {
          context.report({
            node: node.exported,
            messageId: 'namespaceReexport',
            data: { name: moduleExportName(node.exported) },
          })
        }
      },

      ExportNamedDeclaration(node) {
        if (
          !node.source ||
          node.source.value !== ICON_PACKAGE ||
          node.exportKind === 'type'
        ) {
          return
        }
        for (const specifier of node.specifiers) {
          if (
            specifier.exportKind !== 'type' &&
            GENERIC_EXPORTS.has(moduleExportName(specifier.local))
          ) {
            context.report({
              node: specifier,
              messageId: 'genericIconReexport',
              data: { local: moduleExportName(specifier.local) },
            })
          }
        }
      },

      CallExpression(node) {
        if (!isIconPackageRequire(node)) {
          return
        }
        const { parent } = node
        if (
          parent.type === 'MemberExpression' &&
          parent.object === node &&
          GENERIC_EXPORTS.has(memberPropertyName(parent))
        ) {
          const declarator = parent.parent
          const local =
            declarator.type === 'VariableDeclarator' &&
            declarator.init === parent &&
            declarator.id.type === 'Identifier'
              ? declarator.id.name
              : `require(…).${memberPropertyName(parent)}`
          reportGeneric(parent, local, [])
        } else if (
          parent.type === 'VariableDeclarator' &&
          parent.init === node
        ) {
          if (parent.id.type === 'Identifier') {
            namespaces.push(...declaredVariables(parent))
          } else if (parent.id.type === 'ObjectPattern') {
            for (const property of parent.id.properties) {
              const key =
                property.type === 'Property' && !property.computed
                  ? moduleExportName(property.key)
                  : null
              if (GENERIC_EXPORTS.has(key)) {
                const binding =
                  property.value.type === 'AssignmentPattern'
                    ? property.value.left
                    : property.value
                reportGeneric(
                  property,
                  binding.type === 'Identifier' ? binding.name : key,
                  [],
                )
              }
            }
          }
        }
      },

      TSImportEqualsDeclaration(node) {
        const reference = node.moduleReference
        if (
          node.importKind !== 'type' &&
          reference.type === 'TSExternalModuleReference' &&
          reference.expression.type === 'Literal' &&
          reference.expression.value === ICON_PACKAGE
        ) {
          namespaces.push(...declaredVariables(node))
        }
      },

      JSXOpeningElement(node) {
        openings.push(node)
      },

      'Program:exit'() {
        collectUsages()
        reportNamespaceMembers()
        for (const generic of generics) {
          const { specifier, variable, usages, local, otherJsxUses } = generic
          const nonJsxReferences = variable
            ? variable.references.filter(
                (reference) => reference.identifier.type !== 'JSXIdentifier',
              ).length
            : 0
          const byName = new Map()
          for (const usage of usages) {
            if (usage.iconName === null) {
              continue
            }
            if (!byName.has(usage.iconName)) {
              byName.set(usage.iconName, [])
            }
            byName.get(usage.iconName).push(usage)
          }
          generic.otherUsageCount = (iconName) =>
            nonJsxReferences +
            otherJsxUses +
            usages.filter((usage) => usage.iconName !== iconName).length

          const suggest = [...byName]
            .map(([iconName, named]) => suggestionFor(generic, iconName, named))
            .filter(Boolean)
          reportGeneric(specifier, local, [...byName.keys()], suggest)
        }
      },
    }
  },
}
