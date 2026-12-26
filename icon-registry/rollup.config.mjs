import commonjs from '@rollup/plugin-commonjs'
import resolvePlugin from '@rollup/plugin-node-resolve'
import typescript from '@rollup/plugin-typescript'
import * as url from 'url'
import { resolve } from 'path'

const __dirname = url.fileURLToPath(new URL('.', import.meta.url))
const src = (file) => resolve(__dirname, './src', file)

const plugins = (tsOptions = {}) => [
  resolvePlugin(),
  commonjs(),
  typescript({
    tsconfig: resolve(__dirname, './tsconfig.json'),
    ...tsOptions,
  }),
]

// One ESM file per source module. Bundlers that only prune whole modules
// (webpack without a minifier) then drop `iconsData` unless something
// imports it, so the helpers named icons use don't carry every SVG body.
const esmEntries = [
  'index',
  'iconProps',
  'iconsData',
  'logos',
  'animated-icons',
  'componentAttributes',
  'compileIcon',
  'animationStyles',
]

export default [
  {
    input: Object.fromEntries(
      esmEntries.map((name) => [name, src(`${name}.ts`)]),
    ),
    output: {
      dir: resolve(__dirname, './dist'),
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
    plugins: plugins(),
  },
  {
    input: src('index.ts'),
    output: {
      file: resolve(__dirname, './dist/index.umd.js'),
      format: 'umd',
      exports: 'auto',
      sourcemap: true,
      name: 'CypressIconRegistry',
    },
    plugins: plugins({ declaration: false, declarationMap: false }),
  },
]
