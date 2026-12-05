/**
 * Remembers the element that had focus when the modal opened and moves focus
 * back to it when the modal closes. Removing an open `<dialog>` from the page
 * (React unmounts it with `show`) drops focus on `<body>`, and not every
 * browser restores focus when a dialog closes, so the modal does it itself.
 */
export function createFocusReturn() {
  let captured = false
  let trigger: HTMLElement | null = null
  let dialog: HTMLDialogElement | null = null

  return {
    /**
     * Call before anything inside the modal can take focus. Only the first
     * call before `restore` records the trigger; later calls only fill in the
     * dialog, so a repeated open (React StrictMode, a re-run effect) never
     * records an element inside the modal.
     */
    capture(target?: HTMLDialogElement | null) {
      if (target) dialog = target
      if (captured) return
      captured = true
      const active = document.activeElement
      trigger =
        active instanceof HTMLElement &&
        active !== document.body &&
        !target?.contains(active)
          ? active
          : null
    },
    restore() {
      // Still on screen: StrictMode's simulated unmount, not a real close.
      if (dialog?.isConnected && dialog.open) return
      const target = trigger
      const closedDialog = dialog
      captured = false
      trigger = null
      dialog = null
      if (!target?.isConnected) return
      const active = document.activeElement
      // The parent moved focus somewhere else on close, so leave it there.
      const focusMovedAway =
        active && active !== document.body && !closedDialog?.contains(active)
      if (focusMovedAway) return
      target.focus({ preventScroll: true })
    },
  }
}
