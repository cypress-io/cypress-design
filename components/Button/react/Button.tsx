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

// Handlers that activate a button. Libraries such as Radix triggers and
// react-aria's usePress open on pointerdown or keydown, not click, so a
// blocked button without a native `disabled` drops all of them. Focus and
// hover handlers stay, so tooltips keep working.
const ACTIVATION_HANDLER =
  /^on(Click|AuxClick|DoubleClick|MouseDown|MouseUp|PointerDown|PointerUp|TouchStart|TouchEnd|KeyDown|KeyUp|KeyPress)(Capture)?$/

// Set to `undefined`, not left out: `cloneElement` keeps a child's own props
// unless they're overridden
function blockActivation(props: Record<string, unknown>) {
  const blocked: Record<string, unknown> = {}
  for (const key of Object.keys(props)) {
    blocked[key] = ACTIVATION_HANDLER.test(key) ? undefined : props[key]
  }
  blocked.onClick = preventClick
  blocked.onAuxClick = preventClick
  return blocked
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
function measureIcon(root: HTMLElement, icon: Element): IconBox | null {
  const rootRect = root.getBoundingClientRect()
  const iconRect = icon.getBoundingClientRect()
  // A hidden icon (`display: none`, `hidden md:inline`) has nothing to cover
  if (!iconRect.width || !iconRect.height) return null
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

  // Once a Button takes `loading`, even as `undefined` (`loading={query?.busy}`),
  // it keeps the wrapped content for good, so toggling never remounts it
  const loadingAwareRef = React.useRef(false)
  if ('loading' in props) loadingAwareRef.current = true
  const loadingAware = loadingAwareRef.current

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
  // Everything but `loading` disables natively. A loading button stays
  // focusable (a native `disabled` would drop keyboard focus to <body>), so it
  // is disabled with `aria-disabled` and blocked clicks instead.
  const nativeDisabled = finalDisabled && !(loading && !disabled)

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

  const rootRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLSpanElement>(null)
  const [iconBox, setIconBox] = React.useState<IconBox | null>(null)

  const remeasure = React.useCallback(() => {
    const icon =
      loading && contentRef.current && findLeadingIcon(contentRef.current)
    const next =
      icon && rootRef.current ? measureIcon(rootRef.current, icon) : null
    setIconBox((prev) => (sameBox(prev, next) ? prev : next))
  }, [loading])

  // Runs after every render while loading, and only sets state when the
  // icon's box changed, so it settles after one extra render (before paint)
  useIsomorphicLayoutEffect(remeasure)

  // Layout can change without a render (resize, font load), so follow it
  React.useEffect(() => {
    const root = rootRef.current
    if (!loading || !root || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(remeasure)
    observer.observe(root)
    if (contentRef.current) {
      const icon = findLeadingIcon(contentRef.current)
      if (icon) observer.observe(icon)
    }
    return () => observer.disconnect()
  }, [loading, remeasure])

  const iconMode = !!loading && !!iconBox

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
    ariaDisabled && CssAriaDisabledStaticClasses,
    ariaDisabled && CssAriaDisabledVariantClassesTable[finalVariant],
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
  const wrapContent = (inner: React.ReactNode) =>
    !loadingAware ? (
      inner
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
          {inner}
        </span>
        {indicator}
      </>
    )
  const finalContent =
    typeof content === 'function'
      ? (...args: unknown[]) => wrapContent(content(...args))
      : wrapContent(content as React.ReactNode)

  const busyProps = loading ? { 'aria-busy': true } : {}

  const childRef = child ? getElementRef(child) : undefined
  // Passes the node to the forwarded and child refs. On React 19 it returns
  // a cleanup that runs theirs, or clears them, as React would on its own.
  const mergedRef = React.useCallback(
    (node: HTMLButtonElement | HTMLAnchorElement | null) => {
      rootRef.current = node
      const refs = [ref, childRef as React.Ref<typeof node> | undefined]
      const cleanups = refs.map((r) => setRef(r, node))
      if (!SUPPORTS_REF_CLEANUP || !node) return
      return () => {
        rootRef.current = null
        refs.forEach((r, i) => {
          const cleanup = cleanups[i]
          if (typeof cleanup === 'function') cleanup()
          else setRef(r, null)
        })
      }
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
      ref: mergedRef,
      children: finalContent,
    })
  }

  // The props fit either element, but TypeScript can't check a union of the
  // two, so build them untyped
  const elementProps: Record<string, unknown> = {
    ...(href ? {} : { type }),
    ...(loading ? blockActivation(rest) : rest),
    ref: mergedRef,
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
    finalContent as React.ReactNode,
  )
})

export default Button
