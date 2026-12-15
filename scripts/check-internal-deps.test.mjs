import { describe, it, expect } from 'vitest'
import { checkPackage, trackedImports } from './check-internal-deps.mjs'

const ICON = '@cypress-design/vue-icon'
const MODAL = '@cypress-design/vue-modal'
const versions = new Map([
  [ICON, '3.3.2'],
  [MODAL, '1.0.0'],
])

describe('checkPackage ranges', () => {
  it('passes a workspace:^ range that includes the current version', () => {
    const pkg = { name: MODAL, dependencies: { [ICON]: 'workspace:^3.0.0' } }
    expect(checkPackage(pkg, versions, null)).toEqual([])
  })

  it('flags a * range', () => {
    const pkg = { name: MODAL, dependencies: { [ICON]: '*' } }
    expect(checkPackage(pkg, versions, null)).toEqual([
      { dependency: ICON, reason: 'is "*", use "workspace:^3.3.2"' },
    ])
  })

  it('flags a workspace range without a version', () => {
    const pkg = { name: MODAL, dependencies: { [ICON]: 'workspace:^' } }
    expect(checkPackage(pkg, versions, null)).toHaveLength(1)
  })

  it('flags a workspace range that excludes the current version', () => {
    const pkg = { name: MODAL, dependencies: { [ICON]: 'workspace:^1.0.0' } }
    expect(checkPackage(pkg, versions, null)).toEqual([
      {
        dependency: ICON,
        reason:
          '"workspace:^1.0.0" doesn\'t include 3.3.2, use "workspace:^3.3.2"',
      },
    ])
  })

  it('leaves peerDependencies ranges alone', () => {
    const pkg = { name: MODAL, peerDependencies: { [ICON]: '^3.0.0' } }
    expect(checkPackage(pkg, versions, null)).toEqual([])
  })

  it('ignores devDependencies and non-workspace packages', () => {
    const pkg = {
      name: MODAL,
      dependencies: { clsx: '*' },
      devDependencies: { [ICON]: '*' },
    }
    expect(checkPackage(pkg, versions, null)).toEqual([])
  })
})

describe('checkPackage dist imports', () => {
  const declared = { [ICON]: 'workspace:^3.3.2' }

  it('flags a dist import listed only in devDependencies', () => {
    const pkg = { name: MODAL, devDependencies: { [ICON]: '*' } }
    expect(checkPackage(pkg, versions, [ICON])).toEqual([
      {
        dependency: ICON,
        reason: 'imported from dist/ but only in devDependencies',
      },
    ])
  })

  it('flags a dist import that is not listed at all', () => {
    expect(checkPackage({ name: MODAL }, versions, [ICON])).toEqual([
      {
        dependency: ICON,
        reason: 'imported from dist/ but not in dependencies',
      },
    ])
  })

  it('passes when the dist import is a dependency or peer', () => {
    expect(
      checkPackage({ name: MODAL, dependencies: declared }, versions, [ICON]),
    ).toEqual([])
    expect(
      checkPackage({ name: MODAL, peerDependencies: declared }, versions, [
        ICON,
      ]),
    ).toEqual([])
  })

  it('ignores a package importing itself', () => {
    expect(checkPackage({ name: MODAL }, versions, [MODAL])).toEqual([])
  })
})

describe('checkPackage React imports', () => {
  const REACT_PKG = '@cypress-design/react-tooltip'
  const peers = { react: '^18.0.0', 'react-dom': '^18.0.0' }

  it('passes when react and react-dom are peers', () => {
    const pkg = { name: REACT_PKG, peerDependencies: peers }
    expect(checkPackage(pkg, versions, ['react', 'react-dom'])).toEqual([])
  })

  it('flags react imported but not a peer, even with a devDependency', () => {
    const pkg = { name: REACT_PKG, devDependencies: { react: '18' } }
    expect(checkPackage(pkg, versions, ['react'])).toEqual([
      {
        dependency: 'react',
        reason: 'imported from dist/ but not in peerDependencies',
      },
    ])
  })

  it('flags react-dom in dependencies, which would ship a second copy', () => {
    const pkg = {
      name: REACT_PKG,
      dependencies: { 'react-dom': '^18.0.0' },
      peerDependencies: { react: '^18.0.0' },
    }
    expect(checkPackage(pkg, versions, ['react', 'react-dom'])).toEqual([
      {
        dependency: 'react-dom',
        reason:
          'is in dependencies, move it to peerDependencies so apps load one copy',
      },
    ])
  })
})

describe('checkPackage React peers of dependencies', () => {
  const TOOLTIP = '@cypress-design/react-tooltip'
  const RESULTS = '@cypress-design/react-runresults'
  const reactVersions = new Map([
    [TOOLTIP, '2.2.2'],
    [RESULTS, '1.2.0'],
  ])
  const peers = new Map([
    [TOOLTIP, { react: '^18.0.0', 'react-dom': '^18.0.0', clsx: '*' }],
  ])
  const dependencies = { [TOOLTIP]: 'workspace:^2.2.2' }

  it("flags a dependency's react-dom peer the package doesn't pass on", () => {
    const pkg = {
      name: RESULTS,
      dependencies,
      peerDependencies: { react: '^18.0.0' },
    }
    expect(checkPackage(pkg, reactVersions, ['react'], peers)).toEqual([
      {
        dependency: 'react-dom',
        reason: `is a peer of ${TOOLTIP}, list it in peerDependencies`,
      },
    ])
  })

  it('passes when the package passes the React peers on', () => {
    const pkg = {
      name: RESULTS,
      dependencies,
      peerDependencies: { react: '^18.0.0', 'react-dom': '^18.0.0' },
    }
    expect(checkPackage(pkg, reactVersions, ['react'], peers)).toEqual([])
  })

  it('ignores the peers of a devDependency', () => {
    const pkg = {
      name: RESULTS,
      devDependencies: { [TOOLTIP]: '*' },
      peerDependencies: { react: '^18.0.0' },
    }
    expect(checkPackage(pkg, reactVersions, ['react'], peers)).toEqual([])
  })

  it('reports a react-dom that is both imported and inherited once', () => {
    const pkg = { name: RESULTS, dependencies }
    expect(
      checkPackage(pkg, reactVersions, ['react', 'react-dom'], peers),
    ).toEqual([
      {
        dependency: 'react',
        reason: 'imported from dist/ but not in peerDependencies',
      },
      {
        dependency: 'react-dom',
        reason: 'imported from dist/ but not in peerDependencies',
      },
    ])
  })
})

describe('trackedImports', () => {
  it('finds static, re-export and dynamic imports, reduced to package names', async () => {
    const code = `
      import { IconX } from '@cypress-design/vue-icon'
      export { a } from '@cypress-design/vue-tooltip'
      const m = import('@cypress-design/icon-registry/dist/x')
      import vue from 'vue'`
    expect(await trackedImports(code)).toEqual([
      ICON,
      '@cypress-design/vue-tooltip',
      '@cypress-design/icon-registry',
    ])
  })

  it('reduces react and react-dom subpaths and skips lookalikes', async () => {
    const code = `
      import * as React from 'react'
      import { jsx } from 'react/jsx-runtime'
      import { createPortal } from 'react-dom'
      import { createRoot } from 'react-dom/client'
      import { useFloating } from '@floating-ui/react'
      import x from 'react-is'`
    expect(await trackedImports(code)).toEqual([
      'react',
      'react',
      'react-dom',
      'react-dom',
    ])
  })
})
