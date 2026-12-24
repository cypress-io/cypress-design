import { globbySync } from 'globby'
import rootRollupConfig from '../../react.rollup.config.mjs'
import pkg from './package.json' with { type: 'json' }

const config = () =>
  rootRollupConfig({
    input: './index.ts',
    external: Object.keys(pkg.dependencies),
  })

const { output: cjsOutput } = config()

// Every source module is an entry, so each icon is its own ESM file. Bundlers
// that only prune whole modules (webpack without a minifier) then keep just
// the icons an app imports, and never the generic `Icon` or the registry's
// icon data unless the app uses `Icon`.
const esmEntries = [
  'index.ts',
  'Icon.tsx',
  'compileProperties.ts',
  'useIconProps.ts',
  ...globbySync(['icons/*.ts', 'animated/*.{ts,tsx}'], {
    ignore: ['**/*.cy.tsx', '**/_testUtils.tsx'],
  }),
]

export default [
  { ...config(), output: cjsOutput.filter(({ format }) => format === 'cjs') },
  {
    ...config(),
    input: Object.fromEntries(
      esmEntries.map((file) => [file.replace(/\.tsx?$/, ''), file]),
    ),
    output: {
      dir: './dist',
      format: 'esm',
      sourcemap: true,
      entryFileNames: ({ name }) =>
        name === 'index' ? 'index.es.mjs' : '[name].mjs',
      // Keeps TypeScript's helpers out of the entry files, so each entry
      // holds only its own module
      manualChunks: (id) =>
        /[/\\]tslib[/\\]/.test(id) ? 'helpers' : undefined,
      chunkFileNames: '[name].mjs',
    },
  },
]
