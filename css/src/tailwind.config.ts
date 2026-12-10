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
    // Other siblings (icon-registry, vue-*, tooling) render no React classes and
    // only slow the scan. UMD and ESM bundles match, so one format is enough.
    // An allowlist, not `!` patterns: Tailwind applies negations to every
    // content glob, so they'd also block files the consumer passes in.
    fileGlobs.push(
      path.resolve(
        currentPackagePath,
        '..', // the @cypress-design folder that holds the sibling packages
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
