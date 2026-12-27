import clsx from 'clsx'
import * as React from 'react'
import * as TextboxConstants from '@cypress-design/constants-textbox'
import type { TextboxProps as TextboxPropsBase } from '@cypress-design/constants-textbox'

interface TextboxPropsJsx extends TextboxPropsBase {
  labelLeft?: string | React.ReactNode
  labelRight?: string | React.ReactNode
  /**
   * Interactive content (buttons, counts) rendered after the input, inside
   * the field border. It keeps its own clicks and focus order and stays out of
   * the input's accessible name.
   */
  suffix?: React.ReactNode
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
}

type ReactTextboxProps = TextboxPropsJsx &
  // `onChange` comes from TextboxPropsJsx; omitting HTMLProps' version keeps
  // the handler's event typed as a ChangeEvent (so `event.target.value` works).
  Omit<React.HTMLProps<HTMLInputElement>, 'size' | 'onChange'>

// A counter rather than `React.useId`: each copy of React counts its ids from
// the same start, so two copies on one page (the Cypress app runs several)
// can hand out the same id. The random prefix keeps two bundled copies of
// this package from colliding.
const idPrefix = `cy-textbox-${Math.random().toString(36).slice(2, 8)}`
let textboxCount = 0

export const Textbox = React.forwardRef<HTMLInputElement, ReactTextboxProps>(
  (
    {
      theme = TextboxConstants.DefaultTheme,
      variant = TextboxConstants.DefaultVariant,
      size = TextboxConstants.DefaultSize,
      rounded = false,
      labelLeft,
      iconLeft: IconLeft,
      divider = false,
      iconRight: IconRight,
      labelRight,
      suffix,
      disabled = false,
      placeholder,
      value,
      defaultValue,
      className,
      type = 'text',
      'aria-invalid': ariaInvalid,
      ...rest
    },
    ref,
  ) => {
    const [generatedId] = React.useState(() => `${idPrefix}-${++textboxCount}`)
    const inputId = rest.id ?? generatedId
    const hasSuffix =
      suffix !== undefined &&
      suffix !== null &&
      suffix !== false &&
      suffix !== ''

    // Build variant class key: theme-variant-default
    // Disabled state is handled by CSS has-[input:disabled]: selectors
    const variantKey =
      `${theme}-${variant}-default` as keyof typeof TextboxConstants.CssVariantClasses

    // Get variant classes - these include hover/active/focus/focus-visible styles
    // CSS pseudo-classes will automatically apply the correct styles
    const variantClasses = TextboxConstants.CssVariantClasses[variantKey] || ''

    // Get rounded classes
    const roundedClasses =
      TextboxConstants.CssRoundedClasses[
        rounded as unknown as keyof typeof TextboxConstants.CssRoundedClasses
      ]

    // Build wrapper classes - wrapper handles hover/focus states and height
    const wrapperClasses = clsx(
      TextboxConstants.CssStaticClasses,
      variantClasses,
      roundedClasses,
      TextboxConstants.CssWrapperHeightClasses[size], // Height on wrapper
      className,
    )

    // Build input container classes - this contains the input and icons with padding
    const inputContainerClasses = clsx(
      TextboxConstants.CssInputContainerBaseClasses,
      TextboxConstants.CssInputContainerPaddingClasses[size], // Padding on input container
    )

    // Get input size classes (font size and line height)
    const inputSizeClasses = TextboxConstants.CssInputSizeClasses[size]

    // Build input classes
    const inputClasses = clsx(
      TextboxConstants.CssInputClasses[theme],
      inputSizeClasses,
    )

    // Get icon color classes
    // Disabled state is handled by CSS has-[input:disabled]: selectors
    const iconColorKey =
      `${theme}-${variant}-default` as keyof typeof TextboxConstants.CssIconColorClasses
    const iconColorClasses = TextboxConstants.CssIconColorClasses[iconColorKey]

    // Get divider classes
    const dividerClasses = TextboxConstants.DividerClasses[theme]

    // Render icon helper
    const renderIcon = (
      Icon:
        | React.ComponentType<Record<string, unknown>>
        | React.ReactNode
        | undefined,
    ) => {
      if (!Icon) return null

      // If Icon is already a React element, return it directly with icon color classes
      // Note: iconColorClasses already includes 'shrink-0'
      if (React.isValidElement(Icon)) {
        return <span className={iconColorClasses}>{Icon}</span>
      }

      // If Icon is a React component, render it as a component
      if (typeof Icon === 'function') {
        const IconComponent = Icon as React.ComponentType<
          Record<string, unknown>
        >
        return (
          <IconComponent
            size="16"
            interactiveColorsOnGroup={true}
            className={iconColorClasses}
          />
        )
      }

      // Otherwise, treat as ReactNode
      return <span className="shrink-0">{Icon}</span>
    }

    // Determine aria-invalid value
    const ariaInvalidValue =
      ariaInvalid !== undefined
        ? ariaInvalid
        : variant === 'invalid'
          ? true
          : undefined

    const renderLabel = (side: 'left' | 'right', content: React.ReactNode) => (
      <label
        htmlFor={inputId}
        className={clsx(
          TextboxConstants.CssLabelBaseClasses,
          TextboxConstants.CssLabelSizeClasses[size],
          TextboxConstants.CssLabelThemeClasses[theme],
          TextboxConstants.CssLabelBorderClasses[side][theme],
          TextboxConstants.CssLabelRoundedClasses[side][
            rounded ? 'rounded' : 'notRounded'
          ],
        )}
      >
        {content}
      </label>
    )

    // The wrapper isn't a <label>: a suffix button inside one would join the
    // input's accessible name and share its click target. So the side labels
    // point at the input with `htmlFor`, and presses and clicks on the rest of
    // the field (padding, icons, plain suffix text) are passed to the input
    // here, as a <label> wrapper would.
    const inputForFieldEvent = (event: React.MouseEvent<HTMLDivElement>) => {
      const field = event.currentTarget
      const input = field.querySelector<HTMLInputElement>(
        ':scope > div > input',
      )
      if (!input || input.disabled || event.button !== 0) return null
      // React bubbles events from portals (a suffix menu or popover) through
      // this wrapper; leave events outside the field's DOM to their owner.
      if (!field.contains(event.target as Node)) return null
      const interactive = (event.target as Element).closest(
        [
          'label, button, a[href], input, select, textarea, summary',
          '[tabindex], [contenteditable="true"]',
          '[role="button"], [role="link"], [role="checkbox"], [role="switch"]',
          '[role="radio"], [role="tab"], [role="menuitem"], [role="option"]',
          '[role="combobox"], [role="slider"]',
        ].join(', '),
      )
      if (interactive && field.contains(interactive)) return null
      return input
    }

    const focusInputFromField = (event: React.MouseEvent<HTMLDivElement>) => {
      const input = inputForFieldEvent(event)
      if (!input) return
      // Keep focus from leaving the input when it already has it.
      event.preventDefault()
      input.focus()
    }

    const clickInputFromField = (event: React.MouseEvent<HTMLDivElement>) => {
      const input = inputForFieldEvent(event)
      if (!input) return
      // A <label> around the whole field passes this click to the input
      // itself; clicking it here too would click the input twice.
      const field = event.currentTarget
      if (Array.from(input.labels ?? []).some((label) => label.contains(field)))
        return
      input.click()
    }

    return (
      <div
        className={wrapperClasses}
        onMouseDown={focusInputFromField}
        onClick={clickInputFromField}
      >
        {labelLeft && renderLabel('left', labelLeft)}
        <div className={inputContainerClasses}>
          {renderIcon(IconLeft)}
          {divider && IconLeft && <div className={dividerClasses} />}
          <input
            ref={ref}
            type={type}
            className={inputClasses}
            {...(value !== undefined
              ? { value }
              : defaultValue !== undefined
                ? { defaultValue }
                : {})}
            disabled={disabled}
            placeholder={placeholder}
            aria-invalid={ariaInvalidValue}
            {...rest}
            // The side labels point at the input with `for`, so they need an id.
            {...(labelLeft || labelRight ? { id: inputId } : {})}
          />
          {renderIcon(IconRight)}
          {hasSuffix && (
            // A disabled fieldset disables every control inside it, so a
            // disabled textbox can't be cleared through its suffix.
            <fieldset
              data-textbox-suffix=""
              disabled={disabled}
              className="m-0 flex min-w-0 shrink-0 items-center gap-2 border-0 p-0"
            >
              {suffix}
            </fieldset>
          )}
        </div>
        {labelRight && renderLabel('right', labelRight)}
      </div>
    )
  },
)

Textbox.displayName = 'Textbox'

export default Textbox
