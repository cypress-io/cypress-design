/**
 * Internal runtime dependencies are `workspace:^<version>` so that Changesets
 * republishes a dependent when a dependency's release leaves its range, and
 * leaves it alone otherwise. This runs the real release plan against a fixture
 * using the repo's `.changeset/config.json`, so a Changesets upgrade that
 * changes either behavior fails here. Changesets rejects an `ignore` entry that
 * matches no package, so the base fixture clears `ignore`, and the Vue lock
 * cases name their packages to match the repo's entries.
 */
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import * as url from 'url'
import applyReleasePlanModule from '@changesets/apply-release-plan'
import { read as readConfig } from '@changesets/config'
import getReleasePlanModule from '@changesets/get-release-plan'
import * as getDependentsGraphModule from '@changesets/get-dependents-graph'
import * as shouldSkipPackageModule from '@changesets/should-skip-package'
import manypkg from '@manypkg/get-packages'

// CommonJS; depending on the build, the default import is either the export
// itself or the `module.exports` object.
const applyReleasePlan =
  applyReleasePlanModule.default ?? applyReleasePlanModule
const getReleasePlan = getReleasePlanModule.default ?? getReleasePlanModule
const { getDependentsGraph } =
  getDependentsGraphModule.default ?? getDependentsGraphModule
const { shouldSkipPackage } =
  shouldSkipPackageModule.default ?? shouldSkipPackageModule
const { getPackages } = manypkg.getPackages ? manypkg : manypkg.default

const repoRoot = url.fileURLToPath(new URL('..', import.meta.url))
const repoConfig = JSON.parse(
  readFileSync(join(repoRoot, '.changeset/config.json'), 'utf8'),
)

let root

const writeJson = (path, value) => {
  mkdirSync(join(root, path, '..'), { recursive: true })
  writeFileSync(join(root, path), JSON.stringify(value, null, 2) + '\n')
}

const readJson = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'))

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'changesets-workspace-'))
  writeJson('package.json', {
    name: 'root',
    private: true,
    workspaces: ['packages/*'],
  })
  writeJson('packages/dep/package.json', { name: 'dep', version: '1.2.0' })
  writeJson('packages/app/package.json', {
    name: 'app',
    version: '1.0.0',
    dependencies: { dep: 'workspace:^1.2.0' },
  })
  writeJson('.changeset/config.json', {
    ...repoConfig,
    changelog: false,
    fixed: [],
    ignore: [],
  })
})

afterEach(() => rmSync(root, { recursive: true, force: true }))

const release = async (bump) => {
  writeFileSync(
    join(root, '.changeset/bump.md'),
    `---\n'dep': ${bump}\n---\n\nBump dep.\n`,
  )
  const plan = await getReleasePlan(root)
  const app = plan.releases.find((r) => r.name === 'app')
  return { plan, app: app && app.type !== 'none' ? app : undefined }
}

describe('Changesets with workspace:^ ranges', () => {
  it('releases a dependent when a major leaves its range', async () => {
    const { plan, app } = await release('major')
    expect(app).toMatchObject({ type: 'patch', newVersion: '1.0.1' })

    const packages = await getPackages(root)
    await applyReleasePlan(plan, packages, await readConfig(root, packages))
    expect(readJson('packages/app/package.json').dependencies).toEqual({
      dep: 'workspace:^2.0.0',
    })
  })

  it('leaves a dependent alone when a minor stays in its range', async () => {
    const { app } = await release('minor')
    expect(app).toBeUndefined()
  })
})

describe('the Vue release lock', () => {
  const VUE_APP = '@cypress-design/vue-app'
  const VUE_OTHER = '@cypress-design/vue-other'
  // Mirrors test/vue-app: a private package that depends on a locked one.
  const TEST_APP = '@cypress-design-test/vue-app'

  const useIgnore = (ignore) =>
    writeJson('.changeset/config.json', {
      ...repoConfig,
      changelog: false,
      fixed: [],
      ignore,
    })

  const planFor = async (releases) => {
    for (const [name, type] of Object.entries(releases)) {
      writeFileSync(
        join(root, `.changeset/${name.replace(/\W/g, '-')}.md`),
        `---\n'${name}': ${type}\n---\n\nRelease ${name}.\n`,
      )
    }
    const plan = await getReleasePlan(root)
    const type = (name) =>
      plan.releases.find((r) => r.name === name)?.type ?? 'none'
    return { plan, type }
  }

  beforeEach(() => {
    writeJson('packages/app/package.json', {
      name: VUE_APP,
      version: '1.0.0',
      dependencies: { dep: 'workspace:^1.2.0' },
    })
    writeJson('packages/other/package.json', {
      name: VUE_OTHER,
      version: '1.0.0',
    })
    writeJson('packages/test-app/package.json', {
      name: TEST_APP,
      version: '0.1.0',
      private: true,
      dependencies: { [VUE_OTHER]: '*' },
    })
    useIgnore(repoConfig.ignore)
  })

  it('doesn’t release a locked package', async () => {
    const { type } = await planFor({ [VUE_OTHER]: 'patch' })
    expect(type(VUE_OTHER)).toBe('none')
  })

  // check-internal-deps fails if a Vue package's range goes stale, so a locked
  // dependent must get its range rewritten without being released.
  it('rewrites a locked dependent’s range without releasing it', async () => {
    const { plan, type } = await planFor({ dep: 'major' })
    expect(type(VUE_APP)).toBe('none')

    const packages = await getPackages(root)
    await applyReleasePlan(plan, packages, await readConfig(root, packages))
    expect(readJson('packages/app/package.json')).toMatchObject({
      version: '1.0.0',
      dependencies: { dep: 'workspace:^2.0.0' },
    })
  })

  // How the emergency-vue-release skill unlocks one package.
  it('releases only the package a negated entry unlocks', async () => {
    useIgnore([...repoConfig.ignore, `!${VUE_APP}`])
    const { type } = await planFor({ [VUE_APP]: 'patch', [VUE_OTHER]: 'patch' })
    expect(type(VUE_APP)).toBe('patch')
    expect(type(VUE_OTHER)).toBe('none')
  })
})

// `changeset version` refuses to run when a package depends on an ignored one
// without being ignored itself, which blocks every release. `changeset status`
// and `getReleasePlan` don't check this; only the CLI's `version` command
// does, so this repeats its check against the real workspace and config.
describe('the repo’s ignore list', () => {
  it('also ignores every dependent of an ignored package', async () => {
    const packages = await getPackages(repoRoot)
    const config = await readConfig(repoRoot, packages)
    const skip = (pkg) =>
      shouldSkipPackage(pkg, {
        ignore: config.ignore,
        allowPrivatePackages: config.privatePackages.version,
      })
    const byName = new Map(
      packages.packages.map((p) => [p.packageJson.name, p]),
    )
    const dependents = getDependentsGraph(packages, {
      ignoreDevDependencies: true,
      bumpVersionsWithWorkspaceProtocolOnly:
        config.bumpVersionsWithWorkspaceProtocolOnly,
    })

    const unignored = packages.packages
      .filter(skip)
      .flatMap((pkg) =>
        (dependents.get(pkg.packageJson.name) ?? [])
          .filter((name) => !skip(byName.get(name)))
          .map((name) => `${name} depends on ${pkg.packageJson.name}`),
      )
    expect(unignored).toEqual([])
  })
})
