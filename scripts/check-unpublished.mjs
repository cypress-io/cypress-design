/**
 * Fail when a public package's version on this checkout isn't on npm.
 *
 * The release workflow runs this when Changesets opens a version PR instead
 * of publishing. Changesets only publishes when no changesets are pending, so
 * if a merged version PR's release run is cancelled or fails, the next push
 * opens a new version PR and the earlier versions stay unpublished with every
 * run green. This turns that into a failed run that names the packages.
 */
import * as url from 'url'
import manypkg from '@manypkg/get-packages'

const repoRoot = url.fileURLToPath(new URL('..', import.meta.url))

// CommonJS; depending on the build, the default import is either the exports
// object or wraps it in `default`.
const { getPackages } = manypkg.getPackages ? manypkg : manypkg.default

const REGISTRY = 'https://registry.npmjs.org'

/**
 * Resolves `true` when `name@version` is on npm and `false` when the registry
 * answers 404. Any other answer throws, so a registry outage isn't reported
 * as an unpublished version.
 */
export async function isPublished(name, version, fetchImpl = fetch) {
  const res = await fetchImpl(`${REGISTRY}/${name}/${version}`)
  if (res.status === 404) return false
  if (!res.ok) {
    throw new Error(`${REGISTRY} answered ${res.status} for ${name}@${version}`)
  }
  return true
}

/** `packages` is a list of `package.json` contents. */
export async function findUnpublished(packages, fetchImpl = fetch) {
  const candidates = packages.filter((pkg) => !pkg.private)
  const published = await Promise.all(
    candidates.map((pkg) => isPublished(pkg.name, pkg.version, fetchImpl)),
  )
  return candidates
    .filter((_, i) => !published[i])
    .map((pkg) => `${pkg.name}@${pkg.version}`)
    .sort()
}

async function main() {
  const { packages } = await getPackages(repoRoot)
  let unpublished
  try {
    unpublished = await findUnpublished(packages.map((p) => p.packageJson))
  } catch (error) {
    console.error(`::error::Couldn't check npm: ${error.message}`)
    process.exit(2)
  }

  if (unpublished.length === 0) {
    console.log('Every public package version is on npm.')
    return
  }

  const list = unpublished.join(', ')
  console.error(
    `::error title=Unpublished versions::These versions are on this branch but not on npm: ${list}. ` +
      'A release run was probably cancelled or failed. Merging the open version PR publishes them, or re-run the release.',
  )
  process.exit(1)
}

if (process.argv[1] === url.fileURLToPath(import.meta.url)) {
  main()
}
