#!/usr/bin/env bash
# Registers the npm trusted publisher (GitHub Actions, workflow.yml) for every
# public package in this repo. One-off: run it once, by hand, from the repo root.
#
#   npm login                                  # an account that can publish @cypress-design
#   DRY_RUN=1 scripts/register-trusted-publishers.sh   # print the commands only
#   scripts/register-trusted-publishers.sh
#
# Each package needs its own 2FA approval in the browser, so expect one prompt per
# package. To pick up where a run left off:
#
#   START_AT=<package name>    the run stopped partway (closed, killed, lost
#                              connection): register that package and every one
#                              after it
#   ONLY="<name> <name> ..."   the run finished with failures: register just
#                              these. The run prints this line for you.
#
# Don't resume a finished run with START_AT: it registers again the packages
# after the first failure that succeeded, and npm allows one trusted publisher
# per package.
# Needs npm >= 11.15 (for `npm trust`) and Node >= 22.
set -uo pipefail

repo=cypress-io/cypress-design
# npm checks the calling workflow, and release.yml / release-next.yml are both
# called from workflow.yml
file=workflow.yml

cd "$(dirname "$0")/.." || exit 1

if [ -n "${START_AT:-}" ] && [ -n "${ONLY:-}" ]; then
  echo "set START_AT or ONLY, not both" >&2
  exit 1
fi

packages=$(node -e '
const fs = require("node:fs"), path = require("node:path")
for (const w of require("./package.json").workspaces) {
  for (const d of fs.globSync(w)) {
    const f = path.join(d, "package.json")
    if (!fs.existsSync(f)) continue
    const p = JSON.parse(fs.readFileSync(f, "utf8"))
    if (!p.private) console.log(p.name)
  }
}' | sort)

# Check names before anything runs: a typo would otherwise skip every package
# and still report success.
if [ -n "${START_AT:-}" ] && ! grep -qxF -- "$START_AT" <<<"$packages"; then
  echo "START_AT=$START_AT is not a public package in this repo" >&2
  exit 1
fi
if [ -n "${ONLY:-}" ]; then
  for pkg in $ONLY; do
    grep -qxF -- "$pkg" <<<"$packages" || {
      echo "ONLY: $pkg is not a public package in this repo" >&2
      exit 1
    }
  done
  packages=$(tr ' ' '\n' <<<"$ONLY" | grep -v '^$' | sort -u)
elif [ -n "${START_AT:-}" ]; then
  packages=$(sed -n "\|^${START_AT}\$|,\$p" <<<"$packages")
fi

if [ -z "${DRY_RUN:-}" ]; then
  npm whoami >/dev/null 2>&1 || { echo "run npm login first" >&2; exit 1; }
fi

total=$(wc -l <<<"$packages" | tr -d ' ')
echo "registering $total packages: repo=$repo file=$file"

i=0
failed=()
for pkg in $packages; do
  i=$((i + 1))
  echo; echo "== [$i/$total] $pkg"
  cmd=(npm trust github "$pkg" --file "$file" --repo "$repo" --allow-publish -y)
  if [ -n "${DRY_RUN:-}" ]; then echo "${cmd[*]}"; continue; fi
  "${cmd[@]}" || failed+=("$pkg")
done

if [ "${#failed[@]}" -gt 0 ]; then
  echo >&2
  echo "FAILED: ${#failed[@]} of $total. Check each one's error above, then rerun only these:" >&2
  echo >&2
  echo "  ONLY=\"${failed[*]}\" scripts/register-trusted-publishers.sh" >&2
  exit 1
fi
if [ -n "${DRY_RUN:-}" ]; then
  echo; echo "dry run: $total commands printed, nothing registered"
else
  echo; echo "done: $total registered"
fi
