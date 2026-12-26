import * as React from 'react'
import { createPortal } from 'react-dom'
import { twMerge } from 'tailwind-merge'
import {
  IconActionQuestionMarkCircle,
  IconActionDelete,
} from '@cypress-design/react-icon'
import {
  ClassCloseButton,
  ClassContent,
  ClassFooter,
  ClassHelpLink,
  ClassHelpLinkDash,
  ClassModal,
  ClassModalFullscreenDimensions,
  ClassModalSizes,
  ClassModalStandardDimensions,
  ClassTitle,
  ClassTitleBox,
  createFocusReturn,
  disableBodyScroll,
  type FocusTarget,
  freeBodyScroll,
  type ModalSize,
} from '@cypress-design/constants-modal'

interface ModalProps {
  /**
   * Content of the header bar. Also names the dialog for assistive technology
   * through `aria-labelledby`.
   */
  title?: React.ReactNode
  helpLink?: string
  helpLinkLabel?: string
  children?: React.ReactNode
  /**
   * Content of a footer bar below the body, separated by a divider.
   */
  footer?: React.ReactNode
  show?: boolean
  onClose?: () => void
  fullscreen?: boolean
  /**
   * Fixed width. Without it, the modal sizes to its content. Ignored when
   * `fullscreen` is set.
   */
  size?: ModalSize
  /**
   * Whether a click on the backdrop calls `onClose`.
   */
  closeOnBackdropClick?: boolean
  /**
   * Whether Escape calls `onClose`.
   */
  closeOnEscape?: boolean
  className?: string
  titleBoxClassName?: string
  contentClassName?: string
  footerClassName?: string
  closeIcon?: React.ReactNode
  /**
   * Accessible name for the dialog. Use it when there is no `title`, or to
   * name the dialog differently from what the title shows.
   */
  'aria-label'?: string
}

// A counter rather than `React.useId`, which repeats across separate React
// apps on one page unless each sets `identifierPrefix`. The
// random prefix keeps two bundled copies of this package from colliding.
const idPrefix = `cy-modal-${Math.random().toString(36).slice(2, 8)}`
let modalCount = 0

// React bubbles events through portals, so a modal rendered as a child of
// another reaches the parent's handlers even though its <dialog> is elsewhere
// in the DOM. Each modal only handles events from inside its own dialog.
function isFromDialog(
  event: React.SyntheticEvent,
  dialog: HTMLDialogElement | null,
) {
  return event.target instanceof Node && !!dialog?.contains(event.target)
}

const Modal: React.FC<ModalProps> = ({
  show = false,
  title,
  helpLink,
  helpLinkLabel = 'Need help',
  onClose,
  children,
  footer,
  fullscreen = false,
  size,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className,
  titleBoxClassName,
  contentClassName,
  footerClassName,
  closeIcon,
  'aria-label': ariaLabel,
}) => {
  // Opts out of React Compiler, which assumes render is pure: this component
  // reads the focused element during render (see `pendingTrigger`).
  'use no memo'
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const [focusReturn] = React.useState(createFocusReturn)
  const [titleId] = React.useState(() => `${idPrefix}-title-${++modalCount}`)
  const hasTitle =
    typeof title === 'string'
      ? title.trim() !== ''
      : title != null && title !== false && title !== true
  // An `aria-label` of only spaces would give the dialog a blank name, so it
  // counts as unset and the title names the dialog instead.
  const label = ariaLabel?.trim() ? ariaLabel : undefined
  const showRef = React.useRef(show)
  showRef.current = show
  // Set while handling `cancel`, so the native `close` that may follow the
  // same Escape doesn't call onClose a second time.
  const handledCancel = React.useRef(false)
  // Set while an Escape keypress is in flight, so a native close it causes
  // can be told apart from `<form method="dialog">` or `dialog.close()`.
  const pressedEscape = React.useRef(false)

  // Read the trigger during render: by the time any effect runs, even a
  // layout effect, the modal's children have mounted and an `autoFocus` field
  // may already hold focus.
  // It's only a candidate until the effect commits it, so a render React
  // throws away can't leave a stale trigger behind. A read from inside this
  // dialog never replaces it: once focus is in the modal, the trigger read
  // before is the one to keep, whenever React runs the effect.
  const pendingTrigger = React.useRef<FocusTarget[]>([])
  if (show && !focusReturn.open) {
    const read = focusReturn.read()
    if (!dialogRef.current?.contains(read[0] ?? null)) {
      pendingTrigger.current = read
    }
  }

  React.useEffect(() => {
    const dialog = dialogRef.current
    if (show) {
      focusReturn.capture(dialog, pendingTrigger.current)
      if (!dialog || dialog.open) return
      // A child that took focus while mounting (`autoFocus`, an effect) keeps
      // it; `showModal()` would otherwise move it to the close button.
      const active = document.activeElement
      const focusedChild =
        (active instanceof HTMLElement || active instanceof SVGElement) &&
        dialog.contains(active)
          ? active
          : null
      disableBodyScroll()
      dialog.showModal()
      focusedChild?.focus()
    } else {
      focusReturn.restore(freeBodyScroll)
    }
  }, [show, focusReturn])

  React.useEffect(
    () => () => focusReturn.restore(freeBodyScroll),
    [focusReturn],
  )

  const handleBackdropClick = React.useCallback<
    React.MouseEventHandler<HTMLDialogElement>
  >(
    (event) => {
      // The backdrop hit-tests as the dialog itself. Anything else is content,
      // even outside the dialog's box: a tooltip or menu in it that overflows.
      if (!closeOnBackdropClick || event.target !== dialogRef.current) return
      const rect = dialogRef.current?.getBoundingClientRect()
      if (!rect) return
      const isInDialog =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!isInDialog) {
        onClose?.()
      }
    },
    [closeOnBackdropClick, onClose],
  )

  // Escape fires `cancel` on the native dialog. Stop the browser closing it
  // behind our back and let the parent close it through `onClose`.
  const handleCancel = React.useCallback<
    React.ReactEventHandler<HTMLDialogElement>
  >(
    (event) => {
      if (!isFromDialog(event, dialogRef.current)) return
      event.preventDefault()
      handledCancel.current = true
      setTimeout(() => (handledCancel.current = false))
      if (closeOnEscape) onClose?.()
    },
    [closeOnEscape, onClose],
  )

  // Safety net for a native close we didn't initiate — e.g. a repeated
  // Escape, which the browser won't let us cancel. Give the parent the chance
  // to close; if it keeps `show` true, reopen so the dialog matches `show`
  // (and the scroll lock stays consistent).
  // Listen on the document, not the dialog: when the focused element inside
  // the modal is removed (a Save button that turns into a spinner), focus
  // falls to `<body>` and the keydown never reaches the dialog, but the
  // browser still closes it on a repeated Escape. A press meant for a modal
  // stacked on top only marks this one; this one gets no native close.
  React.useEffect(() => {
    if (!show) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      pressedEscape.current = true
      setTimeout(() => (pressedEscape.current = false))
    }
    document.addEventListener('keydown', handleKeyDown, true)
    return () => document.removeEventListener('keydown', handleKeyDown, true)
  }, [show])

  // The last element focused inside the dialog, so reopening after a native
  // close puts focus back there instead of on the close button.
  const lastFocused = React.useRef<HTMLElement | null>(null)
  const handleFocus = React.useCallback<
    React.FocusEventHandler<HTMLDialogElement>
  >((event) => {
    if (isFromDialog(event, dialogRef.current))
      lastFocused.current = event.target
  }, [])

  const handleNativeClose = React.useCallback<
    React.ReactEventHandler<HTMLDialogElement>
  >(
    (event) => {
      if (!showRef.current || !isFromDialog(event, dialogRef.current)) return
      const isBlockedEscape = pressedEscape.current && !closeOnEscape
      if (!handledCancel.current && !isBlockedEscape) onClose?.()
      setTimeout(() => {
        const dialog = dialogRef.current
        if (!showRef.current || !dialog || dialog.open) return
        const focused = lastFocused.current
        dialog.showModal()
        if (focused && dialog.contains(focused)) focused.focus()
      })
    },
    [closeOnEscape, onClose],
  )

  return (
    show &&
    createPortal(
      <dialog
        ref={dialogRef}
        aria-label={label}
        aria-labelledby={hasTitle && !label ? titleId : undefined}
        className={twMerge(
          show ? ClassModal : null,
          fullscreen
            ? ClassModalFullscreenDimensions
            : size
              ? ClassModalSizes[size]
              : ClassModalStandardDimensions,
          className,
        )}
        onClick={handleBackdropClick}
        onCancel={handleCancel}
        onFocus={handleFocus}
        onClose={handleNativeClose}
      >
        <div className={twMerge(ClassTitleBox, titleBoxClassName)}>
          <div id="cy_modal_label" className={ClassTitle}>
            <div id={titleId}>{title}</div>
          </div>
          {helpLink ? <div className={ClassHelpLinkDash} /> : null}
          {helpLink ? (
            <a
              href={helpLink}
              className={ClassHelpLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {helpLinkLabel}
              <IconActionQuestionMarkCircle
                className="ml-[4px]"
                stroke-color="indigo-500"
                fill-color="indigo-100"
              />
            </a>
          ) : null}

          <div className="grow" />
          <button
            aria-label="Close"
            className={`${ClassCloseButton} group`}
            onClick={() => onClose?.()}
          >
            {closeIcon ?? (
              <IconActionDelete
                className="children:transition-all"
                stroke-color="gray-400"
                hover-stroke-color="gray-700"
                interactiveColorsOnGroup
              />
            )}
          </button>
        </div>
        <div className={twMerge(ClassContent, contentClassName)}>
          {children}
        </div>
        {footer ? (
          <div className={twMerge(ClassFooter, footerClassName)}>{footer}</div>
        ) : null}
      </dialog>,
      document.body,
    )
  )
}

export default Modal
