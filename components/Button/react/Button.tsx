import clsx from 'clsx'
import * as React from 'react'
import { IconLoading } from '@cypress-design/react-icon'
import {
  ButtonProps,
  ButtonSizes,
  DefaultSize,
  DefaultVariant,
  CssLoadingClasses,
  CssLoadingIndicatorSizeClassesTable,
  CssSizeClassesTable,
  CssVariantClassesTable,
  CssStaticClasses,
  CssSizeClassesTableSquare,
} from '@cypress-design/constants-button'

interface ButtonPropsJsx extends ButtonProps {
  onClick?: (event: React.MouseEvent<HTMLElement, MouseEvent>) => void
  className?: string
  children?: React.ReactNode
  /**
   * Shows a spinning loading icon in place of the leading icon, disables the button and
   * sets `aria-busy`. The button keeps its width.
   */
  loading?: boolean
  /**
   * Renders the single child element (for example a router `Link`) with the
   * button's classes, props and ref instead of a `<button>` or `<a>`.
   */
  asChild?: boolean
}

type ReactButtonProps = ButtonPropsJsx &
  (ButtonPropsJsx extends React.HTMLProps<HTMLAnchorElement>
    ? React.HTMLProps<HTMLAnchorElement>
    : Omit<React.HTMLProps<HTMLButtonElement>, 'size'>)

// A first child counts as a leading icon only when a label follows it, or
// the button is square (icon-only). A lone element such as
// `<FormattedMessage />` is the label and must stay the accessible name.
function getLeadingIcon(children: React.ReactNode, square: boolean) {
  const [first, ...others] = React.Children.toArray(children)
  const isIcon =
    React.isValidElement(first) &&
    first.type !== React.Fragment &&
    (others.length > 0 || square)
  return isIcon ? { icon: first, others } : null
}

const POSITION_CLASS = /(^|\s)(relative|absolute|fixed|sticky)(\s|$)/

function preventClick(event: React.MouseEvent) {
  event.preventDefault()
}

function LoadingContent({
  children,
  size,
  square,
}: {
  children: React.ReactNode
  size: ButtonSizes
  square: boolean
}) {
  const leading = getLeadingIcon(children, square)
  if (leading) {
    const { icon, others } = leading
    return (
      <>
        <span className={CssLoadingClasses.icon}>
          {icon}
          <span className={CssLoadingClasses.iconIndicatorWrapper}>
            <IconLoading
              aria-hidden="true"
              className={clsx(
                CssLoadingClasses.indicator,
                CssLoadingClasses.iconIndicator,
              )}
            />
          </span>
        </span>
        {others}
      </>
    )
  }
  return (
    <>
      <span className={CssLoadingClasses.label}>{children}</span>
      <span className={CssLoadingClasses.labelIndicatorWrapper}>
        <IconLoading
          aria-hidden="true"
          className={clsx(
            CssLoadingClasses.indicator,
            CssLoadingIndicatorSizeClassesTable[size],
          )}
        />
      </span>
    </>
  )
}

function setRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as React.MutableRefObject<T | null>).current = value
}

// React 19 moved `ref` from the element onto its props
function getElementRef(element: React.ReactElement) {
  const props = element.props as { ref?: React.Ref<unknown> }
  return parseInt(React.version, 10) >= 19
    ? props.ref
    : (element as unknown as { ref?: React.Ref<unknown> }).ref
}

function mergeChildProps(
  buttonProps: Record<string, unknown>,
  childProps: Record<string, unknown>,
) {
  const merged: Record<string, unknown> = { ...buttonProps, ...childProps }
  for (const key of Object.keys(buttonProps)) {
    const buttonHandler = buttonProps[key]
    const childHandler = childProps[key]
    if (
      /^on[A-Z]/.test(key) &&
      typeof buttonHandler === 'function' &&
      typeof childHandler === 'function'
    ) {
      merged[key] = (...args: unknown[]) => {
        childHandler(...args)
        buttonHandler(...args)
      }
    }
  }
  return merged
}

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ReactButtonProps
>(function Button(
  {
    variant = DefaultVariant,
    size = DefaultSize,
    disabled = false,
    loading = false,
    asChild = false,
    href,
    className,
    children,
    type = 'button',
    square = false,
    ...rest
  },
  ref,
) {
  const blocked = disabled || loading

  // Determine if we should use the disabled variant
  const useDisabledVariant =
    blocked &&
    !variant.includes('dark-mode') &&
    !variant.includes('outline') &&
    variant !== 'white'

  // If using disabled variant, use it. Otherwise, keep original variant
  const finalVariant = useDisabledVariant ? 'disabled' : variant

  const finalDisabled =
    blocked ||
    variant === 'disabled' ||
    variant === 'outline-disabled' ||
    variant === 'disabled-dark-mode'

  const child =
    asChild && React.isValidElement(children)
      ? (children as React.ReactElement<Record<string, unknown>>)
      : null
  const content = child ? (child.props.children as React.ReactNode) : children
  const childClassName = child?.props.className as string | undefined
  // The centered indicator needs a positioned root. Don't override a
  // position the consumer set, which already positions it.
  const needsPositionedRoot =
    loading &&
    !getLeadingIcon(content, square) &&
    !POSITION_CLASS.test(clsx(className, childClassName))

  const classes = clsx(
    CssStaticClasses,
    CssVariantClassesTable[finalVariant],
    CssSizeClassesTable[size],
    CssSizeClassesTableSquare[size][square ? 'square' : 'wide'],
    needsPositionedRoot && CssLoadingClasses.root,
    className,
  )

  const finalContent = loading ? (
    <LoadingContent size={size} square={square}>
      {content}
    </LoadingContent>
  ) : (
    content
  )

  const busyProps = loading ? { 'aria-busy': true } : {}

  const childRef = child ? getElementRef(child) : undefined
  const mergedRef = React.useCallback(
    (node: HTMLButtonElement | HTMLAnchorElement | null) => {
      setRef(ref, node)
      setRef(childRef, node)
    },
    [ref, childRef],
  )

  if (asChild) {
    if (!child) {
      throw new Error(
        'Button with `asChild` needs exactly one React element as its child',
      )
    }
    // A child has no `disabled` of its own (a link) or ignores it (a router
    // Link), so block activation here. Router links skip navigation when
    // their onClick prop calls preventDefault.
    return React.cloneElement(
      child,
      {
        ...mergeChildProps(
          { ...rest, ...(href === undefined ? {} : { href }) },
          child.props,
        ),
        ...busyProps,
        ...(finalDisabled
          ? {
              'aria-disabled': true,
              onClick: preventClick,
              ...(child.type === 'button' ? { disabled: true } : {}),
            }
          : {}),
        className: clsx(classes, childClassName),
        ref: mergedRef,
      },
      finalContent,
    )
  }

  const Comp = href ? 'a' : 'button'

  return (
    <Comp
      {...(href ? {} : { type })}
      {...rest}
      // @ts-expect-error `Comp` is either element, so ts expects a ref to both at once
      ref={ref}
      href={href}
      className={classes}
      disabled={finalDisabled}
      {...(finalDisabled && href ? { 'aria-disabled': true } : {})}
      {...(loading && href ? { onClick: preventClick } : {})}
      {...busyProps}
    >
      {finalContent}
    </Comp>
  )
})

export default Button
