/**
 * An element that can take focus: HTML, or SVG such as an icon-only
 * `<svg tabindex="0" role="button">`.
 */
export type FocusTarget = HTMLElement | SVGElement

function isFocusTarget(element: unknown): element is FocusTarget {
  return element instanceof HTMLElement || element instanceof SVGElement
}

/**
 * Triggers of the modals that are open, from the closest to the furthest.
 * When modal B opens from a button inside modal A, and A closes in the same
 * update, that button is removed with A; B falls back to A's trigger.
 */
const openModals = new Map<HTMLDialogElement, FocusTarget[]>()

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

// `focus()` fails silently on an inert element, such as one behind a modal
// that is still open, so check that focus really moved.
function tryFocus(element: FocusTarget) {
  element.focus({ preventScroll: true })
  return document.activeElement === element
}

function focusFirstIn(dialog: HTMLDialogElement) {
  for (const element of dialog.querySelectorAll<HTMLElement>(FOCUSABLE)) {
    if (tryFocus(element)) return true
  }
  return false
}

/**
 * Remembers the element that had focus when the modal opened and moves focus
 * back to it when the modal closes. Removing an open `<dialog>` from the page
 * (React unmounts it with `show`) drops focus on `<body>`, and not every
 * browser restores focus when a dialog closes, so the modal does it itself.
 */
export function createFocusReturn() {
  let open = false
  let triggers: FocusTarget[] = []
  let dialog: HTMLDialogElement | null = null

  function read(): FocusTarget[] {
    const active = document.activeElement
    if (!isFocusTarget(active) || active === document.body) {
      return []
    }
    const container = active.closest('dialog')
    if (!container) return [active]
    return [active, container, ...(openModals.get(container) ?? [])]
  }

  return {
    /** Whether an open has been captured and not yet restored. */
    get open() {
      return open
    },
    /**
     * The focused element, then the dialog it sits in and that modal's own
     * triggers, in the order `restore` tries them. Safe to call during
     * render: it only reads.
     */
    read,
    /**
     * Call when the modal opens, before `showModal()`. Only the first call
     * before `restore` records the triggers; later calls are ignored, so a
     * repeated open (React StrictMode, a re-run effect) never records an
     * element inside the modal. React passes what `read()` returned during
     * render, before any child could take focus.
     */
    capture(
      target: HTMLDialogElement | null | undefined,
      triggerChain = read(),
    ) {
      if (open) return
      open = true
      dialog = target ?? null
      triggers = triggerChain.filter((element) => !dialog?.contains(element))
      if (dialog) openModals.set(dialog, triggers)
    },
    /**
     * Ends an open: runs `onEnd` (e.g. freeing the scroll lock) and then
     * returns focus. Does nothing when no open was captured, or when the
     * dialog is still on screen (StrictMode's simulated unmount).
     */
    restore(onEnd?: () => void) {
      if (!open || (dialog?.isConnected && dialog.open)) return
      const closedDialog = dialog
      const candidates = triggers.filter((element) => element.isConnected)
      if (closedDialog) openModals.delete(closedDialog)
      open = false
      triggers = []
      dialog = null
      onEnd?.()
      if (!candidates.length) return
      const active = document.activeElement
      // The parent moved focus somewhere else on close, so leave it there.
      const focusMovedAway =
        active && active !== document.body && !closedDialog?.contains(active)
      if (focusMovedAway) return
      // A dialog in the list is the open modal the trigger sat in: when the
      // trigger is gone but that modal is still open, focus lands inside it
      // rather than on its inert trigger behind it.
      for (const element of candidates) {
        const focused =
          element instanceof HTMLDialogElement
            ? element.open && focusFirstIn(element)
            : tryFocus(element)
        if (focused) return
      }
    },
  }
}
