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

function isLeadingIcon(node: React.ReactNode): node is React.ReactElement {
  return React.isValidElement(node) && node.type !== React.Fragment
}

function LoadingContent({
  children,
  size,
}: {
  children: React.ReactNode
  size: ButtonSizes
}) {
  const [first, ...others] = React.Children.toArray(children)
  if (isLeadingIcon(first)) {
    return (
      <>
        <span className={CssLoadingClasses.icon}>
          {first}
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
  const labelOnlyLoading =
    loading && !isLeadingIcon(React.Children.toArray(content)[0])

  const classes = clsx(
    CssStaticClasses,
    CssVariantClassesTable[finalVariant],
    CssSizeClassesTable[size],
    CssSizeClassesTableSquare[size][square ? 'square' : 'wide'],
    labelOnlyLoading && CssLoadingClasses.root,
    className,
  )

  const finalContent = loading ? (
    <LoadingContent size={size}>{content}</LoadingContent>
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
    const childProps = child.props
    return React.cloneElement(
      child,
      {
        ...mergeChildProps(
          { ...rest, ...(href === undefined ? {} : { href }) },
          childProps,
        ),
        ...busyProps,
        ...(finalDisabled ? { 'aria-disabled': true } : {}),
        className: clsx(classes, childProps.className as string | undefined),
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
      {...busyProps}
    >
      {finalContent}
    </Comp>
  )
})

export default Button
