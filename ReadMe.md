# Cypress Design System

## Usage

### See the docs

The documentation website for this repo is published after each commit to the main branch.

You can find the last published version at <https://design.cypress.io>.

### Install the CSS package

First install the css package, tailwind and autoprefixer

```bash
npm install --save-dev @cypress-design/css tailwindcss autoprefixer
```

Then configure your tailwind.config.cjs using the following template

```js
// tailwind.config.cjs
const { TailwindConfig } = require('@cypress-design/css/tailwind')

module.exports = TailwindConfig([
  './index.html',
  './src/**/*.{vue,js,ts,jsx,tsx}',
])
```

See the [color tokens in the docs](https://design.cypress.io/colors).

### Install each component independently

Components need the css package to work properly. Make sure you have fully setup the `@cypress-design/css` before installing any component.

To make sure each component fix is never blocked by an ongoing refactoring, we decided to publish each component as its own package.

Install the React package for each component you need. For the Cypress Button, run

```bash
npm install @cypress-design/react-button
```

### Vue packages are deprecated

The `@cypress-design/vue-*` packages are deprecated. They stay in this repo and on npm, but they get no new features, fixes, or releases. All forward changes and releases are for the React packages. If your project uses a Vue package, plan to move to its React counterpart. See [Deprecated Vue packages](#deprecated-vue-packages) for each one.

If a Vue package needs an emergency fix, such as a security issue, follow [`.agents/skills/emergency-vue-release.md`](.agents/skills/emergency-vue-release.md).

See [Published packages](#published-packages) for every supported component package, [Shared packages](#shared-packages) for the ones that aren't tied to React, and [the docs](https://design.cypress.io) for how to use each one.

### Published packages

Each badge shows the package name and its latest version on npm. Select a badge to open the package page.

| React                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [![@cypress-design/react-accordion](https://img.shields.io/npm/v/@cypress-design/react-accordion?label=%40cypress-design%2Freact-accordion&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-accordion)             |
| [![@cypress-design/react-alert](https://img.shields.io/npm/v/@cypress-design/react-alert?label=%40cypress-design%2Freact-alert&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-alert)                             |
| [![@cypress-design/react-button](https://img.shields.io/npm/v/@cypress-design/react-button?label=%40cypress-design%2Freact-button&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-button)                         |
| [![@cypress-design/react-checkbox](https://img.shields.io/npm/v/@cypress-design/react-checkbox?label=%40cypress-design%2Freact-checkbox&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-checkbox)                 |
| [![@cypress-design/react-docmenu](https://img.shields.io/npm/v/@cypress-design/react-docmenu?label=%40cypress-design%2Freact-docmenu&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-docmenu)                     |
| [![@cypress-design/react-favicon](https://img.shields.io/npm/v/@cypress-design/react-favicon?label=%40cypress-design%2Freact-favicon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-favicon)                     |
| [![@cypress-design/react-icon](https://img.shields.io/npm/v/@cypress-design/react-icon?label=%40cypress-design%2Freact-icon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-icon)                                 |
| [![@cypress-design/react-logo](https://img.shields.io/npm/v/@cypress-design/react-logo?label=%40cypress-design%2Freact-logo&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-logo)                                 |
| [![@cypress-design/react-menu](https://img.shields.io/npm/v/@cypress-design/react-menu?label=%40cypress-design%2Freact-menu&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-menu)                                 |
| [![@cypress-design/react-modal](https://img.shields.io/npm/v/@cypress-design/react-modal?label=%40cypress-design%2Freact-modal&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-modal)                             |
| [![@cypress-design/react-progressbar](https://img.shields.io/npm/v/@cypress-design/react-progressbar?label=%40cypress-design%2Freact-progressbar&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-progressbar)     |
| [![@cypress-design/react-runresults](https://img.shields.io/npm/v/@cypress-design/react-runresults?label=%40cypress-design%2Freact-runresults&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-runresults)         |
| [![@cypress-design/react-select](https://img.shields.io/npm/v/@cypress-design/react-select?label=%40cypress-design%2Freact-select&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-select)                         |
| [![@cypress-design/react-spec-results](https://img.shields.io/npm/v/@cypress-design/react-spec-results?label=%40cypress-design%2Freact-spec-results&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-spec-results) |
| [![@cypress-design/react-spinner](https://img.shields.io/npm/v/@cypress-design/react-spinner?label=%40cypress-design%2Freact-spinner&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-spinner)                     |
| [![@cypress-design/react-statusicon](https://img.shields.io/npm/v/@cypress-design/react-statusicon?label=%40cypress-design%2Freact-statusicon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-statusicon)         |
| [![@cypress-design/react-table](https://img.shields.io/npm/v/@cypress-design/react-table?label=%40cypress-design%2Freact-table&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-table)                             |
| [![@cypress-design/react-tabs](https://img.shields.io/npm/v/@cypress-design/react-tabs?label=%40cypress-design%2Freact-tabs&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-tabs)                                 |
| [![@cypress-design/react-tag](https://img.shields.io/npm/v/@cypress-design/react-tag?label=%40cypress-design%2Freact-tag&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-tag)                                     |
| [![@cypress-design/react-testresult](https://img.shields.io/npm/v/@cypress-design/react-testresult?label=%40cypress-design%2Freact-testresult&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-testresult)         |
| [![@cypress-design/react-textbox](https://img.shields.io/npm/v/@cypress-design/react-textbox?label=%40cypress-design%2Freact-textbox&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-textbox)                     |
| [![@cypress-design/react-tooltip](https://img.shields.io/npm/v/@cypress-design/react-tooltip?label=%40cypress-design%2Freact-tooltip&style=flat-square)](https://www.npmjs.com/package/@cypress-design/react-tooltip)                     |

### Shared packages

These packages aren't tied to React. Most projects get them through a component package, but you can install them directly.

| Package                                                                                                                                                                                                                               | What it's for                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [![@cypress-design/css](https://img.shields.io/npm/v/@cypress-design/css?label=%40cypress-design%2Fcss&style=flat-square)](https://www.npmjs.com/package/@cypress-design/css)                                                         | Tailwind config, color tokens and typography. Every component needs it.                             |
| [![@cypress-design/icon-registry](https://img.shields.io/npm/v/@cypress-design/icon-registry?label=%40cypress-design%2Ficon-registry&style=flat-square)](https://www.npmjs.com/package/@cypress-design/icon-registry)                 | The SVG icons that `@cypress-design/react-icon` renders, for use outside React.                     |
| [![@cypress-design/color-constants](https://img.shields.io/npm/v/@cypress-design/color-constants?label=%40cypress-design%2Fcolor-constants&style=flat-square)](https://www.npmjs.com/package/@cypress-design/color-constants)         | Color values as JavaScript constants, shared by `css` and the component packages.                   |
| [![@cypress-design/favicon](https://img.shields.io/npm/v/@cypress-design/favicon?label=%40cypress-design%2Ffavicon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/favicon)                                         | Cypress favicon files and head markup, for sites that can't render `@cypress-design/react-favicon`. |
| [![@cypress-design/details-animation](https://img.shields.io/npm/v/@cypress-design/details-animation?label=%40cypress-design%2Fdetails-animation&style=flat-square)](https://www.npmjs.com/package/@cypress-design/details-animation) | Animates opening and closing an HTML `<details>` element.                                           |
| [![@cypress-design/eslint-plugin](https://img.shields.io/npm/v/@cypress-design/eslint-plugin?label=%40cypress-design%2Feslint-plugin&style=flat-square)](https://www.npmjs.com/package/@cypress-design/eslint-plugin)                 | ESLint rules for using the design system correctly.                                                 |

### Component constants

Each `constants-*` package holds a component's class names and variants, without any framework code. The React package installs it for you, so install one directly only to style your own markup to match the component.

| Constants                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [![@cypress-design/constants-accordion](https://img.shields.io/npm/v/@cypress-design/constants-accordion?label=%40cypress-design%2Fconstants-accordion&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-accordion)     |
| [![@cypress-design/constants-alert](https://img.shields.io/npm/v/@cypress-design/constants-alert?label=%40cypress-design%2Fconstants-alert&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-alert)                     |
| [![@cypress-design/constants-button](https://img.shields.io/npm/v/@cypress-design/constants-button?label=%40cypress-design%2Fconstants-button&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-button)                 |
| [![@cypress-design/constants-checkbox](https://img.shields.io/npm/v/@cypress-design/constants-checkbox?label=%40cypress-design%2Fconstants-checkbox&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-checkbox)         |
| [![@cypress-design/constants-docmenu](https://img.shields.io/npm/v/@cypress-design/constants-docmenu?label=%40cypress-design%2Fconstants-docmenu&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-docmenu)             |
| [![@cypress-design/constants-modal](https://img.shields.io/npm/v/@cypress-design/constants-modal?label=%40cypress-design%2Fconstants-modal&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-modal)                     |
| [![@cypress-design/constants-spinner](https://img.shields.io/npm/v/@cypress-design/constants-spinner?label=%40cypress-design%2Fconstants-spinner&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-spinner)             |
| [![@cypress-design/constants-statusicon](https://img.shields.io/npm/v/@cypress-design/constants-statusicon?label=%40cypress-design%2Fconstants-statusicon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-statusicon) |
| [![@cypress-design/constants-tabs](https://img.shields.io/npm/v/@cypress-design/constants-tabs?label=%40cypress-design%2Fconstants-tabs&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-tabs)                         |
| [![@cypress-design/constants-tag](https://img.shields.io/npm/v/@cypress-design/constants-tag?label=%40cypress-design%2Fconstants-tag&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-tag)                             |
| [![@cypress-design/constants-testresult](https://img.shields.io/npm/v/@cypress-design/constants-testresult?label=%40cypress-design%2Fconstants-testresult&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-testresult) |
| [![@cypress-design/constants-textbox](https://img.shields.io/npm/v/@cypress-design/constants-textbox?label=%40cypress-design%2Fconstants-textbox&style=flat-square)](https://www.npmjs.com/package/@cypress-design/constants-textbox)             |

### Deprecated Vue packages

These packages stay on npm but no longer get features, fixes, or releases. Use the React package in the same row instead.

| Vue (deprecated)                                                                                                                                                                                                              | Use instead                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| [![@cypress-design/vue-accordion](https://img.shields.io/npm/v/@cypress-design/vue-accordion?label=%40cypress-design%2Fvue-accordion&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-accordion)         | [`@cypress-design/react-accordion`](https://www.npmjs.com/package/@cypress-design/react-accordion)     |
| [![@cypress-design/vue-alert](https://img.shields.io/npm/v/@cypress-design/vue-alert?label=%40cypress-design%2Fvue-alert&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-alert)                         | [`@cypress-design/react-alert`](https://www.npmjs.com/package/@cypress-design/react-alert)             |
| [![@cypress-design/vue-button](https://img.shields.io/npm/v/@cypress-design/vue-button?label=%40cypress-design%2Fvue-button&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-button)                     | [`@cypress-design/react-button`](https://www.npmjs.com/package/@cypress-design/react-button)           |
| [![@cypress-design/vue-checkbox](https://img.shields.io/npm/v/@cypress-design/vue-checkbox?label=%40cypress-design%2Fvue-checkbox&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-checkbox)             | [`@cypress-design/react-checkbox`](https://www.npmjs.com/package/@cypress-design/react-checkbox)       |
| [![@cypress-design/vue-docmenu](https://img.shields.io/npm/v/@cypress-design/vue-docmenu?label=%40cypress-design%2Fvue-docmenu&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-docmenu)                 | [`@cypress-design/react-docmenu`](https://www.npmjs.com/package/@cypress-design/react-docmenu)         |
| [![@cypress-design/vue-favicon](https://img.shields.io/npm/v/@cypress-design/vue-favicon?label=%40cypress-design%2Fvue-favicon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-favicon)                 | [`@cypress-design/react-favicon`](https://www.npmjs.com/package/@cypress-design/react-favicon)         |
| [![@cypress-design/vue-icon](https://img.shields.io/npm/v/@cypress-design/vue-icon?label=%40cypress-design%2Fvue-icon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-icon)                             | [`@cypress-design/react-icon`](https://www.npmjs.com/package/@cypress-design/react-icon)               |
| [![@cypress-design/vue-logo](https://img.shields.io/npm/v/@cypress-design/vue-logo?label=%40cypress-design%2Fvue-logo&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-logo)                             | [`@cypress-design/react-logo`](https://www.npmjs.com/package/@cypress-design/react-logo)               |
| [![@cypress-design/vue-menu](https://img.shields.io/npm/v/@cypress-design/vue-menu?label=%40cypress-design%2Fvue-menu&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-menu)                             | [`@cypress-design/react-menu`](https://www.npmjs.com/package/@cypress-design/react-menu)               |
| [![@cypress-design/vue-modal](https://img.shields.io/npm/v/@cypress-design/vue-modal?label=%40cypress-design%2Fvue-modal&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-modal)                         | [`@cypress-design/react-modal`](https://www.npmjs.com/package/@cypress-design/react-modal)             |
| [![@cypress-design/vue-progressbar](https://img.shields.io/npm/v/@cypress-design/vue-progressbar?label=%40cypress-design%2Fvue-progressbar&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-progressbar) | [`@cypress-design/react-progressbar`](https://www.npmjs.com/package/@cypress-design/react-progressbar) |
| [![@cypress-design/vue-runresults](https://img.shields.io/npm/v/@cypress-design/vue-runresults?label=%40cypress-design%2Fvue-runresults&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-runresults)     | [`@cypress-design/react-runresults`](https://www.npmjs.com/package/@cypress-design/react-runresults)   |
| [![@cypress-design/vue-select](https://img.shields.io/npm/v/@cypress-design/vue-select?label=%40cypress-design%2Fvue-select&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-select)                     | [`@cypress-design/react-select`](https://www.npmjs.com/package/@cypress-design/react-select)           |
| [![@cypress-design/vue-spinner](https://img.shields.io/npm/v/@cypress-design/vue-spinner?label=%40cypress-design%2Fvue-spinner&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-spinner)                 | [`@cypress-design/react-spinner`](https://www.npmjs.com/package/@cypress-design/react-spinner)         |
| [![@cypress-design/vue-statusicon](https://img.shields.io/npm/v/@cypress-design/vue-statusicon?label=%40cypress-design%2Fvue-statusicon&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-statusicon)     | [`@cypress-design/react-statusicon`](https://www.npmjs.com/package/@cypress-design/react-statusicon)   |
| [![@cypress-design/vue-tabs](https://img.shields.io/npm/v/@cypress-design/vue-tabs?label=%40cypress-design%2Fvue-tabs&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-tabs)                             | [`@cypress-design/react-tabs`](https://www.npmjs.com/package/@cypress-design/react-tabs)               |
| [![@cypress-design/vue-tag](https://img.shields.io/npm/v/@cypress-design/vue-tag?label=%40cypress-design%2Fvue-tag&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-tag)                                 | [`@cypress-design/react-tag`](https://www.npmjs.com/package/@cypress-design/react-tag)                 |
| [![@cypress-design/vue-testresult](https://img.shields.io/npm/v/@cypress-design/vue-testresult?label=%40cypress-design%2Fvue-testresult&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-testresult)     | [`@cypress-design/react-testresult`](https://www.npmjs.com/package/@cypress-design/react-testresult)   |
| [![@cypress-design/vue-textbox](https://img.shields.io/npm/v/@cypress-design/vue-textbox?label=%40cypress-design%2Fvue-textbox&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-textbox)                 | [`@cypress-design/react-textbox`](https://www.npmjs.com/package/@cypress-design/react-textbox)         |
| [![@cypress-design/vue-tooltip](https://img.shields.io/npm/v/@cypress-design/vue-tooltip?label=%40cypress-design%2Fvue-tooltip&style=flat-square)](https://www.npmjs.com/package/@cypress-design/vue-tooltip)                 | [`@cypress-design/react-tooltip`](https://www.npmjs.com/package/@cypress-design/react-tooltip)         |

## Contributing

### Before you start

**Read the guidance documents first:**

- `/.agents/index.md` — Design, voice, and component guidance router
- `/.agents/architecture.md` — Constraints, technical debt, and architectural patterns

### Key Decision Patterns

**When to add a new component to `/components`:**

- Reusable UI element used across 2+ Cypress products
- Has a clear, documented API (props, variants, states)
- Ships as a React package (Vue packages are deprecated; don't add new ones)
- Example: Button, Modal, Tabs, Menu

**When to add to `/packages` instead:**

- Build utilities, code generators, or shared ESLint rules
- Used by components but not a component itself
- Example: color-constants, eslint-plugin

**When to add documentation:**

- Component demo: `/docs/src/demos/{Component}.vue` (live, interactive)
- Component page: Auto-routed from `components/` structure
- Foundation page: `/docs/src/pages/` (colors, icons, typography)
- Pattern page: `/docs/src/pages/patterns/` (multi-component examples)

### Set up Node and Yarn

You need Node.js 22.12 or later. The repo pins Yarn 4.9.1 in `package.json` (`packageManager`), and Corepack (bundled with Node) provides it:

```bash
corepack enable
yarn --version   # 4.9.1 inside the repo
```

If `yarn --version` prints 1.x (or you see `This project's package.json defines "packageManager": "yarn@4.9.1"`), a separately installed Yarn 1 is ahead of Corepack on your `PATH`. Remove it (`brew uninstall yarn` or `npm uninstall -g yarn`) and run `corepack enable` again. If `corepack enable` fails with a permissions error, run it with `sudo`.

Other repos keep working with Yarn 1. Corepack picks the version per repo: a repo with a `packageManager` field gets that version, and one without gets Corepack's global default. To make that default Yarn 1.22.22:

```bash
corepack install --global yarn@1.22.22
```

To avoid changing anything globally, keep your Yarn 1 install and prefix commands in this repo with `corepack` instead, for example `corepack yarn install`.

### Running the docs locally

```bash
yarn && yarn dev
```

This will:

- Install dependencies
- Start the Astro dev server (with icon and constant watchers) at `http://localhost:4321`
- Watch for changes to icon SVGs, component constants, and docs source (hot-reload)

### Create a new component

Using [hygen](https://hygen.io) we can scaffold all the tooling needed for a new components.

To start writing a new component, run this command:

```bash
yarn new:component
```

The system will ask you to provide the name of the component and generate all the files needed to start writing it.

In the new directory, you will find a React and a Vue version. Complete the React version and delete the generated `vue/` folder: Vue packages are deprecated.

### Adding a new icon

Icons live in `/icon-registry/icons-static/` and follow the naming format: `<category>-<icon-name>_x<size>.svg` (e.g., `object-bug_x24.svg`).

From Figma, ensure width and height match the size suffix (e.g., `x24` icons should be 24×24px).

Once added, adjust the SVG attributes for the icon generation tool:

- Remove `width` and `height` attributes from the `<svg>` tag
- Replace fill/stroke colors with `currentColor`
- Add `class="icon-dark"` to dark paths (typically strokes)
- Add `class="icon-light"` to light paths (typically fills)
- Use `class="icon-*-secondary"` for secondary colors
- Combine classes for mixed fills/strokes: `class="icon-dark-stroke icon-light-fill"`

Verify your icon: `yarn dev`, navigate to the `icons` page, search for it, and adjust colors as needed.

When adding or updating an icon, bump the minor version in a Changeset for `@cypress-design/icon-registry` and `@cypress-design/react-icon` (use `yarn changeset`). `@cypress-design/vue-icon` is deprecated and no longer released.

### Updating the component generator

When you use the `yarn new:component` command, the template used is called a generator. It could be useful to update it from time to time if the standards change.

First, create a scaffold for a component called ComponentName. The name matters because it will be used to generate the component templates and overwrite the old ones.

```bash
yarn new:component --name ComponentName
```

Then do all the changes you want to make to the component template.

Every time you use `ComponentName` in this template, it will be replaced in generated scaffolding.

Finally, to commit the changes to the template, run

```bash
# Remove the old template
rm -rf _templates/component/new
# start a new hygen-create session
npx hygen-create start component
# add all the files inside the component to the template
npx hygen-create add components/ComponentName/**/*
# remove the file automatically generated by hygen-create
npx hygen-create remove hygen-create.json
# Use ComponentName as a placeholder for the component name
npx hygen-create usename ComponentName
# generate the new template
npx hygen-create generate
# remove the temporary component
rm -rf components/ComponentName
# remove the metadata file
rm -f hygen-create.json
```

Finally, you should see the `prompt.js` file has been removed. Revert that change before committing.

### Running tests

```bash
yarn cy                 # Open Cypress (interactive mode, watches for changes)
yarn cy:run             # CLI mode (headless)
yarn test               # Unit tests (vitest)
yarn test:eslint-plugin # Tests for @cypress-design/eslint-plugin rules
```

### Before you push

CI runs these checks on every PR (`.github/workflows/test.yml`, plus knip in `health-check.yml`). The pre-commit hook fixes what it can in your staged files. Run the rest yourself before you push.

| Check         | Command                                                                                                                        | Catches                                                                                                                                                              | Pre-commit hook   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| ESLint        | `yarn lint`                                                                                                                    | Code errors, plus warnings for Tailwind arbitrary values and unknown classes. Fails if warnings go over the `--max-warnings` cap                                     | Yes, with `--fix` |
| Prettier      | `yarn format:check`                                                                                                            | Formatting and Tailwind class order. `yarn prettier --write .` fixes both                                                                                            | Yes, writes fixes |
| markdownlint  | `yarn lint:md`                                                                                                                 | Markdown structure: heading levels, code fences without a language, broken in-page links                                                                             | Yes, with `--fix` |
| Vale          | `yarn lint:prose`                                                                                                              | Voice rules from `.agents/voice.md`. Product and brand naming errors fail CI; judgment-call rules only warn                                                          | No                |
| knip          | `yarn knip`                                                                                                                    | Unused files, exports, and dependencies                                                                                                                              | No                |
| Types         | `yarn vue-tsc --noEmit -p .`<br>`yarn vue-tsc --noEmit -p ./tsconfig.vue.json`<br>`yarn tsc --noEmit -p ./tsconfig.react.json` | Type errors in the docs site, Vue, and React code                                                                                                                    | No                |
| Internal deps | `node scripts/check-internal-deps.mjs`                                                                                         | Wrong `@cypress-design/*` ranges, undeclared imports, or React missing from `peerDependencies` in published packages ([details](.agents/architecture.md#publishing)) | No                |
| Repo field    | `node scripts/check-repository-field.mjs`                                                                                      | A published package whose `repository` doesn't name this repo and folder ([details](.agents/architecture.md#publishing))                                             | No                |
| Files field   | `node scripts/check-files-field.mjs`                                                                                           | A published package whose `files` ships everything or misses an entry point ([details](.agents/architecture.md#publishing))                                          | No                |

- **Tests:** CI also runs `yarn test` and `yarn test:eslint-plugin`, plus the Cypress component tests. See [Running tests](#running-tests).
- **knip:** `knip.ts` holds the config. If knip flags something that is used, teach the config how it’s reached (an `entry` or a narrow `ignoreDependencies`) rather than ignoring the file.
- **Internal deps:** reads each package’s built `dist/`. `yarn install` builds them; after editing a package, run `yarn build:components` first.
- **ESLint:** if `yarn lint` fails on the warning cap, fix the warnings your change added rather than raising the cap. See [Styling](.agents/architecture.md#styling).
- **Vale:** rules live in `.vale/styles/Cypress/`, and each one cites the line in `.agents/voice.md` it enforces. Mechanical naming rules (`ProductNames`, `Branding`, `CypressIo`, `TheCypressCloud`) are errors and fail CI. Rules that need judgment (`FeatureNames`, `Hype`, `Just`, `Leverage`) are warnings that report without failing.

#### Install Vale

`yarn lint:prose` needs the [Vale](https://vale.sh/docs/install) binary on your `PATH`. CI pins Vale 3.25.1, so install that version to see the same results (`brew install vale` gets the latest, which can disagree with CI):

```bash
# macOS_arm64 (Apple silicon), macOS_64-bit (Intel Mac), Linux_64-bit, or Linux_arm64
VALE_PLATFORM=macOS_arm64
# A fresh macOS install has no /usr/local/bin, but it's on the default PATH
sudo mkdir -p /usr/local/bin
curl -sSfL "https://github.com/errata-ai/vale/releases/download/v3.25.1/vale_3.25.1_${VALE_PLATFORM}.tar.gz" | sudo tar -xz -C /usr/local/bin vale
vale --version # vale version 3.25.1
```

On Windows, download `vale_3.25.1_Windows_64-bit.zip` from the [v3.25.1 release](https://github.com/errata-ai/vale/releases/tag/v3.25.1) and put `vale.exe` on your `PATH`.

### Recent Changes: Astro Migration

The docs have been migrated from VitePress to Astro (simpler, more maintainable for a static site). Component implementations, build process, and publishing remain unchanged.

**To update docs when working on a component:**

1. Write or update `/components/{Component}/instructions.md` (consumer API docs)
2. Add/update demo in `/docs/src/demos/{Component}.vue` (live example)
3. Component page (`/docs/src/pages/components/[component].astro`) automatically picks it up

**Cleanup debt (not urgent):**

- Remove `/docs/.vitepress/` (old VitePress theme, now unused)
- Remove `/docs/docgen/` (old doc generation scripts)
- Remove `/scripts/copy-md.mjs` and `/scripts/clean-component-docs.mjs`

## Repository Structure

This is a Yarn monorepo (with Turbo) containing the Cypress Design System — reusable components, design tokens, and a documentation site.

### Core Directories

**`/components`** — Reusable UI components (the heart of the design system)

- Each component directory (e.g., `Button/`, `Modal/`, `Tabs/`) contains:
  - `/react` — React implementation (published as `@cypress-design/react-button`, etc.)
  - `/vue` — Vue implementation (published as `@cypress-design/vue-button`, etc.)
  - `/constants` — Shared types and enums (published as `@cypress-design/constants-button`, etc.)
  - `instructions.md` — Consumer API documentation (props, variants, states, accessibility)
  - `architecture.md` — Implementation details (for component maintainers)
- Each framework and constants folder is its own Yarn workspace, published separately to npm
- New components: `yarn new:component` (uses hygen scaffolding)

**`/css`** — Design tokens and color palette

- `@cypress-design/css` package: exports colors, spacing, typography as CSS custom properties
- `build:colors-css` script generates `docs/public/colors.css` and `docs/public/tokens.css`
- These hosted CSS files are available on `design.cypress.io` for build-free consumers (Claude Design, plain HTML, email)

**`/docs`** — Design system documentation website (Astro-based)

- `/src/pages` — Route structure (generates URLs):
  - `index.mdx`, `install.mdx`, `colors.mdx`, `icons.mdx` — Foundation pages
  - `/components/[component].astro` — Dynamic component pages (loads demo + docs automatically)
  - `/patterns` — Multi-component pattern examples (ButtonBar, Card, TestResultsList)
- `/src/demos` — Live, interactive demo components (Vue SFCs and Astro components)
  - Single source of truth for each component/pattern demo
  - Auto-rendered on the component page with framework tabs
- `/src/components` — Astro component building blocks (Sidebar, Outline, FrameworkTabs, etc.)
- `/src/lib/components.ts` — Metadata: available components, framework support, Figma links
- `/src/layouts` — Page layouts (BaseLayout handles sidebar, outline, global styles)
- `/src/styles` — Global CSS (fonts, markdown rendering, dark mode support)
- `/public` — Static assets (fonts, logos, SVG icons, hosted CSS files)

**`/icon-registry`** — Icon compilation and generation

- Watches `/icons-static` for SVG files
- Generates TypeScript/React/Vue icon components
- Used by `@cypress-design/react-icon` and `@cypress-design/vue-icon` packages

**`/packages`** — Shared tools and utilities (not UI components)

- `/color-constants` — Color token generation and TypeScript types
- `/eslint-plugin` — Custom ESLint rules for the design system
- `/rollup-plugin-tailwind-keep` — Build plugin to preserve Tailwind utilities

**`/cypress`** — Component testing suite (Cypress + component testing)

- `/e2e` — Component interaction tests, visual tests, accessibility tests

**`/test`** — Test applications (not published)

- `/react-app`, `/vue-app` — Sample projects for validating components in real setups

**`/_templates`** — Hygen scaffolding templates

- Used by `yarn new:component` to generate component boilerplate

### Configuration & Guidance

**`/.agents`** — Agent documentation (read before any work)

- `architecture.md` — Constraints, decision patterns, and gotchas for agents
- `index.md` — Design, voice, and component guidance router
- `skills/` — Task-specific guidance for common workflows

**`/.claude`** — Claude Code configuration

- `launch.json` — Dev server setup
- `settings.json` — Permissions and hooks
- `commands/` — Slash commands

**`/scripts`** — Build automation

- `watch-constants.mjs` — Watches component constants and rebuilds packages
- `watch-icons.mjs` — Watches icon SVGs and regenerates components
- `capitalize-icon.mjs` — Post-install icon naming normalization
