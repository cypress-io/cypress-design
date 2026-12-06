import { describe, it, expect } from 'vitest'
import { checkPackage, REPOSITORY_URL } from './check-repository-field.mjs'

const NAME = '@cypress-design/vue-accordion'
const DIR = 'components/Accordion/vue'

describe('checkPackage', () => {
  it('passes a repository field for this repo and folder', () => {
    const pkg = {
      name: NAME,
      repository: { type: 'git', url: REPOSITORY_URL, directory: DIR },
    }
    expect(checkPackage(pkg, DIR)).toEqual([])
  })

  it('flags a missing repository field', () => {
    expect(checkPackage({ name: NAME }, DIR)).toEqual([
      'has no "repository" field',
    ])
  })

  it('flags the string shorthand, which carries no directory', () => {
    const pkg = { name: NAME, repository: 'github:cypress-io/cypress-design' }
    expect(checkPackage(pkg, DIR)).toHaveLength(1)
  })

  it('flags a url for another repo', () => {
    const pkg = {
      name: NAME,
      repository: {
        type: 'git',
        url: 'git+https://github.com/cypress-io/cypress.git',
        directory: DIR,
      },
    }
    expect(checkPackage(pkg, DIR)).toEqual([
      `"repository.url" is "git+https://github.com/cypress-io/cypress.git", use "${REPOSITORY_URL}"`,
    ])
  })

  it('flags a directory copied from another package', () => {
    const pkg = {
      name: NAME,
      repository: {
        type: 'git',
        url: REPOSITORY_URL,
        directory: 'components/Accordion/react',
      },
    }
    expect(checkPackage(pkg, DIR)).toEqual([
      `"repository.directory" is "components/Accordion/react", use "${DIR}"`,
    ])
  })
})
