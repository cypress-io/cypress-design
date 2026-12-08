/**
 * Triggers of the modals that are open, from the closest to the furthest.
 * When modal B opens from a button inside modal A, and A closes in the same
 * update, that button is removed with A; B falls back to A's trigger.
 */
const openModals = new Map<HTMLDialogElement, HTMLElement[]>()

/**
 * Remembers the element that had focus when the modal opened and moves focus
 * back to it when the modal closes. Removing an open `<dialog>` from the page
 * (React unmounts it with `show`) drops focus on `<body>`, and not every
 * browser restores focus when a dialog closes, so the modal does it itself.
 */
export function createFocusReturn() {
  let open = false
  let triggers: HTMLElement[] = []
  let dialog: HTMLDialogElement | null = null

  function read(): HTMLElement[] {
    const active = document.activeElement
    if (!(active instanceof HTMLElement) || active === document.body) {
      return []
    }
    const container = active.closest('dialog')
    return [active, ...((container && openModals.get(container)) ?? [])]
  }

  return {
    /** Whether an open has been captured and not yet restored. */
    get open() {
      return open
    },
    /**
     * The focused element, followed by the triggers of the open modal it sits
     * in. Safe to call during render: it only reads.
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
      const target = triggers.find((element) => element.isConnected)
      if (closedDialog) openModals.delete(closedDialog)
      open = false
      triggers = []
      dialog = null
      onEnd?.()
      if (!target) return
      const active = document.activeElement
      // The parent moved focus somewhere else on close, so leave it there.
      const focusMovedAway =
        active && active !== document.body && !closedDialog?.contains(active)
      if (focusMovedAway) return
      target.focus({ preventScroll: true })
    },
  }
}
