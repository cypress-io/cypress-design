import { describe, it, expect, beforeAll } from 'vitest'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'fs'
import { tmpdir } from 'os'
import { join, resolve } from 'path'
import { rollup } from 'rollup'
import nodeResolve from '@rollup/plugin-node-resolve'
import { build } from 'esbuild'
import webpack from 'webpack'

/**
 * Bundles a consumer that imports a single icon from the built packages and
 * checks that unused icons (and the rest of the icon registry) are dropped.
 *
 * Packages are imported by name so their `sideEffects` flag is honored, the
 * same way a consuming app resolves them. This runs against `dist/`, so the
 * packages must be built first (`yarn build:components`).
 */

const ROOT = resolve(__dirname, '../..')
const EXTERNALS = ['vue', 'react', 'react-dom', 'clsx']

const USED_ICON = 'action-play-small'
// Any icon the entry does not import. Its name appears both in the generated
// component and in the registry metadata, so finding it means a leak.
const UNUSED_ICON = 'action-add-circle-large'
// A single icon is ~13 KB. A full bundle is ~500 KB, so this leaves headroom
// for normal growth while still catching a regression.
const MAX_BYTES = 50_000

const isExternal = (id: string) =>
  EXTERNALS.some((name) => id === name || id.startsWith(`${name}/`))

async function bundleWithRollup(code: string) {
  const bundle = await rollup({
    input: 'entry',
    external: isExternal,
    onwarn: () => {},
    plugins: [
      {
        name: 'virtual-entry',
        resolveId: (id) => (id === 'entry' ? id : null),
        load: (id) => (id === 'entry' ? code : null),
      },
      nodeResolve({ rootDir: ROOT }),
    ],
  })
  const { output } = await bundle.generate({ format: 'esm' })
  await bundle.close()
  return output[0].code
}

async function bundleWithEsbuild(code: string) {
  const result = await build({
    stdin: { contents: code, resolveDir: ROOT, loader: 'js' },
    bundle: true,
    format: 'esm',
    write: false,
    external: EXTERNALS,
    logLevel: 'silent',
  })
  return result.outputFiles[0].text
}

// How the Cypress runner bundles the reporter: webpack drops modules it can
// prove unused, but with no minifier nothing inside a kept module is removed.
// Only one module per icon keeps unused icons out of this bundle.
async function bundleWithUnminifiedWebpack(code: string) {
  const dir = mkdtempSync(join(tmpdir(), 'icon-tree-shaking-'))
  try {
    writeFileSync(join(dir, 'entry.mjs'), code)
    const stats = await new Promise<webpack.Stats | undefined>((res, rej) =>
      webpack(
        {
          mode: 'none',
          entry: join(dir, 'entry.mjs'),
          output: { path: dir, filename: 'out.js' },
          externals: EXTERNALS,
          optimization: {
            usedExports: true,
            sideEffects: true,
            minimize: false,
          },
          resolve: { modules: [join(ROOT, 'node_modules')] },
        },
        (err, result) => (err ? rej(err) : res(result)),
      ),
    )
    if (stats?.hasErrors()) throw new Error(stats.toString('errors-only'))
    return readFileSync(join(dir, 'out.js'), 'utf8')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

const bundlers = {
  rollup: bundleWithRollup,
  esbuild: bundleWithEsbuild,
}

describe.each(['vue', 'react'])(
  '@cypress-design/%s-icon tree shaking',
  (framework) => {
    const pkg = `@cypress-design/${framework}-icon`

    beforeAll(() => {
      const dist = resolve(__dirname, framework, 'dist/index.es.mjs')
      if (!existsSync(dist)) {
        throw new Error(
          `${pkg} is not built (${dist} is missing). Run \`yarn build:components\` first.`,
        )
      }
    })

    describe.each(Object.entries(bundlers))('with %s', (_, bundle) => {
      it('only includes the imported icon', async () => {
        const output = await bundle(
          `import { IconActionPlaySmall } from '${pkg}'\nconsole.log(IconActionPlaySmall)`,
        )

        expect(output).toContain(USED_ICON)
        expect(output).not.toContain(UNUSED_ICON)
        expect(output.length).toBeLessThan(MAX_BYTES)
      })

      it('drops everything when nothing is used', async () => {
        const output = await bundle(`import '${pkg}'`)

        expect(output).not.toContain(USED_ICON)
        expect(output).not.toContain(UNUSED_ICON)
      })
    })
  },
)

describe('@cypress-design/react-icon with unminified webpack', () => {
  const pkg = '@cypress-design/react-icon'

  it('only includes the imported icons', async () => {
    const output = await bundleWithUnminifiedWebpack(
      `import { IconActionPlaySmall, IconStatusRunningOutline } from '${pkg}'\nconsole.log(IconActionPlaySmall, IconStatusRunningOutline)`,
    )

    expect(output).toContain(USED_ICON)
    expect(output).not.toContain(UNUSED_ICON)
    expect(output).not.toContain('iconsMetadata')
    expect(output).not.toContain('iconSet')
    expect(output).not.toContain('compileIcon')
    expect(output.length).toBeLessThan(MAX_BYTES)
  })

  it('supports importing one icon by path', async () => {
    const output = await bundleWithUnminifiedWebpack(
      `import { IconActionPlaySmall } from '${pkg}/icons/IconActionPlaySmall'\nconsole.log(IconActionPlaySmall)`,
    )

    expect(output).toContain(USED_ICON)
    expect(output).not.toContain(UNUSED_ICON)
    expect(output.length).toBeLessThan(MAX_BYTES)
  })

  it('includes every icon only when the generic Icon is used', async () => {
    const output = await bundleWithUnminifiedWebpack(
      `import { Icon } from '${pkg}'\nconsole.log(Icon)`,
    )

    expect(output).toContain('iconsMetadata')
    expect(output).toContain(UNUSED_ICON)
    // The registry's data, not a second copy in named icon components
    expect(output).not.toContain('IconActionAddCircleLarge')
  })
})
