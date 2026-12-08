---
name: emergency-vue-release
description: Use only when a maintainer explicitly asks to publish a fix to a deprecated `@cypress-design/vue-*` package, such as a security fix or a bug blocking a product that still runs on Vue. Covers unlocking just that package in the Changesets ignore, checking its dependency ranges, releasing, relocking, and re-deprecating on npm. Never use it to keep Vue at parity with React.
---

# Emergency Vue release

The Vue packages are deprecated, and the `"@cypress-design/vue-*"` entry in `ignore` (`.changeset/config.json`) keeps Changesets from versioning them. An emergency release unlocks only the package being fixed, for one release, then locks it again. Every other Vue package stays locked the whole time, so leftover Vue changesets and dependency bumps can't release them.

Only start this when a maintainer has asked for it. A React change, a parity gap, or a new feature is never a reason to release Vue.

## Before you start

- Confirm which Vue package(s) need the fix, and that no React-only fix will do.
- Run `yarn changeset status` on `main`. Ship any pending changesets in the open version PR first, so this release carries only the Vue fix.
- Look for leftover changesets that name the package you're unlocking. `yarn changeset status` hides them while it's locked, and they'd ship with this release:

  ```bash
  grep -l "@cypress-design/vue-<name>" .changeset/*.md
  ```

  For each file it prints, ask the maintainer whether to ship it with this release or delete it. Don't continue until they decide.

## 1. Fix and unlock the package in one PR

1. Make the fix in `components/<Name>/vue/`.
2. Unlock the package by adding a negated entry after the glob in `ignore`. Keep the glob: it's what keeps every other Vue package locked.

   ```json
   "ignore": [
     "@cypress-design/vue-*",
     "!@cypress-design/vue-<name>",
     "@cypress-design-test/vue-app"
   ]
   ```

3. Check the package's dependency ranges against its last release. While it was locked, Changesets kept rewriting its `workspace:^` ranges as its dependencies released new majors, without releasing it. This release would publish those ranges in a patch.

   ```bash
   npm view @cypress-design/vue-<name> dependencies
   node -p "require('./components/<Name>/vue/package.json').dependencies"
   ```

   For each range that moved to a new major, either set it back to the published range or build and test the Vue package against the new major. Ask the maintainer which. Keep `workspace:^` in front of any range you set back.

4. Add a changeset that lists only the Vue package(s) you're unlocking, at `patch`. Don't put React or other packages in it: once the lock is back, Changesets fails on any changeset that mixes ignored and released packages.
5. Run `yarn changeset status` and confirm it bumps only the Vue package(s) you unlocked. If it lists another Vue package, the `ignore` entry is wrong: check that the glob is still there.

## 2. Release

Merge the PR. Before merging the `ci(changesets): version packages` PR it produces, check its files: the only Vue packages in it should be the ones you unlocked. Then merge it, and the release workflow publishes the new version.

Check that the version is on npm before you continue:

```bash
npm view @cypress-design/vue-<name> version
```

## 3. Lock it again

Open a PR that removes the `"!@cypress-design/vue-<name>"` entry from `ignore`, leaving the glob and the `@cypress-design-test/vue-app` entry. Changesets requires every package that depends on an ignored package to be ignored too, and the private test app depends on several Vue packages. Merge it right after the release. Until it merges, any changeset that names the package releases it again.

## 4. Deprecate the new version on npm

`npm deprecate` only marks versions that exist when you run it, so the version you just published installs without a warning until you run it again. This needs an npm owner of the package.

```bash
npm deprecate "@cypress-design/vue-<name>@*" "Deprecated: use @cypress-design/react-<name> instead. This Vue package no longer receives updates."
```

Confirm the warning is set:

```bash
npm view @cypress-design/vue-<name> deprecated
```
