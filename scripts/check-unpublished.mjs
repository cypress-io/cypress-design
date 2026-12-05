/**
 * Fail when a public package's version on this checkout isn't on npm.
 *
 * Changesets only publishes when no changesets are pending, so if a merged
 * version PR's release run is cancelled or fails, the next push opens a new
 * version PR and the earlier versions stay unpublished with every run green.
 */
import * as url from 'url'
import manypkg from '@manypkg/get-packages'

const repoRoot = url.fileURLToPath(new URL('..', import.meta.url))

// CommonJS; depending on the build, the default import is either the exports
// object or wraps it in `default`.
const { getPackages } = manypkg.getPackages ? manypkg : manypkg.default

const REGISTRY = 'https://registry.npmjs.org'

async function isPublished(name, version) {
  const res = await fetch(`${REGISTRY}/${name}/${version}`)
  if (res.status === 404) return false
  // Only a 404 means unpublished. Anything else could be a registry outage.
  if (!res.ok) {
    throw new Error(`${REGISTRY} answered ${res.status} for ${name}@${version}`)
  }
  return true
}

export async function findUnpublished(packages) {
  const unpublished = await Promise.all(
    packages
      .filter((pkg) => !pkg.private)
      .map(async ({ name, version }) =>
        (await isPublished(name, version)) ? null : `${name}@${version}`,
      ),
  )
  return unpublished.filter(Boolean).sort()
}

async function main() {
  const { packages } = await getPackages(repoRoot)
  const unpublished = await findUnpublished(packages.map((p) => p.packageJson))

  if (unpublished.length === 0) {
    console.log('Every public package version is on npm.')
    return
  }

  console.error(
    `::error title=Unpublished versions::These versions are on this branch but not on npm: ${unpublished.join(', ')}. ` +
      'A release run was probably cancelled or failed. Merging the open version PR publishes them, or re-run the release.',
  )
  process.exit(1)
}

if (process.argv[1] === url.fileURLToPath(import.meta.url)) {
  main()
}
