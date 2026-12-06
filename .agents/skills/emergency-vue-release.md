---
name: emergency-vue-release
description: Use only when a maintainer explicitly asks to publish a fix to a deprecated `@cypress-design/vue-*` package, such as a security fix or a bug blocking a product that still runs on Vue. Covers lifting the Changesets ignore, releasing, restoring the ignore, and re-deprecating on npm. Never use it to keep Vue at parity with React.
---

# Emergency Vue release

The Vue packages are deprecated, and `ignore` in `.changeset/config.json` keeps Changesets from versioning them. With no new version, `yarn release` has nothing of theirs to publish. An emergency release lifts that lock for one release, then puts it back.

Only start this when a maintainer has asked for it. A React change, a parity gap, or a new feature is never a reason to release Vue.

## Before you start

- Confirm which Vue package(s) need the fix, and that no React-only fix will do.
- Run `yarn changeset status` on `main`. Ship any pending changesets in the open version PR first, so this release carries only the Vue fix.
- Look for leftover Vue changesets. `yarn changeset status` hides them while the lock is on, and lifting it would release every package they name:

  ```bash
  grep -l "@cypress-design/vue-" .changeset/*.md
  ```

  For each file it prints, ask the maintainer whether to ship it with this release or delete it. Don't continue until they decide.

## 1. Fix and lift the lock in one PR

1. Make the fix in `components/<Name>/vue/`.
2. Remove `"@cypress-design/vue-*"` from `ignore` in `.changeset/config.json`.
3. Add a changeset that lists only the Vue package(s) you're fixing, at `patch`. Don't put React or other packages in it: once the lock is back, Changesets fails on any changeset that mixes ignored and released packages.
4. Run `yarn changeset status` and confirm it bumps only the Vue package(s) you meant to release. If it lists others, a leftover changeset names them: go back to [Before you start](#before-you-start).

## 2. Release

Merge the PR, then merge the `ci(changesets): version packages` PR it produces. The release workflow publishes the new version.

Check that the version is on npm before you continue:

```bash
npm view @cypress-design/vue-<name> version
```

## 3. Restore the lock

Open a PR that puts `"@cypress-design/vue-*"` back in `ignore` in `.changeset/config.json`. Merge it right after the release, before anyone else adds a changeset.

## 4. Deprecate the new version on npm

`npm deprecate` only marks versions that exist when you run it, so the version you just published installs without a warning until you run it again. This needs an npm owner of the package.

```bash
npm deprecate "@cypress-design/vue-<name>@*" "Deprecated: use @cypress-design/react-<name> instead. This Vue package no longer receives updates."
```

Confirm the warning is set:

```bash
npm view @cypress-design/vue-<name> deprecated
```
