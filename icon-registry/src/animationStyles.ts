/**
 * CSS for the animated icons (`cy-icon-spin`, `cy-icon-pulse`).
 *
 * Only `transform` is animated, on `transform-box: fill-box`, so the browser
 * runs the animations on the compositor without restyling or repainting.
 */
export const iconAnimationCss =
  '@keyframes cy-icon-spin{to{transform:rotate(360deg)}}' +
  '.cy-icon-spin{transform-box:fill-box;transform-origin:center;animation:cy-icon-spin 1s linear infinite}' +
  '@keyframes cy-icon-pulse{50%{transform:scale(1)}}' +
  '.cy-icon-pulse{transform-box:fill-box;transform-origin:center;transform:scale(0);animation:cy-icon-pulse 1.5s linear infinite}' +
  '@media (prefers-reduced-motion:reduce){.cy-icon-spin{animation:none}.cy-icon-pulse{transform:none;animation:none}}'

// Whole class tokens only: \b would also match `cy-icon-spin-slow`
const ANIMATION_CLASS_RE =
  /class=(["'])(?:[^"']*\s)?cy-icon-(?:spin|pulse)(?:\s[^"']*)?\1/

/**
 * Whether an icon's markup uses one of the classes in `iconAnimationCss`.
 */
export const hasIconAnimation = (markup: string) =>
  ANIMATION_CLASS_RE.test(markup)

// What was registered in each root, so a sheet that something else removed
// gets added back
const registered = new WeakMap<
  Document | ShadowRoot,
  CSSStyleSheet | HTMLStyleElement
>()
// A constructed sheet can only be adopted by the document that created it, so
// iframes each get their own.
const sheetsByDocument = new WeakMap<Document, CSSStyleSheet>()

function isStillRegistered(target: Document | ShadowRoot) {
  const entry = registered.get(target)
  if (!entry) return false
  return 'cssRules' in entry
    ? target.adoptedStyleSheets.includes(entry)
    : entry.isConnected && entry.getRootNode() === target
}

function getSharedSheet(doc: Document): CSSStyleSheet | undefined {
  let sheet = sheetsByDocument.get(doc)
  if (sheet) return sheet
  const SheetConstructor = doc.defaultView?.CSSStyleSheet
  try {
    sheet = new SheetConstructor!()
    sheet.replaceSync(iconAnimationCss)
  } catch {
    return undefined
  }
  sheetsByDocument.set(doc, sheet)
  return sheet
}

// Node types, as numbers so this runs without DOM globals
const ELEMENT_NODE = 1
const DOCUMENT_NODE = 9
const DOCUMENT_FRAGMENT_NODE = 11

function getStyleRoot(element: Element): Document | ShadowRoot | null {
  const root = element.getRootNode()
  // nodeType rather than instanceof, so elements in an iframe match
  if (root.nodeType === DOCUMENT_NODE) return root as Document
  if (root.nodeType === DOCUMENT_FRAGMENT_NODE && 'host' in root)
    return root as ShadowRoot
  return null
}

/**
 * Registers `iconAnimationCss` once in a root: the document, or the shadow root
 * an icon renders in. Later calls for the same root only check that the
 * styles are still there, without changing the DOM, and the styles are never
 * removed, so mounting and unmounting animated icons doesn't change the page's
 * stylesheets. If something else removed them, the next call adds them back.
 *
 * Pass the rendered icon element to register in whichever root it's in. An
 * element in a detached tree registers in its document, and again on the next
 * frame in case the tree was then attached to a shadow root. Pass a document or
 * shadow root to register there directly. Without an argument, it registers in
 * `document`, and does nothing outside a browser.
 *
 * Uses a shared constructed stylesheet in `adoptedStyleSheets` where the
 * browser supports it, and a single `<style data-cy-icon-animations>`
 * otherwise.
 */
export function ensureIconAnimationStyles(
  rootOrElement?: Document | ShadowRoot | Element,
): void {
  if (rootOrElement?.nodeType === ELEMENT_NODE) {
    const element = rootOrElement as Element
    const root = getStyleRoot(element)
    if (root) {
      registerIn(root)
      return
    }
    registerIn(element.ownerDocument)
    element.ownerDocument.defaultView?.requestAnimationFrame(() => {
      const laterRoot = getStyleRoot(element)
      if (laterRoot) registerIn(laterRoot)
    })
    return
  }
  const target =
    (rootOrElement as Document | ShadowRoot | undefined) ??
    (typeof document === 'undefined' ? null : document)
  if (target) registerIn(target)
}

function registerIn(target: Document | ShadowRoot): void {
  if (isStillRegistered(target)) return

  const doc =
    target.nodeType === 9 ? (target as Document) : target.ownerDocument!

  const sheet = 'adoptedStyleSheets' in target ? getSharedSheet(doc) : null
  if (sheet) {
    target.adoptedStyleSheets = [...target.adoptedStyleSheets, sheet]
    registered.set(target, sheet)
    return
  }

  let style = target.querySelector<HTMLStyleElement>(
    'style[data-cy-icon-animations]',
  )
  if (!style) {
    style = doc.createElement('style')
    style.setAttribute('data-cy-icon-animations', '')
    style.textContent = iconAnimationCss
    const parent =
      target === doc ? doc.head || doc.documentElement : (target as ShadowRoot)
    parent.appendChild(style)
  }
  registered.set(target, style)
}
