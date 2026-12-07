import commonjs from '@rollup/plugin-commonjs'
import resolve from '@rollup/plugin-node-resolve'
import typescript from '@rollup/plugin-typescript'
import postcss from 'rollup-plugin-postcss'
import { createRequire } from 'node:module'
import pkg from './package.json' with { type: 'json' }

const require = createRequire(import.meta.url)

const external = Object.keys(pkg.dependencies)

// `tailwindcss/colors` loads picocolors, which calls `tty.isatty()` on import
// and breaks browser bundlers. Inline the palette as static data instead.
// Deprecated colors are getters that log a warning, so skip them.
const TAILWIND_COLORS_ID = '\0tailwind-colors'
const inlineTailwindColors = () => ({
  name: 'inline-tailwind-colors',
  resolveId: (id) => (id === 'tailwindcss/colors' ? TAILWIND_COLORS_ID : null),
  load(id) {
    if (id !== TAILWIND_COLORS_ID) return null
    const descriptors = Object.getOwnPropertyDescriptors(
      require('tailwindcss/colors'),
    )
    const palette = Object.fromEntries(
      Object.entries(descriptors)
        .filter(([, descriptor]) => 'value' in descriptor)
        .map(([name, descriptor]) => [name, descriptor.value]),
    )
    return `export default ${JSON.stringify(palette)}`
  },
})

const exports = Object.keys(pkg.exports)
  .filter((r) => r !== '.' && !r.endsWith('.json'))
  .map((r) => r.replace(/^\.\/dist\//, '').replace(/^\.\//, ''))

const config = ({ input, outputFile }) => {
  return {
    input,
    output: [
      {
        file: `${outputFile}.cjs.js`,
        format: 'cjs',
        exports: 'auto',
        sourcemap: true,
      },
      {
        file: `${outputFile}.es.mjs`,
        format: 'esm',
        sourcemap: true,
      },
    ],
    plugins: [
      inlineTailwindColors(),
      resolve(),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.build.json',
        sourceMap: true,
        declaration: false,
        declarationMap: false,
        outDir: './dist',
      }),
      postcss({
        minimize: true,
        modules: false,
        extensions: ['.css'],
        inject: false,
        writeDefinitions: true,
        extract: 'index.css',
      }),
    ],
    external,
  }
}

export default [
  config({
    input: './src/index.ts',
    outputFile: './dist/index',
  }),
  ...exports
    .filter((ex) => !ex.endsWith('.css'))
    .map((ex) => {
      return config({ input: `./src/${ex}.ts`, outputFile: `./dist/${ex}` })
    }),
]
