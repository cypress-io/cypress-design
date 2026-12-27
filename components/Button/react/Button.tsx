import clsx from 'clsx'
import * as React from 'react'
import { IconLoading } from '@cypress-design/react-icon'
import {
  ButtonProps,
  DefaultSize,
  DefaultVariant,
  CssAriaDisabledStaticClasses,
  CssAriaDisabledVariantClassesTable,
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
   * Shows a spinning loading icon centered over the content, disables the
   * button and sets `aria-busy`. The button keeps its width.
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

const POSITION_CLASS = /(^|\s)(relative|absolute|fixed|sticky)(\s|$)/

// A natively disabled button gets no click at all, so a blocked one stops it
// from reaching a clickable row or card around it, too
function preventClick(event: React.MouseEvent) {
  event.preventDefault()
  event.stopPropagation()
}

// Handlers that activate a button. Libraries such as Radix triggers and
// react-aria's usePress open on pointerdown or keydown, not click, so a
// blocked button without a native `disabled` drops these. Focus and hover
// handlers stay, so tooltips keep working.
const ACTIVATION_HANDLER =
  /^on(Click|AuxClick|DoubleClick|MouseDown|MouseUp|PointerDown|PointerUp|TouchStart|TouchEnd)(Capture)?$/
// Key handlers still run, except for the keys that press a button, so arrow
// key navigation and Escape keep working on a focused loading button
const KEY_HANDLER = /^onKey(Down|Up|Press)(Capture)?$/
const ACTIVATION_KEYS = new Set(['Enter', ' '])

function skipActivationKeys(handler: (event: React.KeyboardEvent) => void) {
  return (event: React.KeyboardEvent) => {
    if (!ACTIVATION_KEYS.has(event.key)) handler(event)
  }
}

// Set to `undefined`, not left out: `cloneElement` keeps a child's own props
// unless they're overridden
function blockActivation(props: Record<string, unknown>) {
  const blocked: Record<string, unknown> = {}
  for (const key of Object.keys(props)) {
    const value = props[key]
    blocked[key] = ACTIVATION_HANDLER.test(key)
      ? undefined
      : KEY_HANDLER.test(key) && typeof value === 'function'
        ? skipActivationKeys(value as (event: React.KeyboardEvent) => void)
        : value
  }
  blocked.onClick = preventClick
  blocked.onAuxClick = preventClick
  // A link's context menu would still open its URL in a new tab or window.
  // The link keeps its `href`, so it stays focusable.
  const onContextMenu = props.onContextMenu as
    | ((event: React.MouseEvent) => void)
    | undefined
  blocked.onContextMenu = (event: React.MouseEvent) => {
    onContextMenu?.(event)
    if (event.currentTarget.hasAttribute('href')) event.preventDefault()
  }
  return blocked
}

function setRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') return ref(value) as unknown
  if (ref) (ref as React.MutableRefObject<T | null>).current = value
}

const SUPPORTS_REF_CLEANUP = parseInt(React.version, 10) >= 19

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
>(function Button(props, ref) {
  const {
    variant = DefaultVariant,
    size = DefaultSize,
    disabled = false,
    loading,
    asChild = false,
    href,
    className,
    children,
    type = 'button',
    square = false,
    ...rest
  } = props

  const blocked = disabled || !!loading

  // Determine if we should use the disabled variant. Loading keeps the
  // variant's colors, so the indicator meets the 3:1 non-text contrast
  // minimum; the disabled grays would hide it.
  const useDisabledVariant =
    disabled &&
    !variant.includes('dark-mode') &&
    !variant.includes('outline') &&
    variant !== 'white'

  // If using disabled variant, use it. Otherwise, keep original variant
  const finalVariant = useDisabledVariant ? 'disabled' : variant

  const variantDisabled =
    variant === 'disabled' ||
    variant === 'outline-disabled' ||
    variant === 'disabled-dark-mode'
  const finalDisabled = blocked || variantDisabled
  // Everything but `loading` disables natively. A loading button stays
  // focusable (a native `disabled` would drop keyboard focus to <body>), so it
  // is disabled with `aria-disabled` and blocked clicks instead.
  // Only a button that would otherwise be enabled stays focusable while
  // loading; a disabled one, by prop or by variant, stays natively disabled
  const loadingOnly = !!loading && !disabled && !variantDisabled
  const nativeDisabled = finalDisabled && !loadingOnly

  const child =
    asChild && React.isValidElement(children)
      ? (children as React.ReactElement<Record<string, unknown>>)
      : null
  // A child's `className` and `children` can be functions, as with React
  // Router's NavLink (`({ isActive }) => ...`), so they're merged as functions
  const content = child ? child.props.children : children
  const childClassName = child?.props.className as
    | string
    | ((...args: unknown[]) => string | undefined)
    | undefined

  // The indicator is positioned against the root. Don't override a position
  // the consumer set: Tailwind's `relative` would win and move the button.
  // Elements blocked without a native `disabled` get the `disabled:` styles
  // through `aria-disabled`. A disabled `href` link keeps its old look.
  const ariaDisabled = asChild
    ? finalDisabled && !(child?.type === 'button' && nativeDisabled)
    : !!loading && !nativeDisabled

  const needsPositionedRoot =
    !!loading &&
    !POSITION_CLASS.test(
      clsx(className, typeof childClassName === 'string' && childClassName),
    )

  const classes = clsx(
    CssStaticClasses,
    CssVariantClassesTable[finalVariant],
    CssSizeClassesTable[size],
    CssSizeClassesTableSquare[size][square ? 'square' : 'wide'],
    needsPositionedRoot && CssLoadingClasses.root,
    loading && CssLoadingClasses.content,
    ariaDisabled && CssAriaDisabledStaticClasses,
    ariaDisabled &&
      !loadingOnly &&
      CssAriaDisabledVariantClassesTable[finalVariant],
    className,
  )

  // Always the second child, so toggling `loading` never moves the content
  // and React keeps it mounted
  const indicator = loading ? (
    <span
      aria-hidden="true"
      data-loading-indicator=""
      className={CssLoadingClasses.indicatorWrapper}
    >
      <IconLoading
        className={clsx(
          CssLoadingClasses.indicator,
          CssLoadingIndicatorSizeClassesTable[size],
        )}
      />
    </span>
  ) : null

  const busyProps = loading ? { 'aria-busy': true } : {}

  const childRef = child ? getElementRef(child) : undefined
  // Only `asChild` needs this: the child keeps its own ref and gets the
  // forwarded one. On React 19 it returns a cleanup that runs theirs, or
  // clears them, as React would on its own.
  const mergedRef = React.useCallback(
    (node: HTMLElement | null) => {
      const refs = [ref, childRef as React.Ref<typeof node> | undefined]
      const cleanups = refs.map((r) => setRef(r, node))
      if (!SUPPORTS_REF_CLEANUP || !node) return
      return () =>
        refs.forEach((r, i) => {
          const cleanup = cleanups[i]
          if (typeof cleanup === 'function') cleanup()
          else setRef(r, null)
        })
    },
    [ref, childRef],
  )

  if (asChild) {
    if (!child) {
      throw new Error(
        'Button with `asChild` needs exactly one React element as its child',
      )
    }
    const nativeButton = child.type === 'button'
    // A child has no `disabled` of its own (a link) or ignores it (a router
    // Link), so block activation here. Router links skip navigation when
    // their onClick prop calls preventDefault.
    const merged = mergeChildProps(
      { ...rest, ...(href === undefined ? {} : { href }) },
      child.props,
    )
    return React.cloneElement(child, {
      ...(nativeButton ? { type } : {}),
      ...(finalDisabled ? blockActivation(merged) : merged),
      ...busyProps,
      ...(finalDisabled
        ? {
            'aria-disabled': true,
            ...(nativeButton && nativeDisabled ? { disabled: true } : {}),
          }
        : {}),
      className:
        typeof childClassName === 'function'
          ? (...args: unknown[]) => clsx(classes, childClassName(...args))
          : clsx(classes, childClassName),
      // Only when there's a ref to pass on: React warns when a plain function
      // component child is given one
      ...(ref || childRef ? { ref: mergedRef } : {}),
      // The child's own children are left alone unless the Button takes
      // `loading`, so a child that expects a string or a single element
      // still gets one
      ...('loading' in props
        ? {
            children:
              typeof content === 'function' ? (
                (...args: unknown[]) => (
                  <>
                    {content(...args)}
                    {indicator}
                  </>
                )
              ) : (
                <>
                  {content as React.ReactNode}
                  {indicator}
                </>
              ),
          }
        : {}),
    })
  }

  // The props fit either element, but TypeScript can't check a union of the
  // two, so build them untyped
  const elementProps: Record<string, unknown> = {
    ...(href ? {} : { type }),
    ...(loading ? blockActivation(rest) : rest),
    ref,
    href,
    className: classes,
    disabled: nativeDisabled,
    ...((finalDisabled && href) || ariaDisabled
      ? { 'aria-disabled': true }
      : {}),
    ...busyProps,
  }
  return React.createElement(
    href ? 'a' : 'button',
    elementProps,
    content as React.ReactNode,
    indicator,
  )
})

export default Button
