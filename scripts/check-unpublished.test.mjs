import { describe, it, expect } from 'vitest'
import { findUnpublished, isPublished } from './check-unpublished.mjs'

const registry = (published, status = 404) =>
  async function fetchImpl(href) {
    const id = href.replace('https://registry.npmjs.org/', '')
    if (published.includes(id)) return { ok: true, status: 200 }
    return { ok: status < 400, status }
  }

describe('isPublished', () => {
  it('is true when the registry has the version', async () => {
    const fetchImpl = registry(['@cypress-design/css/1.0.0'])
    expect(await isPublished('@cypress-design/css', '1.0.0', fetchImpl)).toBe(
      true,
    )
  })

  it('is false when the registry answers 404', async () => {
    expect(
      await isPublished('@cypress-design/css', '2.0.0', registry([])),
    ).toBe(false)
  })

  it('throws on any other error so an outage is not reported as unpublished', async () => {
    await expect(
      isPublished('@cypress-design/css', '1.0.0', registry([], 503)),
    ).rejects.toThrow('503')
  })
})

describe('findUnpublished', () => {
  it('lists public versions missing from npm and skips private packages', async () => {
    const packages = [
      { name: '@cypress-design/vue-icon', version: '3.6.0' },
      { name: '@cypress-design/react-icon', version: '3.6.0' },
      { name: '@cypress-design/css', version: '1.0.0' },
      { name: 'docs', version: '0.0.0', private: true },
    ]
    const fetchImpl = registry(['@cypress-design/css/1.0.0'])
    expect(await findUnpublished(packages, fetchImpl)).toEqual([
      '@cypress-design/react-icon@3.6.0',
      '@cypress-design/vue-icon@3.6.0',
    ])
  })

  it('is empty when every public version is published', async () => {
    const packages = [{ name: '@cypress-design/css', version: '1.0.0' }]
    expect(
      await findUnpublished(packages, registry(['@cypress-design/css/1.0.0'])),
    ).toEqual([])
  })
})
