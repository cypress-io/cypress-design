import clsx from 'clsx'
import * as React from 'react'
import * as TextboxConstants from '@cypress-design/constants-textbox'
import type { TextboxProps as TextboxPropsBase } from '@cypress-design/constants-textbox'

interface TextboxPropsJsx extends TextboxPropsBase {
  labelLeft?: string | React.ReactNode
  labelRight?: string | React.ReactNode
  /**
   * Interactive content (buttons, counts) rendered after the input, inside
   * the field border but outside the `<label>`, so it keeps its own clicks and
   * focus order and stays out of the input's accessible name.
   */
  suffix?: React.ReactNode
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
}

type ReactTextboxProps = TextboxPropsJsx &
  // `onChange` comes from TextboxPropsJsx; omitting HTMLProps' version keeps
  // the handler's event typed as a ChangeEvent (so `event.target.value` works).
  Omit<React.HTMLProps<HTMLInputElement>, 'size' | 'onChange'>

const refCallbacksSupportCleanup = parseInt(React.version, 10) >= 19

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
    const inputRef = React.useRef<HTMLInputElement | null>(null)
    const setInputRef = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node
        let callerCleanup: unknown
        if (typeof ref === 'function') {
          callerCleanup = (
            ref as (instance: HTMLInputElement | null) => unknown
          )(node)
        } else if (ref) {
          ref.current = node
        }
        // React 19 runs a returned cleanup instead of calling the ref with
        // null, so hand back the caller's own cleanup when they returned one.
        // React 18 warns on a returned function and calls the ref with null.
        if (!refCallbacksSupportCleanup) return
        return () => {
          inputRef.current = null
          if (typeof callerCleanup === 'function') callerCleanup()
          else if (typeof ref === 'function') ref(null)
          else if (ref) ref.current = null
        }
      },
      [ref],
    )
    const generatedId = React.useId()
    const inputId = rest.id ?? generatedId
    // The layout follows whether `suffix` is passed, not whether it has
    // content, so `suffix={query ? <Button /> : null}` keeps the same tree and
    // the input isn't remounted (losing focus) as the slot fills and empties.
    const hasSuffix = suffix !== undefined
    const hasSuffixContent =
      suffix !== null && suffix !== false && suffix !== ''

    const hadSuffix = React.useRef(hasSuffix)
    const warnedSuffixToggle = React.useRef(false)
    React.useEffect(() => {
      if (hadSuffix.current !== hasSuffix && !warnedSuffixToggle.current) {
        warnedSuffixToggle.current = true
        console.warn(
          'Textbox: `suffix` changed between undefined and a value, so the input was remounted: it lost focus and, if uncontrolled, the text typed into it. Pass `null` when there is nothing to show (for example `suffix={query ? <Button /> : null}`).',
        )
      }
      hadSuffix.current = hasSuffix
    }, [hasSuffix])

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
    // Use label element for click-to-focus behavior (no JS needed)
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

    const renderLabel = (side: 'left' | 'right', content: React.ReactNode) => {
      const Tag = hasSuffix ? 'label' : 'span'
      return (
        <Tag
          {...(hasSuffix ? { htmlFor: inputId } : {})}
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
        </Tag>
      )
    }

    const fieldContent = (
      <>
        {renderIcon(IconLeft)}
        {divider && IconLeft && <div className={dividerClasses} />}
        <input
          ref={setInputRef}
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
          {...(hasSuffix ? { id: inputId } : {})}
        />
        {renderIcon(IconRight)}
      </>
    )

    if (!hasSuffix) {
      // The wrapper is a <label> so any click on the control focuses the input
      // without JS and the label text feeds the input's accessible name.
      return (
        <label className={wrapperClasses}>
          {labelLeft && renderLabel('left', labelLeft)}
          <div className={inputContainerClasses}>{fieldContent}</div>
          {labelRight && renderLabel('right', labelRight)}
        </label>
      )
    }

    // Interactive content inside a <label> would join the input's accessible
    // name and share its click target, so with a suffix the wrapper is a <div>:
    // the labels point at the input with `htmlFor`, and clicks on the field's
    // empty space are forwarded to the input here.
    const focusInputFromField = (event: React.MouseEvent<HTMLDivElement>) => {
      const input = inputRef.current
      if (!input || input.disabled || event.button !== 0) return
      // React bubbles events from portals (a suffix menu or popover) through
      // this wrapper; leave presses outside the field's DOM to their owner.
      if (!event.currentTarget.contains(event.target as Node)) return
      const interactive = (event.target as Element).closest(
        'label, button, a[href], input, select, textarea, [tabindex], [contenteditable="true"]',
      )
      if (interactive && event.currentTarget.contains(interactive)) return
      // Keep focus from leaving the input when it already has it.
      event.preventDefault()
      input.focus()
    }

    return (
      <div className={wrapperClasses} onMouseDown={focusInputFromField}>
        {labelLeft && renderLabel('left', labelLeft)}
        <div className={inputContainerClasses}>
          <label className="contents">{fieldContent}</label>
          {hasSuffixContent && (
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
