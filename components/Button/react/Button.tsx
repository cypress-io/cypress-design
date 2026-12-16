import clsx from 'clsx'
import * as React from 'react'
import { IconLoading } from '@cypress-design/react-icon'
import {
  ButtonProps,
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
   * Shows a spinning loading icon in place of the leading icon, disables the
   * button and sets `aria-busy`. The button keeps its width. Pass a boolean
   * for the button's whole life (`false`, not `undefined`), so toggling it
   * doesn't remount the content.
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

interface IconBox {
  left: number
  top: number
  width: number
  height: number
}

const POSITION_CLASS = /(^|\s)(relative|absolute|fixed|sticky)(\s|$)/

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect

function preventClick(event: React.MouseEvent) {
  event.preventDefault()
}

// The rendered DOM, not the React tree, says whether the content starts with
// an icon: an element with no text before or inside it. Anything with text,
// like `<strong>Save</strong>` or an i18n component, is part of the label.
function findLeadingIcon(content: HTMLElement): Element | null {
  let node = content.firstChild
  while (node && node.nodeType === 3 && !node.textContent?.trim()) {
    node = node.nextSibling
  }
  if (!node || node.nodeType !== 1 || node.textContent?.trim()) return null
  return node as Element
}

// Box of the icon relative to the root's padding box, in CSS pixels even
// when an ancestor is scaled
function measureIcon(root: HTMLElement, icon: Element): IconBox {
  const rootRect = root.getBoundingClientRect()
  const iconRect = icon.getBoundingClientRect()
  const scale = root.offsetWidth ? rootRect.width / root.offsetWidth : 1
  return {
    left: (iconRect.left - rootRect.left) / scale - root.clientLeft,
    top: (iconRect.top - rootRect.top) / scale - root.clientTop,
    width: iconRect.width / scale,
    height: iconRect.height / scale,
  }
}

function sameBox(a: IconBox | null, b: IconBox | null) {
  return (
    a === b ||
    (!!a &&
      !!b &&
      a.left === b.left &&
      a.top === b.top &&
      a.width === b.width &&
      a.height === b.height)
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
    loading,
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
  const blocked = disabled || !!loading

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

  const rootRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLSpanElement>(null)
  const [iconBox, setIconBox] = React.useState<IconBox | null>(null)

  // Runs after every render while loading, and only sets state when the
  // icon's box changed, so it settles after one extra render (before paint)
  useIsomorphicLayoutEffect(() => {
    const icon =
      loading && contentRef.current && findLeadingIcon(contentRef.current)
    const next =
      icon && rootRef.current ? measureIcon(rootRef.current, icon) : null
    if (!sameBox(next, iconBox)) setIconBox(next)
  })

  const iconMode = !!loading && !!iconBox

  // The indicator is positioned against the root. Don't override a position
  // the consumer set: Tailwind's `relative` would win and move the button.
  const needsPositionedRoot =
    !!loading && !POSITION_CLASS.test(clsx(className, childClassName))

  const classes = clsx(
    CssStaticClasses,
    CssVariantClassesTable[finalVariant],
    CssSizeClassesTable[size],
    CssSizeClassesTableSquare[size][square ? 'square' : 'wide'],
    needsPositionedRoot && CssLoadingClasses.root,
    className,
  )

  const indicator = loading ? (
    <span
      aria-hidden="true"
      className={
        iconMode
          ? CssLoadingClasses.iconIndicatorWrapper
          : CssLoadingClasses.labelIndicatorWrapper
      }
      style={iconMode ? iconBox : undefined}
    >
      <IconLoading
        className={clsx(
          CssLoadingClasses.indicator,
          iconMode
            ? CssLoadingClasses.iconIndicator
            : CssLoadingIndicatorSizeClassesTable[size],
        )}
      />
    </span>
  ) : null

  // Buttons that never take `loading` keep the content as direct children
  const finalContent =
    loading === undefined ? (
      content
    ) : (
      <>
        <span
          ref={contentRef}
          className={clsx(
            CssLoadingClasses.content,
            loading &&
              (iconMode
                ? CssLoadingClasses.contentIcon
                : CssLoadingClasses.contentLabel),
          )}
        >
          {content}
        </span>
        {indicator}
      </>
    )

  const busyProps = loading ? { 'aria-busy': true } : {}

  const childRef = child ? getElementRef(child) : undefined
  const mergedRef = React.useCallback(
    (node: HTMLButtonElement | HTMLAnchorElement | null) => {
      rootRef.current = node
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
    const nativeButton = child.type === 'button'
    // A child has no `disabled` of its own (a link) or ignores it (a router
    // Link), so block activation here. Router links skip navigation when
    // their onClick prop calls preventDefault.
    return React.cloneElement(
      child,
      {
        ...(nativeButton ? { type } : {}),
        ...mergeChildProps(
          { ...rest, ...(href === undefined ? {} : { href }) },
          child.props,
        ),
        ...busyProps,
        ...(finalDisabled
          ? {
              'aria-disabled': true,
              onClick: preventClick,
              onAuxClick: preventClick,
              ...(nativeButton ? { disabled: true } : {}),
            }
          : {}),
        className: clsx(classes, childClassName),
        ref: mergedRef,
      },
      finalContent,
    )
  }

  // The props fit either element, but TypeScript can't check a union of the
  // two, so build them untyped
  const elementProps: Record<string, unknown> = {
    ...(href ? {} : { type }),
    ...rest,
    ref: mergedRef,
    href,
    className: classes,
    disabled: finalDisabled,
    ...(finalDisabled && href ? { 'aria-disabled': true } : {}),
    ...(loading && href
      ? { onClick: preventClick, onAuxClick: preventClick }
      : {}),
    ...busyProps,
  }
  return React.createElement(href ? 'a' : 'button', elementProps, finalContent)
})

export default Button
