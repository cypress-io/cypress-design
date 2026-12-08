import * as path from 'path'
import type { Config } from 'tailwindcss'
import resolvePkg from 'resolve-pkg'
import { tailwindPlugin as shortcuts } from './shortcuts'
import iconPlugin from './tw-icon-plugin'
import { IconExtractor } from './tw-icon-extractor'
import theme from './theme.config'
import detailsOpenVariantPlugin from './tw-details-open-variant-plugin'
import plugin from 'tailwindcss/plugin'
import containerPlugin from '@tailwindcss/container-queries'
import Hocus from 'tailwindcss-hocus'

function defineConfig(config: Config) {
  return config
}

export default (fileGlobs: string[] = []) => {
  const currentPackagePath = resolvePkg('@cypress-design/css')

  if (currentPackagePath) {
    // Only React components and the constants they import at runtime render
    // classes. Scanning siblings like icon-registry, vue-* or eslint-plugin
    // slows every consumer build and emits false-positive classes.
    // UMD and ESM bundles hold the same code, so one format is enough.
    // This is an allowlist rather than `!` patterns because Tailwind applies
    // negated patterns to every content glob, including the consumer's own.
    fileGlobs.push(
      path.resolve(
        currentPackagePath,
        '..', // remove css/ from path
        '@(react|constants)-*/dist/*.umd.js',
      ),
    )
  }

  return defineConfig({
    content: {
      files: fileGlobs,
      extract: ['vue', 'js', 'ts', 'tsx', 'astro'].reduce(
        (acc, ext) => {
          acc[ext] = IconExtractor
          return acc
        },
        {} as Record<string, (content: string) => string[]>,
      ),
    },
    theme,
    plugins: [
      shortcuts,
      iconPlugin,
      detailsOpenVariantPlugin,
      containerPlugin,
      /**
       * hocus + group-hocus plugin
       */
      Hocus,
      /**
       * add antialiased base for entire body
       */
      plugin(({ addBase }) => {
        addBase({
          '@media (min-resolution:2dppx)': {
            body: {
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
            },
          },
        })
      }),
      plugin(({ addComponents }) => {
        addComponents({
          // to allow users to set custom width on buttons, we give it a width by default
          // if we don't set the button with by default, anchors will not have
          // the same size as buttons
          '.cy-button-width': {
            width: 'fit-content',
          },
        })
      }),
    ],
  })
}
