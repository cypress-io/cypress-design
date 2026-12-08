import * as React from 'react'
import clsx from 'clsx'
import { twMerge } from 'tailwind-merge'
import StatusIcon from '@cypress-design/react-statusicon'
import {
  IconStatusFlaky,
  IconGeneralSparkleSingle,
  IconTechnologyBranchH,
} from '@cypress-design/react-icon'
import Tooltip from '@cypress-design/react-tooltip'
import {
  CssClasses,
  CssTheme,
  CssTooltipPopperDark,
  CssTooltipPopperLight,
  TooltipColorForTheme,
  RunStatusHoverBorderClasses,
  RunStatusIconVariant,
  RunStatusLabels,
  RunStatusTextClasses,
  isRunStatusKey,
  warnInvalidRunStatus,
  type RunResultsProps,
  type RunResultsTheme,
  type RunStatusConfig,
  type StatKey,
  getSeparatorAfterKey,
  getTooltipLabel,
  getTooltipPlacement,
  getFlakyTooltipText,
  hasAnyStat,
  showRegularStat,
  statKeyToKebab,
  statValue,
} from '@cypress-design/constants-runresults'

export type { RunResultsProps } from '@cypress-design/constants-runresults'

// The default pill classes depend only on theme (and, for a link pill, status),
// so each combination is merged once per module rather than on every render.
// Merging the caller's class onto a pre-merged string gives the same result as
// passing every part to one twMerge call: twMerge drops each class a later one
// conflicts with, and pre-merging only drops some of those sooner.
const defaultListClasses: Partial<Record<RunResultsTheme, string>> = {}
function getDefaultListClasses(theme: RunResultsTheme): string {
  return (defaultListClasses[theme] ??= twMerge(
    CssClasses.list,
    CssTheme[theme].list,
  ))
}

const defaultRunStatusPillClasses = new Map<string, string>()
function getDefaultRunStatusPillClasses(
  theme: RunResultsTheme,
  hoverStatus: RunStatusConfig['status'] | undefined,
): string {
  const key = hoverStatus ? `${theme} ${hoverStatus}` : theme
  let classes = defaultRunStatusPillClasses.get(key)
  if (classes === undefined) {
    classes = twMerge(
      CssClasses.runStatusPill,
      CssTheme[theme].runStatusPill,
      hoverStatus && RunStatusHoverBorderClasses[hoverStatus],
    )
    defaultRunStatusPillClasses.set(key, classes)
  }
  return classes
}

interface StatProps {
  statKey: StatKey
  count: number
  link: string | undefined
  renderLink: RunResultsProps['renderLink']
  showTooltip: boolean
  theme: RunResultsTheme
  applySeparator: boolean
}

const Stat: React.FC<StatProps> = ({
  statKey,
  count,
  link,
  renderLink,
  showTooltip,
  theme,
  applySeparator,
}) => {
  const kebab = statKeyToKebab(statKey)
  const isLinked = !!link
  const label = getTooltipLabel(statKey, count, isLinked)

  const icon = (() => {
    if (statKey === 'flaky') {
      return (
        <IconStatusFlaky
          size="12"
          data-cy="status-icon-flaky"
          className={CssClasses.iconFlaky}
        />
      )
    }
    if (statKey === 'selfHealed') {
      return (
        <IconGeneralSparkleSingle
          size="12"
          strokeColor="jade-400"
          fillColor="jade-50"
          data-cy="status-icon-self-healed"
          className={CssClasses.iconSelfHealed}
        />
      )
    }
    return (
      <StatusIcon
        size="12"
        status={statKey}
        data-cy={`status-icon-${kebab}`}
        className={CssClasses.icon}
      />
    )
  })()

  const inner = (
    <>
      {icon}
      <span>{count}</span>
    </>
  )

  const linkClasses = clsx(CssClasses.link, CssTheme[theme].link)
  const unlinkedClasses = CssClasses.unlinked

  let content: React.ReactNode
  if (isLinked && link) {
    if (renderLink) {
      content = renderLink(link, inner, linkClasses) as React.ReactNode
    } else {
      content = (
        <a
          href={link}
          aria-label={label}
          data-cy={`link-${kebab}`}
          className={linkClasses}
        >
          {inner}
        </a>
      )
    }
  } else {
    content = <span className={unlinkedClasses}>{inner}</span>
  }

  const tooltipText = statKey === 'flaky' ? getFlakyTooltipText(count) : label

  const wrappedContent = showTooltip ? (
    <Tooltip
      placement={getTooltipPlacement(statKey)}
      color={TooltipColorForTheme[theme]}
      popper={tooltipText}
      popperClassName={
        TooltipColorForTheme[theme] === 'dark'
          ? CssTooltipPopperDark
          : CssTooltipPopperLight
      }
    >
      {content}
    </Tooltip>
  ) : (
    content
  )

  return (
    <li
      data-cy={`total-${kebab}`}
      className={clsx(
        CssClasses.item,
        applySeparator && CssClasses.separatorAfter,
        applySeparator && CssTheme[theme].separator,
      )}
    >
      {wrappedContent}
    </li>
  )
}

interface RunStatusPillProps {
  config: RunStatusConfig
  renderLink: RunResultsProps['renderLink']
  theme: RunResultsTheme
}

const RunStatusPill: React.FC<RunStatusPillProps> = ({
  config: {
    buildNumber,
    status,
    branch,
    variant = 'base',
    href,
    pillClassName,
  },
  renderLink,
  theme,
}) => {
  const label = RunStatusLabels[status]
  const hoverStatus = variant === 'link' ? status : undefined
  const pillClasses = React.useMemo(() => {
    const defaults = getDefaultRunStatusPillClasses(theme, hoverStatus)
    return pillClassName ? twMerge(defaults, pillClassName) : defaults
  }, [theme, hoverStatus, pillClassName])
  const buildNumberClasses = clsx(
    CssClasses.runStatusSegment,
    branch && [CssClasses.runStatusDivider, CssTheme[theme].runStatusDivider],
  )

  // The status lives in the content, not an `aria-label`, so a custom
  // `renderLink` element gets the same accessible name as the built-in <a>.
  const buildNumberContent = (
    <>
      <StatusIcon
        size="16"
        status={status}
        variant={RunStatusIconVariant[status]}
        data-cy="run-status-icon"
        className={CssClasses.runStatusIcon}
      />
      <span
        data-cy="run-status-build-number"
        className={RunStatusTextClasses[theme][status]}
      >
        <span className="sr-only">{`${label} run `}</span>
        {`#${buildNumber}`}
      </span>
    </>
  )

  const linkClasses = clsx(buildNumberClasses, CssClasses.runStatusLink)

  return (
    <span data-cy="run-status" title={label} className={pillClasses}>
      {!href ? (
        <span className={buildNumberClasses}>{buildNumberContent}</span>
      ) : renderLink ? (
        (renderLink(href, buildNumberContent, linkClasses) as React.ReactNode)
      ) : (
        <a href={href} data-cy="run-status-link" className={linkClasses}>
          {buildNumberContent}
        </a>
      )}
      {branch && (
        <span className={CssClasses.runStatusSegment}>
          <IconTechnologyBranchH
            size="16"
            strokeColor="gray-500"
            data-cy="run-status-branch-icon"
            className={CssClasses.runStatusIcon}
          />
          <span
            data-cy="run-status-branch"
            className={clsx(
              CssClasses.runStatusBranchText,
              CssTheme[theme].runStatusBranchText,
            )}
          >
            <span className="sr-only">Branch </span>
            {branch}
          </span>
        </span>
      )}
    </span>
  )
}

// `forwardRef` so a parent can attach a `ref` to the root wrapper `<div>`.
export const RunResults = React.forwardRef<
  HTMLDivElement,
  RunResultsProps &
    Omit<React.HTMLAttributes<HTMLDivElement>, keyof RunResultsProps>
>(function RunResults(
  {
    runStatus,
    passed,
    failed,
    skipped,
    pending,
    flaky,
    selfHealed,
    showSelfHealed = false,
    theme = 'light',
    expanded = false,
    links,
    renderLink,
    showTooltip = true,
    className,
    pillClassName,
    ...rest
  },
  ref,
) {
  const summaryProps = {
    passed,
    failed,
    skipped,
    pending,
    flaky,
    selfHealed,
    showSelfHealed,
    expanded,
  }

  const listClasses = React.useMemo(() => {
    const defaults = getDefaultListClasses(theme)
    return pillClassName ? twMerge(defaults, pillClassName) : defaults
  }, [theme, pillClassName])

  const showTestCounts = hasAnyStat(summaryProps)
  const showRunStatus = !!runStatus && isRunStatusKey(runStatus.status)
  if (runStatus && !showRunStatus) warnInvalidRunStatus(runStatus.status)

  if (!showRunStatus && !showTestCounts) return null

  const separatorAfterKey = getSeparatorAfterKey(summaryProps)
  const showFlaky = statValue(flaky) > 0
  // Self-healed renders whenever the flag is true; the count (0 included) is
  // shown verbatim. See instructions.md / architecture.md for rationale.
  const showSelfHealedStat = !!showSelfHealed

  return (
    // `className` lands on the root per DS convention. Each pill merges its
    // own class override via `tailwind-merge`, so a consumer override (e.g.
    // `bg-gray-900`) wins the Tailwind source-order conflict against the theme.
    <div
      ref={ref}
      {...rest}
      // `data-cy` is set AFTER `{...rest}` so a consumer passing their own
      // `data-cy` cannot override our fixed selector. This matches the Vue
      // side and preserves the documented public test contract — see the
      // `[data-cy="run-results"]` row in instructions.md.
      data-cy="run-results"
      className={clsx(CssClasses.container, className)}
    >
      {showRunStatus && runStatus && (
        <RunStatusPill
          config={runStatus}
          renderLink={renderLink}
          theme={theme}
        />
      )}
      {showTestCounts && (
        <ul className={listClasses}>
          {showFlaky && (
            <Stat
              statKey="flaky"
              count={statValue(flaky)}
              link={links?.flaky}
              renderLink={renderLink}
              showTooltip={showTooltip}
              theme={theme}
              applySeparator={separatorAfterKey === 'flaky'}
            />
          )}
          {showSelfHealedStat && (
            <Stat
              statKey="selfHealed"
              count={statValue(selfHealed)}
              link={links?.selfHealed}
              renderLink={renderLink}
              showTooltip={showTooltip}
              theme={theme}
              applySeparator={separatorAfterKey === 'selfHealed'}
            />
          )}
          {showRegularStat(skipped, expanded) && (
            <Stat
              statKey="skipped"
              count={statValue(skipped)}
              link={links?.skipped}
              renderLink={renderLink}
              showTooltip={showTooltip}
              theme={theme}
              applySeparator={false}
            />
          )}
          {showRegularStat(pending, expanded) && (
            <Stat
              statKey="pending"
              count={statValue(pending)}
              link={links?.pending}
              renderLink={renderLink}
              showTooltip={showTooltip}
              theme={theme}
              applySeparator={false}
            />
          )}
          {showRegularStat(passed, expanded) && (
            <Stat
              statKey="passed"
              count={statValue(passed)}
              link={links?.passed}
              renderLink={renderLink}
              showTooltip={showTooltip}
              theme={theme}
              applySeparator={false}
            />
          )}
          {showRegularStat(failed, expanded) && (
            <Stat
              statKey="failed"
              count={statValue(failed)}
              link={links?.failed}
              renderLink={renderLink}
              showTooltip={showTooltip}
              theme={theme}
              applySeparator={false}
            />
          )}
        </ul>
      )}
    </div>
  )
})

export default RunResults
