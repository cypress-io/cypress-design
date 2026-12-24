const ATTR_DATA_MODAL_SCROLL_TOP = 'data-modal-scroll-top'
const CY_MODAL_CLASS = 'cy-modal-overflow-hidden'
// How many open modals hold the lock. When one modal replaces another, or two
// are open at once, the page stays locked until the last one frees it. The
// count lives on `<body>`, not in this module, because each component package
// bundles its own copy of this file: modals from two copies on one page share
// the lock, so one copy can't unlock the page under the other's open modal.
// Copies built before the count moved here ignore it and still unlock.
const ATTR_DATA_MODAL_LOCKS = 'data-modal-locks'

function getLocks() {
  return parseInt(document.body.getAttribute(ATTR_DATA_MODAL_LOCKS) || '0') || 0
}

function setLocks(locks: number) {
  if (locks > 0) {
    document.body.setAttribute(ATTR_DATA_MODAL_LOCKS, `${locks}`)
  } else {
    document.body.removeAttribute(ATTR_DATA_MODAL_LOCKS)
  }
}

export function disableBodyScroll() {
  const locks = getLocks() + 1
  setLocks(locks)
  if (locks > 1) return
  document.body.setAttribute(ATTR_DATA_MODAL_SCROLL_TOP, `${window.scrollY}`)
  if (document.documentElement.clientWidth > window.innerWidth) {
    document.documentElement.classList.add('cy-modal-overflow-scroll-x')
  }
  if (document.documentElement.clientHeight > window.innerHeight) {
    document.documentElement.classList.add('cy-modal-overflow-scroll-y')
  }
  document.body.classList.add(CY_MODAL_CLASS)
}

export function freeBodyScroll() {
  const locks = getLocks()
  if (locks === 0) return
  setLocks(locks - 1)
  if (locks > 1) return
  const scrollY = parseInt(
    document.body.getAttribute(ATTR_DATA_MODAL_SCROLL_TOP) || '0',
  )
  document.body.classList.remove(CY_MODAL_CLASS)
  document.documentElement.classList.remove('cy-modal-overflow-scroll-x')
  document.documentElement.classList.remove('cy-modal-overflow-scroll-y')
  window.scrollTo({ top: scrollY })
}
