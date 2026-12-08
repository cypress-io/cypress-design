import * as React from 'react'
import { twMerge } from 'tailwind-merge'
import {
  buildProgressBarView,
  ensureActiveStyle,
  warnIfUnnamed,
  type ProgressBarProps as SharedProgressBarProps,
} from '@cypress-design/constants-progressbar'

// The presets in a fill's class list never conflict with each other; only the
// caller's class, which comes last, can. Skipping twMerge without one keeps
// the common case to a plain join. ProgressBarClassMerge.test.ts proves the
// join matches twMerge for every preset combination.
function mergeFillClasses(classes: string[]): string {
  return classes[classes.length - 1]
    ? twMerge(...classes)
    : classes.filter(Boolean).join(' ')
}

export interface ProgressBarProps
  extends SharedProgressBarProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'color'> {
  /** Merged onto the track, so a `bg-*` class here recolors it. */
  className?: string
}

// `forwardRef` so a parent can attach a `ref` to the track `<div>`.
export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  function ProgressBar(
    {
      value,
      max,
      segments,
      size,
      color,
      theme,
      active,
      fillClassName,
      valueText,
      'aria-valuetext': ariaValueText,
      className,
      ...rest
    },
    ref,
  ) {
    const view = buildProgressBarView({
      value,
      max,
      segments,
      size,
      color,
      theme,
      active,
      fillClassName,
      valueText: valueText ?? ariaValueText,
    })

    const { trackClasses } = view
    const trackClassName = React.useMemo(
      () => (className ? twMerge(trackClasses, className) : trackClasses),
      [trackClasses, className],
    )

    // React's hook for injecting styles: it runs before layout effects, so
    // the shimmer rule exists before the active fill first paints.
    React.useInsertionEffect(() => {
      if (view.hasActiveFill) ensureActiveStyle()
    }, [view.hasActiveFill])

    const label = rest['aria-label']
    const labelledBy = rest['aria-labelledby']
    React.useEffect(() => {
      warnIfUnnamed(label, labelledBy)
    }, [label, labelledBy])

    return (
      <div
        data-cy="progress-bar"
        {...rest}
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={view.max}
        aria-valuenow={view.now}
        aria-valuetext={view.valueText}
        className={trackClassName}
      >
        {view.fills.map((fill) => (
          <div
            key={fill.key}
            data-cy="progress-bar-fill"
            className={mergeFillClasses(fill.classes)}
            style={{ width: `${fill.width}%` }}
          />
        ))}
      </div>
    )
  },
)

export default ProgressBar
