import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { rollup, type Plugin } from 'rollup'
import TailwindKeepRollupPlugin from './tailwind-keep-rollup-plugin'

describe('TailwindKeepRollupPlugin', () => {
  let dir: string

  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), 'tailwind-keep-'))
  })

  afterEach(() => rm(dir, { recursive: true, force: true }))

  async function keptClasses(source: string, compiled: string) {
    const input = join(dir, 'Component.tsx')
    await writeFile(input, source)
    const bundle = await rollup({
      input,
      external: ['react', '@cypress-design/react-icon'],
      plugins: [
        TailwindKeepRollupPlugin() as Plugin,
        // @rollup/plugin-typescript compiles in `load`, before any `transform`
        {
          name: 'compile-in-load',
          load: (id) => (id === input ? compiled : null),
        },
      ],
    })
    const { output } = await bundle.generate({ format: 'esm' })
    return output[0].code.match(/<wind-keep class="([^"]*)">/)?.[1].split(' ')
  }

  it('should keep icon colors that are compiled before the plugin runs', async () => {
    const classes = await keptClasses(
      `export default () => (
        <IconChevronDownSmall
          strokeColor="gray-300"
          className="rounded-full"
        />
      )`,
      `export default () => React.createElement(IconChevronDownSmall, { strokeColor: "gray-300", className: "rounded-full" })`,
    )
    expect(classes).toContain('icon-dark-gray-300')
    expect(classes).toContain('rounded-full')
  })

  it('should not keep classes that only appear in comments', async () => {
    const classes = await keptClasses(
      `// the table is hidden until it opens
      export default () => <IconChevronDownSmall strokeColor="gray-300" />`,
      `export default () => React.createElement(IconChevronDownSmall, { strokeColor: "gray-300" })`,
    )
    expect(classes).toEqual(['icon-dark-gray-300'])
  })
})
