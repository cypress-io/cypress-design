import clsx from 'clsx'
import * as React from 'react'
import { createPortal } from 'react-dom'
import {
  Placement,
  offset,
  flip,
  arrow,
  shift,
  autoUpdate,
  useFloating,
  useInteractions,
  useHover,
  useFocus,
  useRole,
  useDismiss,
  useDelayGroup,
  safePolygon,
  OffsetOptions,
  ShiftOptions,
} from '@floating-ui/react'
import TooltipGroup, { TooltipGroupContext } from './TooltipGroup'

interface TooltipProps {
  /**
   * Where the tooltip should be placed relative to the target.
   */
  placement?: Placement
  /**
   * background color of the tooltip.
   */
  color?: 'light' | 'dark'
  className?: string
  children?: React.ReactNode
  /**
   * The content of the tooltip.
   */
  popper?: React.ReactNode
  /**
   * classname for the popper container
   */
  popperClassName?: string
  /**
   * Disable the tooltip.
   * This hides the popper and makes the tooltip inactive.
   */
  disabled?: boolean
  /**
   * If true, the tooltip will be hidden when hovering the popper/tooltip
   */
  interactive?: boolean
  /**
   * If set, the tooltip will always respect the given placement
   */
  forcePlacement?: boolean
  /**
   * If true, the tooltip will be open.
   */
  open?: boolean
  /**
   * The padding between the arrow and the edges of the floating element. The default is 24px
   */
  arrowPadding?: number
  /**
   * Options for shifting the floating element to keep it in view. The default is `{ padding: 16 }`
   */
  shiftOptions?: ShiftOptions
  /**
   * Options for translating the floating element along the specified axes.
   * The default is 16px
   */
  offsetOptions?: OffsetOptions | number
  /**
   * Milliseconds to wait before opening and closing on hover. A number applies
   * to both. Keyboard focus always opens immediately. Inside a `Tooltip.Group`,
   * this overrides the group's delay, and the open delay is skipped while
   * another tooltip in the group is open.
   */
  delay?: TooltipDelay
  /**
   * Hide the arrow pointing at the trigger.
   */
  hideArrow?: boolean
  /**
   * Element to render the open tooltip into. Defaults to the closest
   * `<dialog>` around the trigger, or `document.body` outside one.
   */
  portalContainer?: Element | null
}

export type TooltipDelay = number | { open?: number; close?: number }

const ignoreOpenChange = () => {}

const ROTATE_MAP = {
  bottom: 180,
  left: 270,
  top: 0,
  right: 90,
}

const Tooltip: React.FC<TooltipProps & React.HTMLProps<HTMLDivElement>> = ({
  placement,
  color = 'light',
  className,
  popperClassName,
  children,
  popper,
  disabled,
  interactive,
  forcePlacement,
  open: _open = false,
  arrowPadding = 24,
  shiftOptions = {
    padding: 16,
  },
  offsetOptions = 16,
  delay,
  hideArrow = false,
  portalContainer,
  ...rest
}) => {
  const arrowRef = React.useRef(null)
  const [open, setOpen] = React.useState(_open)
  // A modal dialog sits in the top layer and makes the rest of the page
  // inert, so a tooltip in `document.body` would render under it and couldn't
  // be hovered or focused. `undefined` until the trigger mounts, so a tooltip
  // forced open never renders in the wrong place first.
  const [triggerDialog, setTriggerDialog] = React.useState<
    HTMLDialogElement | null | undefined
  >(undefined)
  const container = portalContainer ?? triggerDialog

  React.useEffect(() => {
    setOpen(_open)
  }, [_open])

  // Disabling only stops rendering the popper; without this the tooltip stays
  // open, keeps its group's delay skipped, and reappears when re-enabled
  React.useEffect(() => {
    if (disabled && !_open) setOpen(false)
  }, [disabled, _open])

  const {
    floatingStyles,
    refs,
    placement: calculatedPlacement,
    context,
    middlewareData: { arrow: { x: arrowX, y: arrowY } = {} },
  } = useFloating({
    placement,
    open,
    // Inside a dialog, `fixed` lets the tooltip overflow the dialog's edges
    // instead of being clipped by its `overflow: auto`
    strategy: container ? 'fixed' : 'absolute',
    onOpenChange: (newOpen) => !_open && setOpen(newOpen),
    middleware: [
      offset(offsetOptions),
      forcePlacement
        ? {
            name: 'no-flip',
            fn: (obj) => obj,
          }
        : flip(),
      shift(shiftOptions),
      // The arrow must come after shift so it points at the reference, not
      // where the tooltip was before shift moved it back into view
      hideArrow ? false : arrow({ element: arrowRef, padding: arrowPadding }),
    ],
    whileElementsMounted: autoUpdate,
  })

  const inGroup = React.useContext(TooltipGroupContext)
  // A tooltip forced open with `open` stays out of the group so it doesn't
  // close its siblings. Outside a TooltipGroup, the tooltip must not join or
  // be closed by a consumer's own FloatingDelayGroup.
  const { delay: groupDelay, currentId: groupCurrentId } = useDelayGroup({
    ...context,
    open: inGroup && open && !_open && !disabled,
    onOpenChange: inGroup ? context.onOpenChange : ignoreOpenChange,
  })

  // Floating UI's group switches to a 1ms open delay while a member is open;
  // a tooltip with its own delay keeps that behavior and only its close delay
  let hoverDelay: TooltipDelay = delay ?? 0
  if (inGroup) {
    if (delay === undefined) {
      hoverDelay = groupDelay
    } else if (groupCurrentId) {
      hoverDelay = {
        open: 1,
        close: typeof delay === 'number' ? delay : delay.close,
      }
    }
  }

  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, {
      delay: hoverDelay,
      handleClose: interactive ? safePolygon() : undefined,
      enabled: !disabled && !_open,
    }),
    useFocus(context, {
      enabled: !disabled && !_open,
    }),
    useRole(context, { role: 'tooltip' }),
    useDismiss(context, {
      enabled: !_open,
    }),
  ])

  const { setReference } = refs
  const setTrigger = React.useCallback(
    (node: HTMLDivElement | null) => {
      setReference(node)
      if (node) setTriggerDialog(node.closest('dialog'))
    },
    [setReference],
  )

  const placementSide = calculatedPlacement.split(
    '-',
  )[0] as keyof typeof ROTATE_MAP
  const arrowRotate = ROTATE_MAP[placementSide]

  let arrowXRule = 'left',
    arrowYRule = 'top'

  if (arrowX && arrowY) {
    arrowXRule = 'left'
    arrowYRule = 'top'
  } else if (arrowX) {
    arrowXRule = 'left'
    arrowYRule = placementSide === 'top' ? 'bottom' : 'top'
  } else if (arrowY) {
    arrowXRule = placementSide === 'left' ? 'right' : 'left'
    arrowYRule = 'top'
  }

  const getColors = () => {
    switch (color) {
      case 'light':
        return {
          svg: 'stroke-none fill-white',
          block: 'text-gray-900 border-transparent',
          background: 'bg-white',
        }
      case 'dark':
        return {
          svg: 'stroke-none fill-gray-900',
          block: 'text-white border-transparent',
          background: 'bg-gray-900',
        }
      default:
        return {}
    }
  }

  const colors = getColors()

  return (
    <>
      <div
        ref={setTrigger}
        className={className}
        {...rest}
        {...getReferenceProps()}
      >
        {children}
      </div>
      {disabled || (!portalContainer && triggerDialog === undefined)
        ? null
        : open
          ? // NOTE: we could have used the "FloatingPortal" component
            // but it fails miserably and the native portal from react 18 is great...
            createPortal(
              <div
                ref={refs.setFloating}
                style={{ ...floatingStyles, zIndex: 100 }}
                role="tooltip"
                className={popperClassName}
                {...getFloatingProps()}
              >
                <div
                  className={clsx('rounded border shadow-tooltip', [
                    colors.background,
                    colors.block,
                  ])}
                >
                  {hideArrow ? null : (
                    <svg
                      ref={arrowRef}
                      viewBox="0 0 48 24"
                      width="24"
                      height="12"
                      className={clsx('absolute z-10', colors.svg)}
                      style={{
                        transform: `rotate(${arrowRotate}deg)`,
                        filter:
                          placementSide === 'bottom' || color === 'dark'
                            ? 'drop-shadow(0 1px 1px rgba(225, 227, 237, .3))'
                            : 'drop-shadow(0 1px 1px rgba(225, 227, 237, .8))',
                        [arrowXRule]: `${arrowX ?? -16}px`,
                        [arrowYRule]: `${arrowY ? arrowY + 6 : -10}px`,
                      }}
                      fill="none"
                    >
                      <rect x="0" y="0" width="48" height="4" strokeWidth="0" />
                      <path
                        d="M 0 3 C 12 3 18 18 24 18 C 30 18 36 3 48 3"
                        strokeWidth="2"
                      />
                    </svg>
                  )}
                  <div
                    className={clsx(
                      'relative z-20 min-w-[160px] rounded p-[8px] text-center text-[16px] leading-[24px]',
                      colors.background,
                    )}
                  >
                    <span className="sr-only">Tooltip: </span>
                    {/* Context passes through the portal; a tooltip in the
                        content isn't a member of this one's group */}
                    <TooltipGroupContext.Provider value={false}>
                      {popper}
                    </TooltipGroupContext.Provider>
                  </div>
                </div>
              </div>,
              container ?? document.body,
              'cy-tooltip-portal',
            )
          : null}
    </>
  )
}

// The group ships as a static property, not a named export, so the CommonJS
// build stays `module.exports = Tooltip` and `require()` keeps returning the
// component.
export default Object.assign(Tooltip, { Group: TooltipGroup })
