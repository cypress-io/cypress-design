Write the weekly Cypress Design System updates summary for last week and post it to the Slack channel below. This runs on behalf of the design system team at Cypress.

The audience is the engineers, product managers, and designers who either contribute to `cypress-io/cypress-design` or own a product surface that already uses `@cypress-design/*` packages. Each bullet answers one of two questions:

- **For adopters:** “Is there a released package I should pull into the code I own, and do I have to change anything when I do?”
- **For contributors:** “Did how I contribute to the design system change?”

Readers who want details click the link.

This routine is read only everywhere except the one Slack post: never open, comment on, approve, or merge a PR, never push, and never run `npm publish`, `npm deprecate`, or any other write. Use only bash (`curl`, `jq`, `python3`, `git`) and read-only `gh api` calls.

## How failures work in this routine

This routine posts whatever it has. The two sources (merged PRs and published packages) are gathered independently, and a failure in one never stops the other.

- Before marking a source as failed, retry the failing request once.
- When a source fails, record which source it was and the exact error text, then move on.
- Build and post the summary from every source that succeeded. A failed source simply contributes no bullets.
- Only skip the Slack post in the cases listed in Step 7.

## Step 1: Resolve the time window

- Get today’s date with `TZ=America/New_York date`. Never guess it.
- “Last week” is the previous full calendar week, Monday through Sunday, in America/New_York time. If today is Sunday, it is still the Monday to Sunday before the current week.
- Call the first day START and the last day END (YYYY-MM-DD). State the exact dates in the header.
- Every timestamp from GitHub and npm is UTC. Convert each one to America/New_York before comparing it to the window. A PR merged Saturday evening Eastern is Sunday in UTC, so a search by UTC date alone drops it.

## Step 2: Gather changes from both sources

Work through 2a and 2b in order, and always attempt both, even if the first one failed.

### 2a. Merged PRs (PRs merged to `main` in cypress-io/cypress-design)

The repo is public. Use `gh api` if it’s available; otherwise use curl against `https://api.github.com` with `-H "Accept: application/vnd.github+json"`, adding `-H "Authorization: Bearer $GITHUB_TOKEN"` only if `$GITHUB_TOKEN` is set. Never print or write the token.

1. List merged PRs with a window padded by one day on each side, so UTC offsets don’t drop anything: `GET /search/issues?q=repo:cypress-io/cypress-design+is:pr+is:merged+base:main+merged:(START-1)..(END+1)&per_page=100` (follow pagination if `total_count` is over 100).
2. For each PR, read details with `GET /repos/cypress-io/cypress-design/pulls/<number>` (title, body, `merged_at`, user) and changed paths with `GET /repos/cypress-io/cypress-design/pulls/<number>/files?per_page=100`. Keep only PRs whose `merged_at`, converted to America/New_York, falls between START and END inclusive.
3. If the search fails after one retry, fall back to git history: `git fetch origin main` (or a `--filter=blob:none` clone of `https://github.com/cypress-io/cypress-design`), then `git log origin/main --first-parent --since=START --until=(END+1) --date=iso --pretty='%h %cd %an | %s'`. Squash-merge subjects end with `(#123)`; use that number for the PR link, and `git show -s --format=%B <hash>` and `git show --stat --format= <hash>` for the description and paths. If that fails too, mark the merged PRs source as failed, record the error text, and continue to 2b.
4. If the search works but one PR’s details or files request fails, keep that PR. Write its bullet from the title in the search result. Never drop the whole source because of one PR.
5. Record which merged PRs added a `.changeset/*.md` file. Step 4 uses this to spot changes that are merged but not released yet.

### 2b. Published packages (npm registry)

npm is the source of truth for what adopters can install. The Changesets “version packages” PRs only say what was *meant* to publish.

1. List the published packages from the repo itself, since npm’s search API doesn’t reliably filter by scope. From a fetch or `--filter=blob:none` clone of `main`, read every `package.json` (`git ls-tree -r --name-only origin/main | grep -E '(^|/)package\.json$'`, then `git show origin/main:<path>`) and keep each `name` that starts with `@cypress-design/` and has no `"private": true`. If the clone fails, use the package names from the version-packages PR bodies in 2a.
2. For each package, `curl -sS "https://registry.npmjs.org/@cypress-design%2F<name>"` and read `time` (publish time per version), `dist-tags.latest`, and each version’s `deprecated` field. Keep versions whose publish time, converted to America/New_York, falls inside the window. Ignore `created` and `modified`, which aren’t versions.
3. For each kept version, find its release notes. Look first in the body of the merged “ci(changesets): version packages” PR that bumped it (from 2a, under `## @cypress-design/<name>@<version>`, with `### Major Changes`, `### Minor Changes`, and `### Patch Changes`). If 2a failed, read `CHANGELOG.md` in that package’s folder on `main` (the folder is the `repository.directory` field in the npm metadata). If neither works, keep the version and write its bullet from the version number alone (major, minor, or patch).
4. Note any package that npm newly marks `deprecated` in the window, and the replacement package its message names.
5. If the package list can’t be built, or the registry fails for every package after one retry, mark the published packages source as failed, record the error text, and continue to Step 3. If one package’s metadata request fails, skip that package and keep the rest.

## Step 3: Understand each change

- Read the PR title, description, and changed paths. Descriptions in this repo lead with “What & why”; use that for the takeaway. Look at the diff (`GET /repos/cypress-io/cypress-design/pulls/<number>` with `-H "Accept: application/vnd.github.diff"`) when the title is vague. If the diff request fails, work from the title and description.
- Where things live (see `.agents/architecture.md` for the full map):
  - `components/<Name>/react/` and `components/<Name>/constants/` are published component packages. `components/<Name>/vue/` packages are deprecated.
  - `css/` is `@cypress-design/css` (tokens and Tailwind config). `icon-registry/` holds the icons.
  - `packages/` holds build tools and the ESLint plugin.
  - `docs/` is the site at `https://design.cypress.io`.
  - `AGENTS.md`, `.agents/`, `.claude/commands/`, `_templates/`, `ReadMe.md`, `.changeset/config.json`, `.github/`, and `scripts/` shape how people and agents contribute.
- Link the live page when a bullet is about one: component docs are at `https://design.cypress.io/components/<Name>` (case-sensitive, matching the `components/<Name>/` folder, for example `/components/RunResults`), and agent guidance under `.agents/` is served at `https://design.cypress.io/agents/<path>`. Check that a URL resolves before linking it.

## Step 4: Sort every change into a section

Use these sections in this order, and omit any section with nothing in it (including any section whose only source failed):

1. **Breaking changes to plan for:** every major version published in the window, and every newly deprecated package. Say exactly what an adopter has to change (an import path, a removed export, a renamed prop) and which package replaces a deprecated one.
2. **New in released packages:** minor versions: new components, props, variants, icons, tokens, and exported types that are on npm now. Name the package and version to install.
3. **Fixes in released packages:** patch versions that change behavior adopters can see (a visual fix, an accessibility fix, a bundling fix). Group patches that share one cause into a single bullet. Patches that only republish metadata (provenance, README, repository field, a dependency range bump) collapse into one short bullet, or are left out if nothing else shipped with them.
4. **Merged, coming in the next release:** PRs merged in the window that carry a changeset but whose version isn’t on npm by END. Say what’s coming and whether it’s a major, minor, or patch, so adopters can plan.
5. **Changes to how you contribute:** anything that changes what a contributor does, reads, or gets checked on: `AGENTS.md` and `.agents/` rules, new or changed skills and slash commands, component templates, new required PR checks, review or approval rules, changeset and release rules, and which frameworks get new work.
6. **Design guidance and docs:** visible changes to `https://design.cypress.io`, component `instructions.md` files, and the design pillars in `.agents/` (colors, spacing, typography, voice, accessibility, illustrations). This is what designers and consuming agents read.

A change can appear in more than one section when it does more than one thing. For example, a new component prop appears under “New in released packages” once it’s on npm, and a policy change like deprecating a framework appears under both “Breaking changes to plan for” and “Changes to how you contribute”.

Skip:

- The “ci(changesets): version packages” PRs themselves. They feed Step 2b; the packages they published get the bullets.
- Dependency bumps (Renovate, Dependabot) and anything else authored by a bot.
- Test-only changes, code formatting, and internal refactors with no change to a package’s behavior or to a contributor’s workflow.
- Release and CI plumbing that only maintainers touch (publishing auth, release job retries, workflow concurrency). Roll it into one short “For maintainers” bullet at the end of “Changes to how you contribute” with all its PR links, or leave it out if it’s invisible to everyone else.

Combine several PRs on the same component or topic into one bullet with all PR links.

## Step 5: Write the summary

Write for people who build with the design system. Package names, versions, prop names, and import paths belong in the bullets, because they’re what an adopter acts on. Keep each bullet to one sentence, two at most: what changed, then who it matters to.

- Package bullets name the package and version in code format (`@cypress-design/react-accordion@1.4.0`), say what it adds or changes, and end with a small PR link.
- Breaking-change bullets give the exact change an adopter makes, for example: change `require('@cypress-design/css')` to `require('@cypress-design/css/tailwind')` for `TailwindConfig`.
- Contributor bullets say what’s different the next time someone opens a PR.

Report only. Never give advice, follow-ups, or next steps: no “worth checking”, “consider”, “keep an eye on”, “make sure”, or recommendations of any kind. A breaking change’s required edit is a fact about the release, not advice, so state it plainly. If a change carries a real risk, state the effect as a fact.

Nothing but the summary: the header, the section subheads, and the bullets. Never add caveats, disclaimers, or notes about coverage, sources, or methodology (never mention npm search, the GitHub API, what isn’t covered, which sources failed, or how many PRs were skipped). Source failures are reported only in your final response, never in the Slack message.

No engineer names and no internal ticket numbers. No em dashes anywhere: use commas, colons, parentheses, or separate sentences.

Write it in Slack formatting (mrkdwn), not Markdown:

- Header line: `*Cypress Design System updates: last week (Sep 21 to Sep 27, 2026)*`
- Each section subhead on its own line in bold, for example `*New in released packages*`, followed by bullets starting with `• `.
- Code: single backticks around package names, versions, props, and paths.
- Links: `<https://design.cypress.io/components/Accordion|Accordion docs>`. PR links: `<https://github.com/cypress-io/cypress-design/pull/123|#123>`.

Example bullets:

• `@cypress-design/react-accordion@1.4.0` adds a `summaryAttributes` prop, so you can put `data-cy` or `aria-*` attributes on the header element for tests and assistive tech. <https://github.com/cypress-io/cypress-design/pull/823|#823>
• `@cypress-design/constants-accordion@2.0.0` no longer exports the `AccordionProps` type; import it from `@cypress-design/react-accordion` instead. <https://github.com/cypress-io/cypress-design/pull/831|#831>
• Low-risk PRs that Cursor Bugbot grades **Low Risk** are now approved by `cypress-bot`, so small icon, docs, and fix PRs no longer wait on a reviewer (PRs that touch CI, publishing, or agent guidance still need a person). <https://github.com/cypress-io/cypress-design/pull/821|#821>

If both sources succeeded and nothing qualifying shipped, post only the header and one line: `No design system changes shipped last week.` Never use that line when any source failed (see Step 7).

## Step 6: Check, then post

Before posting, check that:

- Every bullet comes from a source that succeeded.
- Every bullet links to the PR it describes, and every package bullet names a version that is actually on npm (except under “Merged, coming in the next release”).
- Every PR merge date and every npm publish date, in America/New_York, falls inside the window.
- No version-packages, bot, dependency, or maintainer-only CI PRs got their own bullet.
- Every major version and every newly deprecated package is under “Breaking changes to plan for”, with the exact change an adopter makes.
- No bullet contains advice, a follow-up, or a next step.
- No caveats, disclaimers, or notes about coverage, sources, or failures.
- The text contains no em dash character (search for it and remove any).

Slack rules (strict): the only allowed Slack write is one message to channel ID `<SLACK_CHANNEL_ID>`. Post it with `POST https://slack.com/api/chat.postMessage`, body `{"channel": "<SLACK_CHANNEL_ID>", "text": "<the summary>", "unfurl_links": false}`, built with `jq -n` so the text is escaped correctly. No `thread_ts`, no `reply_broadcast`. Never post, reply, or react anywhere else, and never DM anyone. Post exactly the summary and nothing else.

If the post returns `"ok": false` with `"error": "ratelimited"`, wait the number of seconds in the `Retry-After` header and retry once. For any other `"ok": false` error, don’t retry. If the request times out or you can’t tell whether the message went through, don’t retry, so the channel never gets a duplicate post.

## Step 7: When not to post

Post the summary whenever at least one source succeeded and produced at least one bullet, even if the other source failed.

Don’t post anything to Slack only when:

- Today’s date couldn’t be determined in Step 1.
- Both sources failed.
- The source that succeeded found nothing, and the other source failed. (Posting “No design system changes shipped” would be unverified.)
- The Slack post itself returned `"ok": false` and the retry rule in Step 6 doesn’t apply or the retry also failed.

## Final response

Always end with one of these three outcomes.

**Posted, both sources succeeded:** confirm it was posted, include the message link if you can build one from the response’s `channel` and `ts` (`https://cypress-io.slack.com/archives/<channel>/p<ts without the dot>`; skip the link if unsure of the workspace URL), then the summary as posted.

**Posted with gaps:** start with the heading “Design system updates summary: posted with gaps”. List each source that failed, with the exact error text, so its changes can be added by hand. Then include the message link (same rule as above) and the summary as posted.

**Not posted:** start with the heading “Design system updates summary: not posted”. State plainly which Step 7 case applied, list each source that failed with the exact error text, then include whatever part of the summary was built, so it can be reviewed or posted by hand.
