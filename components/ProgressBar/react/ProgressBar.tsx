import * as React from 'react'
import { twMerge } from 'tailwind-merge'
import {
  buildProgressBarView,
  ensureActiveStyle,
  warnIfUnnamed,
  type ProgressBarProps as SharedProgressBarProps,
} from '@cypress-design/constants-progressbar'

export interface ProgressBarProps
  extends SharedProgressBarProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'color'> {
  /** Merged onto the track, so a `bg-*` class here recolors it. */
  className?: string
}

// A ref callback runs in the same commit phase as layout effects, so the
// shimmer style exists before the fill first paints, and it gets the element,
// which tells ensureActiveStyle which Document or ShadowRoot to register in.
// Module-level so React only calls it when an active fill mounts.
function registerActiveFill(node: HTMLDivElement | null) {
  if (node) ensureActiveStyle(node)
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
        className={twMerge(view.trackClasses, className)}
      >
        {view.fills.map((fill) => (
          <div
            key={fill.key}
            data-cy="progress-bar-fill"
            ref={fill.active ? registerActiveFill : undefined}
            className={twMerge(...fill.classes)}
            style={{ width: `${fill.width}%` }}
          />
        ))}
      </div>
    )
  },
)

export default ProgressBar
