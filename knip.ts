import type { KnipConfig } from 'knip'

// Component workspaces get `vue` from the root, so knip's built-in Vue
// compiler (enabled per workspace by a `vue` dependency) never runs on their
// SFCs and every import inside them goes unseen.
const scriptBlocks = /<script\b[^>]*>([\s\S]*?)<\/script>/g

const config: KnipConfig = {
  // Listing only these add-on types keeps every default type enabled too.
  include: ['nsExports', 'nsTypes'],
  // A hint left in the output teaches people to skim past real findings.
  treatConfigHintsAsErrors: true,
  // `docs/public/` holds static files served as-is, including the generated
  // token stylesheets that `docs/.gitignore` hides from git.
  ignore: ['docs/public/**'],
  // `@cypress-design/rollup-plugin-tailwind-keep` is imported from the shared
  // `components/*.rollup.config.mjs` and `components/vue.vite.config.ts`, which
  // belong to the root workspace. `@percy/cli` only runs as the Cypress action's
  // `command-prefix` in CI.
  ignoreDependencies: [
    '@cypress-design/rollup-plugin-tailwind-keep',
    '@percy/cli',
  ],
  // CI downloads the Vale binary; it isn't an npm package.
  ignoreBinaries: ['vale'],
  ignoreIssues: {
    // React components export both a named and a default binding on purpose.
    'components/*/react/**': ['duplicates'],
    // Once built, the published Tooltip types import `@floating-ui/core` and
    // `@floating-ui/utils`, which reach the package only through
    // `@floating-ui/dom`. Unlike `ignore`, `ignoreIssues` doesn't raise an
    // unused-pattern hint where `dist/` hasn't been built, as in CI.
    'components/Tooltip/vue/dist/**': ['unlisted'],
    // Only the generated icon modules in `components/Icon/react/icons/` call
    // it, and they're git-ignored, so knip never reads them.
    'components/Icon/react/useIconProps.ts': ['exports'],
  },
  compilers: {
    // `;` keeps a statement left open at the end of one block from running
    // into the next.
    vue: (text: string) =>
      [...text.matchAll(scriptBlocks)].map(([, body]) => body).join('\n;\n'),
  },
  workspaces: {
    '.': {
      entry: [
        'scripts/*.mjs',
        '_templates/**/*.cjs',
        'cypress/support/*.ts',
        'docs/src/**/*.cy.ts',
      ],
      astro: {
        config: ['docs/astro.config.mjs'],
        entry: ['docs/src/pages/**/*.{astro,mdx,md,ts}', 'docs/src/env.d.ts'],
      },
    },
    'components/*/react': {
      entry: ['**/*.cy.tsx'],
      rollup: ['rollup.config.mjs', 'rollup.dts.config.mjs'],
    },
    'components/*/vue': {
      entry: ['index.ts', '**/*.cy.tsx'],
    },
    // Favicon has no component tests, so the shared `**/*.cy.tsx` entry
    // matches nothing there. Knip's defaults already find `index.ts` and
    // `rollup.config.mjs`.
    'components/Favicon/react': {},
    'components/Favicon/vue': {},
    'components/TestResult/vue': {
      entry: ['index.ts', '**/*.cy.tsx'],
      // The build bundles vue-statusicon, which imports icon-registry and
      // leaves it external, so the built dist imports it at runtime.
      ignoreDependencies: ['@cypress-design/icon-registry'],
    },
    css: {
      // Rollup's postcss plugin loads the root `postcss.config.mjs`.
      // `color-constants` is never imported, but it makes
      // `turbo run build --filter=@cypress-design/css` build it first, which
      // CI relies on before building icon-registry.
      ignoreDependencies: ['autoprefixer', '@cypress-design/color-constants'],
    },
    'packages/eslint-plugin': {
      // Rules are loaded at runtime with `requireindex`, and
      // `eslint-doc-generator` loads its rc file by name.
      entry: ['lib/rules/*.js', '.eslint-doc-generatorrc.js'],
      // `eslint-module-utils/resolve` falls back to the `node` resolver,
      // which it requires by name, when no `import/resolver` is configured.
      ignoreDependencies: ['eslint-import-resolver-node'],
    },
    'icon-registry': {
      entry: ['*.mjs', 'svgo-plugins/*.js'],
    },
  },
}

export default config
