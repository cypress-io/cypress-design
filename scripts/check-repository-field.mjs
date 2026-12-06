/**
 * Check that every published package's `repository` field points at this repo
 * and at the package's own folder.
 *
 * Releases publish through npm trusted publishing, which attaches provenance,
 * and npm rejects a provenance publish (E422) when `repository.url` is missing
 * or names another repo. The publish runs after merge, so without this check a
 * new package passes CI and then fails the release.
 */
import { relative, sep } from 'path'
import * as url from 'url'
import manypkg from '@manypkg/get-packages'

const repoRoot = url.fileURLToPath(new URL('..', import.meta.url))

// CommonJS; depending on the build, the default import is either the exports
// object or wraps it in `default`.
const { getPackages } = manypkg.getPackages ? manypkg : manypkg.default

export const REPOSITORY_URL =
  'git+https://github.com/cypress-io/cypress-design.git'

/**
 * `directory` is the package's folder relative to the repo root, with `/`
 * separators. Returns the problems found, empty when the field is correct.
 */
export function checkPackage(pkg, directory) {
  const expected = { type: 'git', url: REPOSITORY_URL, directory }
  const repo = pkg.repository
  if (!repo) return [`has no "repository" field`]
  if (typeof repo === 'string') {
    return [`"repository" is a string, use ${JSON.stringify(expected)}`]
  }
  const problems = []
  for (const [key, value] of Object.entries(expected)) {
    if (repo[key] !== value) {
      problems.push(
        `"repository.${key}" is ${JSON.stringify(repo[key])}, use ${JSON.stringify(value)}`,
      )
    }
  }
  return problems
}

async function main() {
  const { packages } = await getPackages(repoRoot)
  const problems = []
  for (const { dir, packageJson: pkg } of packages) {
    if (pkg.private) continue
    const directory = relative(repoRoot, dir).split(sep).join('/')
    const found = checkPackage(pkg, directory)
    if (found.length) problems.push({ pkg, found })
  }

  if (problems.length === 0) {
    console.log('Every published package has a correct "repository" field.')
    return
  }

  console.error(
    'These packages need a correct "repository" field, or npm will reject their trusted publish:\n\n' +
      problems
        .map(
          ({ pkg, found }) =>
            `  ${pkg.name}\n` + found.map((f) => `    ${f}`).join('\n'),
        )
        .join('\n'),
  )
  process.exit(1)
}

if (process.argv[1] === url.fileURLToPath(import.meta.url)) {
  main()
}
