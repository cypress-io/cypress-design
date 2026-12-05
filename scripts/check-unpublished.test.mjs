import { afterEach, describe, it, expect, vi } from 'vitest'
import { findUnpublished } from './check-unpublished.mjs'

const CSS = { name: '@cypress-design/css', version: '1.0.0' }
const ICON = { name: '@cypress-design/vue-icon', version: '3.6.0' }

function stubRegistry(published, status = 404) {
  vi.stubGlobal('fetch', async (href) => {
    const id = href.replace('https://registry.npmjs.org/', '')
    if (published.includes(id)) return { ok: true, status: 200 }
    return { ok: status < 400, status }
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('findUnpublished', () => {
  it('lists versions the registry answers 404 for', async () => {
    stubRegistry(['@cypress-design/css/1.0.0'])
    expect(await findUnpublished([ICON, CSS])).toEqual([
      '@cypress-design/vue-icon@3.6.0',
    ])
  })

  it('is empty when every public version is published', async () => {
    stubRegistry(['@cypress-design/css/1.0.0'])
    expect(await findUnpublished([CSS])).toEqual([])
  })

  it('skips private packages', async () => {
    stubRegistry([])
    expect(
      await findUnpublished([
        { name: 'docs', version: '0.0.0', private: true },
      ]),
    ).toEqual([])
  })

  it('throws on other errors so an outage is not reported as unpublished', async () => {
    stubRegistry([], 503)
    await expect(findUnpublished([CSS])).rejects.toThrow('503')
  })
})
