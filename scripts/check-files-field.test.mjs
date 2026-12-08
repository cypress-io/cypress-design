import { describe, it, expect } from 'vitest'
import { checkPackage, isIgnored } from './check-files-field.mjs'

const ENTRIES = {
  main: './dist/index.umd.js',
  module: './dist/index.es.mjs',
  typings: './dist/index.d.ts',
  exports: {
    '.': {
      import: './dist/index.es.mjs',
      require: './dist/index.umd.js',
      types: './dist/index.d.ts',
    },
  },
}

describe('checkPackage', () => {
  it('passes an allow-list that covers every entry point', () => {
    const pkg = { ...ENTRIES, files: ['dist', 'ReadMe.md', 'CHANGELOG.md'] }
    expect(checkPackage(pkg)).toEqual([])
  })

  it('flags a missing allow-list', () => {
    expect(checkPackage(ENTRIES)).toEqual([
      'has no "files" allow-list, so npm publishes the whole folder',
    ])
  })

  it.each([['./*'], ['/*'], ['.'], ['**']])(
    'flags %s as a wildcard, once',
    (entry) => {
      expect(checkPackage({ ...ENTRIES, files: [entry] })).toEqual([
        `"files" lists ${JSON.stringify(entry)}, which publishes the whole folder; list the folders and docs it ships instead`,
      ])
    },
  )

  it('accepts entries with a leading ./ or /', () => {
    expect(checkPackage({ ...ENTRIES, files: ['/dist'] })).toEqual([])
    expect(checkPackage({ ...ENTRIES, files: ['./dist/'] })).toEqual([])
  })

  it('flags a bin the allow-list leaves out', () => {
    const pkg = {
      ...ENTRIES,
      bin: { 'cypress-favicon': './bin/cypress-favicon.mjs' },
      files: ['dist'],
    }
    expect(checkPackage(pkg)).toEqual([
      `"files" doesn't include entry point "bin/cypress-favicon.mjs"`,
    ])
  })

  it('accepts subpath patterns and package.json in exports', () => {
    const pkg = {
      exports: {
        './assets/*': './assets/*',
        './package.json': './package.json',
      },
      files: ['assets'],
    }
    expect(checkPackage(pkg)).toEqual([])
  })

  it('accepts a glob in files that matches the entry point', () => {
    const pkg = { main: './dist/index.umd.js', files: ['dist/*.js'] }
    expect(checkPackage(pkg)).toEqual([])
  })
})

describe('isIgnored', () => {
  it('matches the Changesets ignore globs', () => {
    const ignore = ['@cypress-design/vue-*', '@cypress-design-test/vue-app']
    expect(isIgnored('@cypress-design/vue-button', ignore)).toBe(true)
    expect(isIgnored('@cypress-design-test/vue-app', ignore)).toBe(true)
    expect(isIgnored('@cypress-design/react-button', ignore)).toBe(false)
  })
})
