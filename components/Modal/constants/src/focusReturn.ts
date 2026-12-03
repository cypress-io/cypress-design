/**
 * Remembers the element that had focus when the modal opened and moves focus
 * back to it when the modal closes. Removing an open `<dialog>` from the page
 * (React unmounts it with `show`) drops focus on `<body>`, and not every
 * browser restores focus when a dialog closes, so the modal does it itself.
 */
export function createFocusReturn() {
  let trigger: HTMLElement | null = null
  let dialog: HTMLDialogElement | null = null

  return {
    /**
     * Call before `showModal()`. Keeps the first trigger until `restore` runs,
     * so a repeated open (React StrictMode) doesn't record the dialog itself.
     */
    capture(target: HTMLDialogElement | null | undefined) {
      if (trigger) return
      const active = document.activeElement
      trigger =
        active instanceof HTMLElement && active !== document.body
          ? active
          : null
      dialog = target ?? null
    },
    restore() {
      // Still on screen: StrictMode's simulated unmount, not a real close.
      if (dialog?.isConnected && dialog.open) return
      const target = trigger
      const closedDialog = dialog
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
