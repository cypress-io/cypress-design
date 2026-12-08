/**
 * Check that every published package lists what it ships in `files`, and that
 * the list covers each entry point (`main`, `module`, `types`, `exports`,
 * `bin`).
 *
 * Without an allow-list, npm publishes the whole folder: Cypress specs, build
 * configs and turbo logs land in every consumer's install. A list that misses
 * an entry point is worse: the package publishes, then fails to import.
 *
 * Packages that `.changeset/config.json` ignores are skipped, because they are
 * never released.
 */
import { readFileSync } from 'fs'
import * as url from 'url'
import manypkg from '@manypkg/get-packages'

const repoRoot = url.fileURLToPath(new URL('..', import.meta.url))

// CommonJS; depending on the build, the default import is either the exports
// object or wraps it in `default`.
const { getPackages } = manypkg.getPackages ? manypkg : manypkg.default

// Compared after `normalize`, so `./*` and `/*` count too.
const WILDCARDS = new Set(['', '.', '*', '**', '**/*'])

// npm reads `files` entries relative to the package root, with or without a
// leading `./` or `/`.
const normalize = (path) => path.replace(/^\.?\//, '').replace(/\/$/, '')

function globToRegExp(glob) {
  const source = glob
    .split(/(\*\*|\*)/)
    .map((part) =>
      part === '**'
        ? '.*'
        : part === '*'
          ? '[^/]*'
          : part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'),
    )
    .join('')
  return new RegExp(`^${source}$`)
}

function entryPoints(pkg) {
  const paths = []
  const collect = (value) => {
    if (typeof value === 'string') paths.push(value)
    else if (value && typeof value === 'object') {
      Object.values(value).forEach(collect)
    }
  }
  collect([pkg.main, pkg.module, pkg.types, pkg.typings, pkg.bin, pkg.exports])
  return (
    paths
      // A subpath pattern (`./assets/*`) is covered when its folder is.
      .map((path) => normalize(path.split('*')[0]))
      // npm always packs package.json.
      .filter((path) => path && path !== 'package.json')
  )
}

function isCovered(path, files) {
  return files.some((entry) => {
    const file = normalize(entry)
    if (file.includes('*')) {
      const pattern = globToRegExp(file)
      const parts = path.split('/')
      return parts.some((_, i) => pattern.test(parts.slice(0, i + 1).join('/')))
    }
    return path === file || path.startsWith(`${file}/`)
  })
}

/** Returns the problems found, empty when the field is correct. */
export function checkPackage(pkg) {
  if (!Array.isArray(pkg.files)) {
    return [`has no "files" allow-list, so npm publishes the whole folder`]
  }
  const wildcards = pkg.files.filter((entry) => WILDCARDS.has(normalize(entry)))
  if (wildcards.length) {
    return wildcards.map(
      (entry) =>
        `"files" lists ${JSON.stringify(entry)}, which publishes the whole folder; list the folders and docs it ships instead`,
    )
  }
  const problems = []
  for (const path of new Set(entryPoints(pkg))) {
    if (!isCovered(path, pkg.files)) {
      problems.push(`"files" doesn't include entry point "${path}"`)
    }
  }
  return problems
}

/** Matches a package name against `.changeset/config.json` `ignore` globs. */
export function isIgnored(name, ignore) {
  return ignore.some((glob) => globToRegExp(glob).test(name))
}

async function main() {
  const { ignore = [] } = JSON.parse(
    readFileSync(new URL('../.changeset/config.json', import.meta.url), 'utf8'),
  )
  const { packages } = await getPackages(repoRoot)
  const problems = []
  for (const { packageJson: pkg } of packages) {
    if (pkg.private || isIgnored(pkg.name, ignore)) continue
    const found = checkPackage(pkg)
    if (found.length) problems.push({ pkg, found })
  }

  if (problems.length === 0) {
    console.log('Every published package has a "files" allow-list.')
    return
  }

  console.error(
    'These packages need a "files" allow-list that covers their entry points:\n\n' +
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
